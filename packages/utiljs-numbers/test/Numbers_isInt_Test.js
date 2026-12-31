"use strict";

const { expect } = require("chai");
const numbers = require("..");

describe("Numbers#isInt", () => {
  const integers = [2147483647, 2147483648, -2147483648, -2147483649, 1e21];
  for (const value of integers) {
    it(`should return true for ${value}`, () => {
      expect(numbers.isInt(value)).to.be.true;
    });
  }

  it("should accept a large integer prefix in a string", () => {
    expect(numbers.isInt("2147483648px")).to.be.true;
  });

  it("should accept an array starting with a large integer", () => {
    expect(numbers.isInt([-2147483649, 5])).to.be.true;
  });

  it("should reject fractions outside the signed 32-bit range", () => {
    expect(numbers.isInt(2147483648.5)).to.be.false;
    expect(numbers.isInt("-2147483649.5")).to.be.false;
  });

  it("should reject strings that parse to infinity", () => {
    expect(numbers.isInt("1e309")).to.be.false;
    expect(numbers.isInt("-1e309")).to.be.false;
  });
});
