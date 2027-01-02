import assert from "node:assert/strict";
import { test } from "node:test";
import { adminAgendaRows, publicRoleFor, teamLegend } from "./admin-view.ts";
import type { AdminFeedEvent } from "./admin-view.ts";

function event(partial: Partial<AdminFeedEvent> & Pick<AdminFeedEvent, "id" | "starts_on" | "ends_on" | "status">): AdminFeedEvent {
  return {
    title_no: partial.title_no ?? partial.id,
    title_en: partial.title_en ?? partial.id,
    location_no: "Oslo",
    location_en: "Oslo",
    crew: null,
    assigned: partial.assigned ?? [],
    client: partial.client ?? null,
    country: partial.country ?? null,
    ...partial,
  };
}

test("bekreftet kommende oppdrag vises, forespurt telles bare", () => {
  const confirmed = event({
    id: "a",
    starts_on: "2027-01-07",
    ends_on: "2027-01-08",
    status: "confirmed",
  });
  const requested = event({
    id: "b",
    starts_on: "2027-01-10",
    ends_on: "2027-01-10",
    status: "requested",
    title_no: "Hemmelig forespørsel",
  });
  const upcomingIds = new Set(["a", "b"]);
  assert.equal(publicRoleFor(confirmed, "2027-01-02", upcomingIds), "listed");
  assert.equal(publicRoleFor(requested, "2027-01-02", upcomingIds), "counted");
});

test("flerdagers oppdrag blir én admin-rad per dag", () => {
  const rows = adminAgendaRows(
    [
      event({
        id: "aktiv",
        starts_on: "2027-01-07",
        ends_on: "2027-01-08",
        status: "confirmed",
        assigned: [{ initials: "KC", name: "Kai Chen" }],
      }),
    ],
    "2027-01-02"
  );
  assert.deepEqual(
    rows.upcoming.map((row) => row.day),
    ["2027-01-07", "2027-01-08"]
  );
  assert.equal(rows.confirmedUpcoming, 1);
  assert.equal(rows.upcoming[0]?.role, "listed");
});

test("fargelegenden tar unike initialer fra feeden", () => {
  const legend = teamLegend([
    event({
      id: "a",
      starts_on: "2027-01-07",
      ends_on: "2027-01-07",
      status: "confirmed",
      assigned: [
        { initials: "KC", name: "Kai Chen" },
        { initials: "NP", name: "NP" },
      ],
    }),
    event({
      id: "b",
      starts_on: "2027-01-08",
      ends_on: "2027-01-08",
      status: "confirmed",
      assigned: [{ initials: "kc", name: "Kai Chen" }],
    }),
  ]);
  assert.deepEqual(
    legend.map((item) => item.initials),
    ["KC", "NP"]
  );
  assert.equal(legend[0]?.color, "#f3e6c4");
});
