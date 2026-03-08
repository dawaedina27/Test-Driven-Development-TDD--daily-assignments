const {add, subtract, multiply, divide} = require('../calculator');

// Test cases for add function
test("add two numbers", () => {
    expect(add(1, 2)).toBe(3);
});


// Test cases for subtract function
test("subtract two numbers", () => {
    expect(subtract(5, 3)).toBe(2);
});


// Test cases for multiply function
test("multiply two numbers", () => {
    expect(multiply(4, 3)).toBe(12);
});

// Test cases for divide function
test("divide two numbers", () => {
    expect(divide(10, 2)).toBe(5);
});

// Test division by zero
test("divide by zero should throw error", () => {
    expect(() => divide(10, 0)).toThrow("Cannot divide by zero");
});


