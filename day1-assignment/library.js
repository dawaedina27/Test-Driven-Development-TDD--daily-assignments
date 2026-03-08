/**
 * Allows a user to borrow a book if it exists in availableBooks.
 *
 * @param {string} bookTitle - Title of the book to borrow.
 * @param {string[]} availableBooks - List of currently available books.
 * @returns {string} Result message indicating success or failure.
 */
function borrowBook(bookTitle, availableBooks) {

    // Check if the book exists in the list
    const index = availableBooks.indexOf(bookTitle);

    if (index !== -1) {
        // Remove the book from the list
        availableBooks.splice(index, 1);

        return `You have borrowed '${bookTitle}'.`;
    }

    // If book not found
    return `Sorry, '${bookTitle}' is not available.`;
}

module.exports = borrowBook;