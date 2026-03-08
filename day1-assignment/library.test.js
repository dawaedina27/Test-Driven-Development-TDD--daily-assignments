const borrowBook = require('./library');

/**
 * Borrowing a book that exists should:
 * - Return success message
 * - Remove the book from the list
 */
test("borrow available book", () => {
    const books = ["Moby Dick", "1984", "Pride and Prejudice"];

    const message = borrowBook("1984", books);

    expect(message).toBe("You have borrowed '1984'.");
    expect(books).not.toContain("1984");
    expect(books.length).toBe(2);
});


/**
 * Borrowing a book that does not exist should:
 * - Return failure message
 * - Not modify the list
 */
test("borrow unavailable book", () => {
    const books = ["Moby Dick", "1984"];

    const message = borrowBook("The Hobbit", books);

    expect(message).toBe("Sorry, 'The Hobbit' is not available.");
    expect(books.length).toBe(2);
});


/**
 * Borrowing from an empty list should:
 * - Return failure message
 * - Keep list empty
 */
test("borrow from empty list", () => {
    const books = [];

    const message = borrowBook("1984", books);

    expect(message).toBe("Sorry, '1984' is not available.");
    expect(books.length).toBe(0);
});


/**
 * Borrowing multiple books should shrink the list properly.
 */
test("multiple borrows reduce list correctly", () => {
    const books = ["Moby Dick", "1984"];

    borrowBook("Moby Dick", books);
    borrowBook("1984", books);

    expect(books).toEqual([]);
});