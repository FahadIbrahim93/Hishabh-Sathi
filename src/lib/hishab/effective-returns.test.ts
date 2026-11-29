import assert from "node:assert/strict";
import { describe, it } from "vitest";
import { apply, balance, buildSale, buildConsign, buildReturn, buildReversal, stockAt, stockTotal, audit } from "./engine.ts";
import { WAREHOUSE, partyLoc, type Books } from "./types.ts";
import { parseBackup } from "./backup.ts";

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

describe("consignment, replay and inventory invariants", () => {
  it("keeps warehouse/shop quantities and receivable correct through a consignment correction", () => {
    let books = shop();
    books = apply(books, buildConsign(books, {
      id: "leave-3", at: T0, partyId: "rahim", productId: "soap", qty: 3,
    }));
    assert.equal(stockAt(books, "soap", WAREHOUSE), 97);
    assert.equal(stockAt(books, "soap", partyLoc("rahim")), 3);
    assert.equal(balance(books, "receivable", "rahim"), 0);

    books = apply(books, buildSale(books, {
      id: "consigned-sale", at: T0, partyId: "rahim", productId: "soap",
      qty: 2, receivedPaisa: 0, fromConsignment: true,
    }));
    assert.equal(stockAt(books, "soap", partyLoc("rahim")), 1);
    assert.equal(balance(books, "receivable", "rahim"), 4_000);

    books = apply(books, returned(books, "returned-consignment-sale", 1));
    assert.equal(stockAt(books, "soap", WAREHOUSE), 98);
    assert.equal(stockAt(books, "soap", partyLoc("rahim")), 1);
    assert.equal(balance(books, "receivable", "rahim"), 2_000);
    assert.throws(() => undo(books, "consigned-sale"), /ফেরত/);

    books = undo(books, "returned-consignment-sale");
    assert.equal(stockAt(books, "soap", WAREHOUSE), 97);
    assert.equal(balance(books, "receivable", "rahim"), 4_000);
    books = undo(books, "consigned-sale");
    assert.equal(stockAt(books, "soap", partyLoc("rahim")), 3);
    assert.equal(stockAt(books, "soap", WAREHOUSE), 97);
    assert.equal(balance(books, "receivable", "rahim"), 0);
    assert.equal(stockTotal(books, "soap"), 100);
    assert.ok(audit(books).ok);
    assert.throws(() => returned(books, "invalid-after-correction", 1), /ফেরত/);
  });

  it("rejects stale kept-goods returns after confirmed return, without stock mutation", () => {
    let books = shop();
    books = apply(books, buildConsign(books, {
      id: "leave", at: T0, partyId: "rahim", productId: "soap", qty: 3,
    }));
    const create = (id: string) => buildReturn(books, {
      id, at: T0 + DAY, partyId: "rahim", productId: "soap",
      qty: 3, unitPricePaisa: 2_000, mode: "consign",
    });
    const first = create("back-one");
    const stale = create("back-two");
    books = apply(books, first);
    assert.throws(() => apply(books, stale), /মাল/);
    assert.equal(stockTotal(books, "soap"), 100);
    assert.equal(stockAt(books, "soap", WAREHOUSE), 100);
    assert.equal(stockAt(books, "soap", partyLoc("rahim")), 0);
    assert.ok(audit(books).ok);
  });

  it("round-trips corrected sales and returns through a real version-1 backup", () => {
    let books = creditSale(shop(), "rahim", T0, 3);
    books = apply(books, returned(books, "partial", 1));
    books = undo(books, "partial");
    const restored = parseBackup(JSON.stringify(books));
    assert.equal(JSON.stringify(restored), JSON.stringify(books));
    assert.throws(() => returned(undo(restored, `sale-rahim-${T0}`), "wrong", 1), /ফেরত/);
    const again = apply(restored, returned(restored, "after-reload", 2));
    assert.equal(stockAt(again, "soap", WAREHOUSE), 99);
    assert.equal(balance(again, "receivable", "rahim"), 2_000);
    assert.ok(audit(again).ok);
  });

  it("checks bounded sale/partial-return/reversal combinations without minting stock", () => {
    for (let qty = 1; qty <= 10; qty++) {
      for (let returnedQty = 0; returnedQty <= qty; returnedQty++) {
        let books = creditSale(shop(), "rahim", T0, qty);
        if (returnedQty > 0) books = apply(books, returned(books, `ret-${qty}-${returnedQty}`, returnedQty));
        assert.equal(stockTotal(books, "soap"), 100 - qty + returnedQty);
        assert.equal(stockAt(books, "soap", WAREHOUSE), 100 - qty + returnedQty);
        assert.equal(balance(books, "receivable", "rahim"), (qty - returnedQty) * 2_000);
        assert.ok(audit(books).ok);
        if (returnedQty > 0) {
          assert.throws(() => undo(books, `sale-rahim-${T0}`), /ফেরত/);
          books = undo(books, `ret-${qty}-${returnedQty}`);
          assert.equal(stockTotal(books, "soap"), 100 - qty);
        }
        books = undo(books, `sale-rahim-${T0}`);
        assert.equal(stockTotal(books, "soap"), 100);
        assert.equal(balance(books, "receivable", "rahim"), 0);
        assert.ok(audit(books).ok);
        assert.throws(() => returned(books, `not-sold-${qty}-${returnedQty}`, 1), /ফেরত/);
      }
    }
  });
});
