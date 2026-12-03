//import book model
var Book = require('../models/bookm');
var express = require('express');
var router = express.Router();
var books = [];

router.get('/add', function(req, res)
{
    res.render('add', { title: 'Add Book' });
});
router.post('/', async function(req, res, next)
{
        var book = new Book
        ({
            title: req.body.title,
            author:req.body.author,
            genre:req.body.genre,
            status:req.body.status
        });
        await book.save();
        res.redirect('/books');
});
router.post('/delete/:id', async function(req, res, next)
{
    await Book.findByIdAndDelete(req.params.id);
    res.redirect('/books');
});
//display edit book page
router.get('/edit/:id', async function(req, res, next)
{
    var book = await Book.findById(req.params.id);
        res.render('edit',
        {
            title: 'Edit Book',
            book: book
        });
});
router.post('/edit/:id', async function(req, res, next)
{
        var book = await Book.findById(req.params.id);
        book.title= req.body.title;
        book.author= req.body.author;
        book.genre = req.body.genre;
        book.status= req.body.status;
        await book.save();
        res.redirect('/books');
});
//read all books from mongo
router.get('/', async function(req, res, next)
{
    var books = await Book.find();
    res.render('books',
    {
        title: 'My Collection',
        books: books
    });
});
module.exports = router;