"use strict";
class Book {
    constructor(id, title, author, stock, status = "available") {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
class Member {
    constructor(id, name, contact, status = "active", lendedBooks = []) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
        this.lendedBooks = lendedBooks;
    }
}
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    constructor() {
        this.books = [];
        this.members = [];
        this.lendedRecords = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách.");
            return;
        }
        this.books.forEach(book => {
            console.log(`ID: ${book.id}, Title: ${book.title}, Author: ${book.author}, Stock: ${book.stock}, Status: ${book.status}`);
        });
    }
}
// ===== DEMO =====
const lib = new Library();
lib.addBook(new Book(1, "Clean Code", "Robert C. Martin", 3));
lib.addBook(new Book(2, "You Don’t Know JS", "Kyle Simpson", 2));
lib.addBook(new Book(3, "Design Patterns", "GoF", 1));
lib.showBooks();
