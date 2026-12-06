import { test } from "node:test";
import assert from "node:assert/strict";
import { buildContent, fileNameFor, pickSize, readColor, readLevel } from "../QRCode/qr.ts";

test("buildContent fills {0} and skips empty values", () => {
    assert.equal(buildContent("ORD-42", ""), "ORD-42");
    assert.equal(buildContent(" ORD-42 ", "https://contoso.com/orders/{0}?ref={0}"), "https://contoso.com/orders/ORD-42?ref=ORD-42");
    assert.equal(buildContent("+44 20 7946 0958", "tel:"), "tel:+44 20 7946 0958");
    assert.equal(buildContent("", "https://contoso.com/{0}"), "");
    assert.equal(buildContent(null, null), "");
});

test("readColor falls back on bad input", () => {
    assert.equal(readColor("#0f6cbd", "#000000"), "#0f6cbd");
    assert.equal(readColor("", "#ffffff"), "#ffffff");
    assert.equal(readColor("val", "#000000", () => false), "#000000");
    assert.equal(readColor("navy", "#000000", () => true), "navy");
    assert.equal(readColor("red;x", "#000000"), "#000000");
});

test("pickSize: property, then width, then the original default", () => {
    assert.equal(pickSize(200, 500), 200);
    assert.equal(pickSize(10, 500), 64);
    assert.equal(pickSize(5000, 500), 1024);
    assert.equal(pickSize(null, 180.7), 180);
    assert.equal(pickSize(null, 900), 256);
    assert.equal(pickSize(null, undefined), 128);
    assert.equal(pickSize(0, -1), 128);
});

test("readLevel defaults to M", () => {
    assert.equal(readLevel("H"), "H");
    assert.equal(readLevel("x"), "M");
    assert.equal(readLevel(null), "M");
});

test("fileNameFor makes a safe name", () => {
    assert.equal(fileNameFor("https://contoso.com/orders/42"), "qr-contoso-com-orders-42");
    assert.equal(fileNameFor("???"), "qr-code");
    assert.ok(fileNameFor("x".repeat(100)).length <= 43);
});
