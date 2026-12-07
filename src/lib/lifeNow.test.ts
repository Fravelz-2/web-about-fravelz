import { describe, expect, it } from "vitest";
import { getAge, getCurrentPhase, getPhaseStatus, getPlanYears } from "@/lib/lifeNow";
import { lifePhases } from "@/content/life/phases";

const at = (iso: string) => new Date(iso);

describe("lifeNow", () => {
  it("calcula la edad según el cumpleaños (19 de mayo, hora de Colombia)", () => {
    expect(getAge(at("2026-05-18T12:00:00-05:00"))).toBe(17);
    expect(getAge(at("2026-05-19T00:30:00-05:00"))).toBe(18);
    expect(getAge(at("2026-12-06T12:00:00-05:00"))).toBe(18);
    expect(getAge(at("2027-05-19T12:00:00-05:00"))).toBe(19);
  });

  it("usa el día de Colombia aunque sea otro día en UTC", () => {
    // 19 mayo 2027 23:30 en Bogotá = 20 mayo 04:30 UTC
    expect(getAge(at("2027-05-19T23:30:00-05:00"))).toBe(19);
    // 18 mayo 2027 23:30 en Bogotá = 19 mayo 04:30 UTC: aún no cumple
    expect(getAge(at("2027-05-18T23:30:00-05:00"))).toBe(18);
  });

  it("deriva la fase actual del año", () => {
    expect(getCurrentPhase(at("2026-12-06T12:00:00-05:00")).id).toBe(1);
    expect(getCurrentPhase(at("2028-03-01T12:00:00-05:00")).id).toBe(2);
    expect(getCurrentPhase(at("2038-06-01T12:00:00-05:00")).id).toBe(6);
    expect(getCurrentPhase(at("2050-01-01T12:00:00-05:00")).id).toBe(9);
  });

  it("marca fases como completadas, actual y por venir", () => {
    const now = at("2029-01-01T12:00:00-05:00");
    expect(getPhaseStatus(lifePhases[0]!, now)).toBe("completed");
    expect(getPhaseStatus(lifePhases[1]!, now)).toBe("current");
    expect(getPhaseStatus(lifePhases[2]!, now)).toBe("upcoming");
  });

  it("calcula los años del plan", () => {
    expect(getPlanYears()).toBe(20);
  });
});
