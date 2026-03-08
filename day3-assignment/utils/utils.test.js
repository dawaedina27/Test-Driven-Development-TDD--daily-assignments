// Import the utility module we want to test.
// require('./utils') loads the functions exported from utils.js.
const utils = require('./utils');

// describe() groups related tests together.
// This is the main test suite for the utility module.
describe("Utility Module Testing", () => {

  // -------------------------------------------------
  // 1. Exact Equality
  // -------------------------------------------------

  // This describe block groups tests related to equality matchers.
  describe("Exact Equality", () => {

    // test() defines an individual test case.
    // This test checks that sum(2,2) equals 4 using the toBe matcher.
    test("toBe - sum should equal 4", () => {
      // expect() receives the value to test.
      // toBe() checks for exact equality (===).
      expect(utils.sum(2, 2)).toBe(4);
    });

    // This test intentionally fails to demonstrate Jest error messages.
    test("toBe - failing example", () => {
      // sum(2,2) is 4, not 5, so this test will fail.
      expect(utils.sum(2, 2)).toBe(5);
    });

    // Test for object equality using toEqual().
    test("toEqual - createUser returns correct object", () => {
      // Call the createUser function and store the result.
      const user = utils.createUser("Alice", 30);

      // toEqual compares object values (deep equality).
      expect(user).toEqual({
        name: "Alice",        // expected name
        age: 30,              // expected age
        createdAt: user.createdAt // compare the generated date
      });
    });

    // Failing example for toEqual().
    test("toEqual - failing example", () => {
      const user = utils.createUser("Alice", 30);

      // Age intentionally set incorrectly to make test fail.
      expect(user).toEqual({
        name: "Alice",
        age: 31,
        createdAt: user.createdAt
      });
    });

    // Test strict equality using toStrictEqual().
    test("toStrictEqual - strict equality success", () => {
      // Create two identical objects.
      const obj1 = { a: 1 };
      const obj2 = { a: 1 };

      // toStrictEqual checks deep equality and structure.
      expect(obj1).toStrictEqual(obj2);
    });

    // Demonstrates failure of toStrictEqual().
    test("toStrictEqual - failing due to undefined property", () => {
      // obj1 has an extra undefined property.
      const obj1 = { a: 1, b: undefined };

      // obj2 does not have that property.
      const obj2 = { a: 1 };

      // toStrictEqual treats these as different objects.
      expect(obj1).toStrictEqual(obj2);
    });

  });

  // -------------------------------------------------
  // 2. Negation (.not)
  // -------------------------------------------------

  // Tests that demonstrate use of .not
  describe("Negation", () => {

    // Test that sum(1,1) is NOT equal to 3.
    test("not.toBe - sum should not equal 3", () => {
      expect(utils.sum(1, 1)).not.toBe(3);
    });

    // This test fails because sum(1,1) actually equals 2.
    test("not.toBe - failing example", () => {
      expect(utils.sum(1, 1)).not.toBe(2);
    });

    // Create an array and check that it does not contain 4.
    test("not.toContain - array should not contain value", () => {
      const arr = [1, 2, 3];
      expect(arr).not.toContain(4);
    });

    // This fails because 2 is actually inside the array.
    test("not.toContain - failing example", () => {
      const arr = [1, 2, 3];
      expect(arr).not.toContain(2);
    });

  });

  // -------------------------------------------------
  // 3. Truthiness
  // -------------------------------------------------

  // Tests for truthy and falsy values.
  describe("Truthiness", () => {

    // findInArray returns true when value exists.
    test("toBeTruthy - value exists in array", () => {
      expect(utils.findInArray([1,2,3], 2)).toBeTruthy();
    });

    // Failing example (value not found).
    test("toBeTruthy - failing example", () => {
      expect(utils.findInArray([1,2,3], 4)).toBeTruthy();
    });

    // Value does not exist → false.
    test("toBeFalsy - value not in array", () => {
      expect(utils.findInArray([1,2,3], 4)).toBeFalsy();
    });

    // Failing example.
    test("toBeFalsy - failing example", () => {
      expect(utils.findInArray([1,2,3], 2)).toBeFalsy();
    });

    // Test for null values.
    test("toBeNull - passing example", () => {
      const value = null;
      expect(value).toBeNull();
    });

    // This fails because value is not null.
    test("toBeNull - failing example", () => {
      const value = 5;
      expect(value).toBeNull();
    });

    // Test if a value is defined.
    test("toBeDefined - user object defined", () => {
      const user = utils.createUser("Bob", 25);
      expect(user).toBeDefined();
    });

    // This fails because undefined is not defined.
    test("toBeDefined - failing example", () => {
      const value = undefined;
      expect(value).toBeDefined();
    });

  });

  // -------------------------------------------------
  // 4. Number Matchers
  // -------------------------------------------------

  describe("Number Matchers", () => {

    // Check if result is greater than a number.
    test("toBeGreaterThan", () => {
      expect(utils.sum(2,3)).toBeGreaterThan(4);
    });

    // Failing example.
    test("toBeGreaterThan - failing", () => {
      expect(utils.sum(2,2)).toBeGreaterThan(5);
    });

    // Check if value is less than or equal to 5.
    test("toBeLessThanOrEqual", () => {
      expect(utils.approximateDivision(10,2)).toBeLessThanOrEqual(5);
    });

    // Failing example.
    test("toBeLessThanOrEqual - failing", () => {
      expect(utils.approximateDivision(10,2)).toBeLessThanOrEqual(4);
    });

    // Floating point comparison.
    test("toBeCloseTo - floating point division", () => {
      expect(utils.approximateDivision(0.3,0.1)).toBeCloseTo(3);
    });

    // Failing floating-point comparison.
    test("toBeCloseTo - failing example", () => {
      expect(utils.approximateDivision(0.3,0.1)).toBeCloseTo(4);
    });

  });

  // -------------------------------------------------
  // 5. String Matchers
  // -------------------------------------------------

  describe("String Matchers", () => {

    // Check if string matches regex pattern.
    test("toMatch regex", () => {
      const user = utils.createUser("Alice", 30);
      expect(user.name).toMatch(/Ali/);
    });

    // Failing regex example.
    test("toMatch - failing", () => {
      const user = utils.createUser("Alice", 30);
      expect(user.name).toMatch(/Bob/);
    });

    // Check that regex does NOT match.
    test("not.toMatch", () => {
      const user = utils.createUser("Alice", 30);
      expect(user.name).not.toMatch(/Bob/);
    });

    // Failing negative regex test.
    test("not.toMatch - failing", () => {
      const user = utils.createUser("Alice", 30);
      expect(user.name).not.toMatch(/Ali/);
    });

  });

  // -------------------------------------------------
  // 6. Arrays / Iterables
  // -------------------------------------------------

  describe("Arrays and Iterables", () => {

    // Check if array contains a value.
    test("toContain value", () => {
      const arr = [1,2,3];
      expect(arr).toContain(2);
    });

    // Failing example.
    test("toContain - failing", () => {
      const arr = [1,2,3];
      expect(arr).toContain(5);
    });

    // Create a Set and check if it contains a value.
    test("Set contains value", () => {
      const set = new Set([1,2,3]);
      expect(set).toContain(2);
    });

    // Failing Set example.
    test("Set contains - failing", () => {
      const set = new Set([1,2,3]);
      expect(set).toContain(5);
    });

  });

  // -------------------------------------------------
  // 7. Exceptions
  // -------------------------------------------------

  describe("Exception Testing", () => {

    // Test if parseJSON throws an error when no argument is passed.
    test("toThrow when JSON is empty", () => {
      expect(() => utils.parseJSON()).toThrow();
    });

    // Test if specific error message is thrown.
    test("toThrow specific message", () => {
      expect(() => utils.parseJSON(""))
        .toThrow("No JSON string provided");
    });

    // Failing example because valid JSON does not throw an error.
    test("toThrow - failing example", () => {
      expect(() => utils.parseJSON('{"valid": true}')).toThrow();
    });

  });

});