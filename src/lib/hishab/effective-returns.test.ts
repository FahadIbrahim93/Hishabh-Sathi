import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { apply, balance, buildSale, buildReturn, buildReversal, stockAt, audit } from "./engine.ts";
import { WAREHOUSE, type Books } from "./types.ts";

const DAY = 86_400_000;
const T0 = Date.UTC(2026, 10, 10, 6);

function shop(): Books {
  return {
    version: 1,
    businessName: "Aging shop",
    mode: "stock",
    parties: [
      { id: "rahim", name: "Rahim", aliases: [], role: "customer" },
      { id: "karim", name: "Karim", aliases: [], role: "customer" },
    ],
    products: [
      {
        id: "soap",
        name: "Soap",
        aliases: [],
        packName: "case",
        packSize: 1,
        pricePaisa: 2_000,
        costPaisa: 1_000,
      },
    ],
    entries: [
      {
        id: "open",
        kind: "opening",
        at: T0 - DAY,
        summary: "opening",
        lines: [
          { account: "inventory", debit: 100_000, credit: 0 },
          { account: "capital", debit: 0, credit: 100_000 },
        ],
        stock: [{ productId: "soap", location: WAREHOUSE, qtyDelta: 100 }],
        meta: {},
      },
    ],
  };
}

function creditSale(books: Books, partyId: string, at: number, qty: number): Books {
  return apply(
    books,
    buildSale(books, {
      id: `sale-${partyId}-${at}`,
      at,
      partyId,
      productId: "soap",
      qty,
      receivedPaisa: 0,
    }),
  );
}

function returned(books: Books, id: string, qty: number) {
  return buildReturn(books, {
    id,
    at: T0 + DAY,
    partyId: "rahim",
    productId: "soap",
    qty,
    unitPricePaisa: 2_000,
    mode: "sold",
  });
}

function undo(books: Books, id: string) {
  const original = books.entries.find((entry) => entry.id === id);
  assert.ok(original);
  return apply(books, buildReversal({ id: "undo-" + id, at: T0 + DAY, original, reason: "test" }));
}

describe("effective sold returns", () => {
  it("cannot return a reversed sale", () => {
    const books = undo(creditSale(shop(), "rahim", T0, 1), `sale-rahim-${T0}`);
    assert.throws(() => returned(books, "return", 1));
    assert.equal(stockAt(books, "soap", WAREHOUSE), 100);
  });

  it("restores returnable quantity when a return is reversed", () => {
    let books = creditSale(shop(), "rahim", T0, 2);
    books = apply(books, returned(books, "first", 2));
    books = undo(books, "first");
    books = apply(books, returned(books, "second", 2));
    assert.equal(stockAt(books, "soap", WAREHOUSE), 100);
    assert.equal(balance(books, "receivable", "rahim"), 0);
    assert.ok(audit(books).ok);
  });

  it("rejects a stale second return but preserves same-id idempotency", () => {
    const books = creditSale(shop(), "rahim", T0, 2);
    const first = returned(books, "first", 2);
    const second = returned(books, "second", 2);
    const updated = apply(books, first);
    assert.equal(apply(updated, first), updated);
    assert.throws(() => apply(updated, second));
  });

  it("rejects reversal of a sale whose quantity has already been returned", () => {
    let books = creditSale(shop(), "rahim", T0, 2);
    books = apply(books, returned(books, "first", 1));
    assert.throws(() => undo(books, `sale-rahim-${T0}`));
  });
});
