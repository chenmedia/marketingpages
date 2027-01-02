import assert from "node:assert/strict";
import { test } from "node:test";
import {
  isAuthCode,
  recoveryRedirectTo,
  shouldForwardAuthCode,
} from "./recovery.ts";

const CODE = "550e8400-e29b-41d4-a716-446655440000";

test("redirectTo for recovery har ingen query og ingen skråstrek i query", () => {
  const redirectTo = recoveryRedirectTo("https://chenmedia.no");
  assert.equal(redirectTo, "https://chenmedia.no/auth/confirm/recovery");
  assert.equal(new URL(redirectTo).search, "");
  assert.equal(redirectTo.includes("?"), false);
  assert.equal(redirectTo.includes("%2F"), false);
});

test("redirectTo bygges med URL, så origin uten slash fortsatt blir absolutt", () => {
  assert.equal(
    recoveryRedirectTo("https://chenmedia.no/"),
    "https://chenmedia.no/auth/confirm/recovery"
  );
});

test("gammel redirectTo med next ville hatt skråstreker i query", () => {
  const legacy = new URL("/auth/confirm", "https://chenmedia.no");
  legacy.searchParams.set("next", "/auth/nytt-passord");
  assert.equal(legacy.searchParams.get("next"), "/auth/nytt-passord");
  assert.match(legacy.href, /next=%2Fauth%2Fnytt-passord/);
});

test("bare UUID-koder videresendes, og aldri fra confirm-rutene", () => {
  assert.equal(isAuthCode(CODE), true);
  assert.equal(isAuthCode("not-a-code"), false);
  assert.equal(shouldForwardAuthCode("/", CODE), true);
  assert.equal(shouldForwardAuthCode("/en", CODE), true);
  assert.equal(shouldForwardAuthCode("/logg-inn", CODE), true);
  assert.equal(shouldForwardAuthCode("/auth/nytt-passord", CODE), true);
  assert.equal(shouldForwardAuthCode("/auth/confirm", CODE), false);
  assert.equal(shouldForwardAuthCode("/auth/confirm/recovery", CODE), false);
  assert.equal(shouldForwardAuthCode("/", "summer-sale"), false);
});
