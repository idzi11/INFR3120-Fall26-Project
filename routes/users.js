var express = require('express');
var router = express.Router();
var bcrypt = require('bcryptjs');
var User = require('../models/user');

// Display registration page
router.get('/register', function(req, res) {
    res.render('register', {
        title: 'Register',
        error: null
    });
});

// Register a new user
router.post('/register', async function(req, res, next) {
    try {
        const { username, email, password } = req.body;

        // Validate required fields
        if (!username || !email || !password || password.length < 8) {
            return res.render('register', {
                title: 'Register',
                error: 'Complete all fields. Password must be at least 8 characters.'
            });
        }

        // Check if the account already exists
        const existingUser = await User.findOne({
            $or: [
                { username: username.trim() },
                { email: email.trim().toLowerCase() }
            ]
        });

        if (existingUser) {
            return res.render('register', {
                title: 'Register',
                error: 'Username or email already exists.'
            });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create and save the user
        const newUser = new User({
            username: username,
            email: email,
            password: hashedPassword
        });

        await newUser.save();

        res.redirect('/users/login');

    } catch (err) {
        if (err.code === 11000) {
            return res.render('register', {
                title: 'Register',
                error: 'Username or email already exists.'
            });
        }
        next(err);
    }
});
// Display login page
router.get('/login', function(req, res) {
    res.render('login', {
        title: 'Login',
        error: null
    });
});

// Process login
router.post('/login', async function(req, res, next) {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.render('login', {
                title: 'Login',
                error: 'Please enter your username and password.'
            });
        }

        // Find user in MongoDB
        const user = await User.findOne({
            username: username.trim().toLowerCase()
        });

        // Verify password
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.render('login', {
                title: 'Login',
                error: 'Invalid username or password.'
            });
        }

        // Create a new authenticated session
        req.session.regenerate(function(err) {
            if (err) return next(err);

            req.session.userId = user._id.toString();
            req.session.username = user.username;

            req.session.save(function(err) {
                if (err) return next(err);
                res.redirect('/books');
            });
        });

    } catch (err) {
        next(err);
    }
});

// Log out the user
router.post('/logout', function(req, res, next) {
    req.session.destroy(function(err) {
        if (err) return next(err);

        res.clearCookie('connect.sid');
        res.redirect('/');
    });
});
module.exports = router;