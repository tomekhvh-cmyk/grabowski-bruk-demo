import { expect, test } from "vitest";
import { openStatus } from "./data";

// 2026-11-30 to poniedziałek
test("status otwarcia pn–sb 7–18", () => {
  expect(openStatus(new Date(2026, 10, 30, 7)).open).toBe(true);
  expect(openStatus(new Date(2026, 10, 30, 6)).label).toBe("Zamknięte, otwieramy dziś o 7:00");
  expect(openStatus(new Date(2026, 11, 5, 12)).open).toBe(true); // sobota
  expect(openStatus(new Date(2026, 11, 5, 18)).label).toBe("Zamknięte, otwieramy w poniedziałek o 7:00");
  expect(openStatus(new Date(2026, 11, 6, 10)).label).toBe("Zamknięte, otwieramy jutro o 7:00"); // niedziela
});
