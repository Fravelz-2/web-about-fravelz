import { describe, expect, it } from "vitest";
import {
  ALIVE_FLOOR,
  DECAY_WEEKS,
  LIFE_WEEK_COUNT,
  aliveProbability,
  birthInstant,
  formatAlivePercent,
  weekIndexSinceBirth,
  weekKind,
} from "./lifeWeeks";

describe("lifeWeeks", () => {
  it("cuenta 3.120 semanas en 60 años", () => {
    expect(LIFE_WEEK_COUNT).toBe(3120);
  });

  it("el día del nacimiento es la semana 0 y una semana después es la 1", () => {
    const birth = birthInstant();
    expect(weekIndexSinceBirth(birth, birth)).toBe(0);
    expect(
      weekIndexSinceBirth(new Date(birth.getTime() + 7 * 24 * 3600 * 1000), birth),
    ).toBe(1);
  });

  it("la probabilidad baja de 100 % al piso de 5 % en un año sin señal", () => {
    expect(aliveProbability(0)).toBe(1);
    expect(aliveProbability(DECAY_WEEKS)).toBeCloseTo(ALIVE_FLOOR);
    expect(aliveProbability(DECAY_WEEKS * 3)).toBe(ALIVE_FLOOR);
    expect(aliveProbability(26)).toBeCloseTo(0.525);
  });

  it("clasifica cada semana según la señal", () => {
    expect(weekKind(11, 10, 8)).toBe("future");
    expect(weekKind(5, 10, null)).toBe("unconfirmed");
    expect(weekKind(8, 10, 8)).toBe("confirmed");
    expect(weekKind(9, 10, 8)).toBe("fading");
  });

  it("formatea el porcentaje con coma decimal", () => {
    expect(formatAlivePercent(1)).toBe("100 %");
    expect(formatAlivePercent(0.05)).toBe("5 %");
    expect(formatAlivePercent(0.525)).toBe("52,5 %");
  });
});
