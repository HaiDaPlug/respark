import { describe, expect, it } from "vitest";
import { antalMedBokstaver, kronor, medlemspris, rabatteratPris } from "./pris";

describe("medlemspris", () => {
  it("1 000 kr med 20 % rabatt blir 800 kr", () => {
    expect(medlemspris(1000, 20)).toBe(800);
  });

  it("avrundar till hela kronor", () => {
    expect(medlemspris(699, 15)).toBe(594);
  });
});

describe("kronor", () => {
  it("skriver belopp med hårt mellanslag före kr", () => {
    expect(kronor(600)).toBe("600 kr");
  });

  it("använder svensk tusentalsavgränsning och decimalkomma", () => {
    expect(kronor(1500).replace(/\s/g, " ")).toBe("1 500 kr");
    expect(kronor(0.5)).toBe("0,50 kr");
  });
});

describe("rabatteratPris", () => {
  it("avrundar inte till hela kronor: 695 kr med 25 % rabatt är 521,25 kr", () => {
    expect(rabatteratPris(695, 25)).toBe(521.25);
    expect(kronor(rabatteratPris(695, 25))).toMatch(/^521,25\skr$/);
  });
});

describe("antalMedBokstaver", () => {
  it("skriver små antal med bokstäver och större med siffror", () => {
    expect(antalMedBokstaver(6)).toBe("sex");
    expect(antalMedBokstaver(24)).toBe("24");
  });
});
