//import book model
var Book = require('../models/bookm');
var express = require('express');
var router = express.Router();
//login check
function requireLogin(req, res, next)
{
    // redirect logged out users
    if (!req.session || !req.session.userId)
    {
        return res.redirect('/users/login');
    }
    next();
}
//must be logged in to see book routes
router.use(requireLogin);

router.get('/add', function(req, res)
{
    res.render('add', { title: 'Add Book' });
});
router.post('/', async function(req, res, next)
{
        var newbook = new Book
        ({
            title: req.body.title,
            author:req.body.author,
            genre:req.body.genre,
            status:req.body.status,
            user: req.session.userId
        });
        await newbook.save();
        res.redirect('/books');
});
//delete book if it belongs to real user
router.post('/delete/:id', async function(req, res, next)
{
    await Book.findOneAndDelete
    ({
        _id: req.params.id,
        user: req.session.userId
    });
    res.redirect('/books');
});
//display edit book page
router.get('/edit/:id', async function(req, res, next)
{
    var existbook = await Book.findOne
    ({
        _id: req.params.id,
        user:req.session.userId
    });
//error if book doesn't belong to user
   if (!existbook)
    {
        return res.status(404).send('Book not found');
    }
    res.render('edit',
    {
        title: 'Edit Book',
        book: existbook
    });
});
router.post('/edit/:id', async function(req, res, next)
{
        var existbook = await Book.findOne
        ({
            _id: req.params.id,
            user: req.session.userId
        });
        //return error if not owned
        if (!existbook)
        {
            return res.status(404).send('Book not found');
        }
        existbook.title= req.body.title;
        existbook.author= req.body.author;
        existbook.genre = req.body.genre;
        existbook.status= req.body.status;
        await existbook.save();
        res.redirect('/books');
});
//read all books from mongo
router.get('/', async function(req, res, next)
{
    var userbooks = await Book.find
    ({
            user: req.session.userId
    });
            res.render('books',
    {
        title: 'My Collection',
        books: userbooks
    });
});
module.exports = router;