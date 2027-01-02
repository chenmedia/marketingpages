import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { BUNNY_LIBRARY_ID, bunnyPlayer, isPublicFilm } from "./bunny.ts";

const PRIVATE_IDS = ["norway-unlocked", "aktiv-kickoff"];
const source = readFileSync(new URL("./video.ts", import.meta.url), "utf8");
const schema = readFileSync(new URL("./schema.ts", import.meta.url), "utf8");

describe("offentlige filmer", () => {
  it("spiller de godkjente filmene fra Bunny, ikke Vimeo", () => {
    const expected = {
      "av-og-til": "06205cb2-a28b-4a61-9af6-c7c50cd83024",
      "oda-awards": "1379cd29-b5e6-4e5a-914a-9ef3844de8f4",
      "obos-living-lab": "eb6c6271-3475-4403-a6f9-351d0315b322",
      "via-village": "0eceabe4-1656-4305-a42d-934f401c14a0",
      "varner-levis-kickoff": "e95739e4-c8ce-4721-8cd6-6ef0ad49f2ce",
    } as const;

    assert.equal(source.includes("vimeo.com"), false);
    for (const [id, guid] of Object.entries(expected)) {
      assert.equal(source.includes(`id: "${id}"`), true, id);
      assert.equal(source.includes(guid), true, guid);
      const project = {
        id,
        rightsCleared: true,
        clientUrl: id === "varner-levis-kickoff" ? undefined : "https://example.com/film",
        allowWithoutClientUrl: id === "varner-levis-kickoff",
        bunny: { libraryId: BUNNY_LIBRARY_ID, guid },
      };
      assert.equal(isPublicFilm(project), true, id);
      const player = bunnyPlayer(project, "en");
      assert.ok(player);
      assert.match(player.src, /^https:\/\/player\.mediadelivery\.net\/embed\/859671\//);
      assert.equal(player.src.includes(guid), true);
      assert.equal(player.src.includes("lang=en"), true);
    }
  });

  it("holder Norway Unlocked og Aktiv skjult, også i strukturerte data", () => {
    for (const id of PRIVATE_IDS) {
      const block = source.slice(source.indexOf(`id: "${id}"`), source.indexOf(`id: "${id}"`) + 500);
      assert.equal(block.includes("rightsCleared: false"), true, id);
      assert.equal(block.includes("bunny:"), false, id);
      const project = { id, rightsCleared: true, clientUrl: "https://example.com/film" };
      assert.equal(isPublicFilm(project), false, id);
      assert.equal(bunnyPlayer({ id, rightsCleared: false }, "no"), undefined);
    }
    assert.equal(schema.includes("isPublicFilm(project)"), true);
    assert.equal(schema.includes("player.mediadelivery.net") || schema.includes("bunnyPlayer"), true);
  });
});
