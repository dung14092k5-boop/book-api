const express = require('express');
const axios = require('axios');

let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();



// Register New User
public_users.post("/register", (req,res) => {

    const username = req.body.username;
    const password = req.body.password;

    if (!username || !password) {
        return res.status(404).json({
            message: "Unable to register user"
        });
    }

    if (isValid(username)) {
        return res.status(404).json({
            message: "User already exists"
        });
    }

    users.push({
        username: username,
        password: password
    });

    return res.status(200).json({
        message: "User successfully registered. Now you can login"
    });

});


// Get the book list available in the shop
public_users.get('/', function (req, res) {

    const getBooks = new Promise((resolve, reject) => {
        resolve(books);
    });

    getBooks.then((data) => {
        res.status(200).json(data);
    });

});


// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {

    const isbn = req.params.isbn;

    const getBook = new Promise((resolve, reject) => {

        if (books[isbn]) {
            resolve(books[isbn]);
        } else {
            reject("Book not found");
        }

    });

    getBook
        .then((data) => {
            res.status(200).json(data);
        })
        .catch((err) => {
            res.status(404).json({
                message: err
            });
        });

});


// Get book details based on author
public_users.get('/author/:author', async function (req, res) {

    try {

        const author = req.params.author;

        const response =
            await axios.get('http://localhost:5000/');

        const allBooks = response.data;

        const result =
            Object.values(allBooks).filter(
                book => book.author === author
            );

        res.status(200).json(result);

    } catch (err) {

        res.status(500).json(err);

    }

});


// Get all books based on title
public_users.get('/title/:title', async function (req, res) {

    try {

        const title = req.params.title;

        const response =
            await axios.get('http://localhost:5000/');

        const allBooks = response.data;

        const result =
            Object.values(allBooks).filter(
                book => book.title === title
            );

        res.status(200).json(result);

    } catch (err) {

        res.status(500).json(err);

    }

});


// Get book review
public_users.get('/review/:isbn', function (req, res) {

    const isbn = req.params.isbn;

    return res.status(200).json(
        books[isbn].reviews
    );

});
module.exports.general = public_users;
