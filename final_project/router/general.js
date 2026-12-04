const axios = require('axios');

// Get all books using Async/Await
async function getAllBooks(req, res) {
    try {
        const response = await axios.get('http://localhost:5000/');
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Get books by ISBN
async function getBooksByISBN(req, res) {
    try {
        const response = await axios.get(
            `http://localhost:5000/isbn/${req.params.isbn}`
        );
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Get books by Author
async function getBooksByAuthor(req, res) {
    try {
        const response = await axios.get(
            `http://localhost:5000/author/${encodeURIComponent(req.params.author)}`
        );
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// Get books by Title
async function getBooksByTitle(req, res) {
    try {
        const response = await axios.get(
            `http://localhost:5000/title/${encodeURIComponent(req.params.title)}`
        );
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

