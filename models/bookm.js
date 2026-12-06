
const mongoose =require('mongoose');

//gives structure of a book in database
const bookSchema= new mongoose.Schema
({
    title:
            {
        type: String,
        required:true,
        trim: true
            },
    author:
            {
        type:String,
        required: true,
        trim:true
            },
    genre:
            {
        type:String,
        required: true,
        trim:true
            },
        status: 
    {
        type: String,
        required: true,
        enum:['Want to Read', 'Reading', 'Completed']
    },
//user id stored as req.session.userId
//stores which user owns book
    user:
    {
        //uses mongo id format to idenfify user
        type: mongoose.Schema.Types.ObjectId,
        //connects field to user
        ref:'User',
        //every book needs an owner
        required: true
    }
});

//create and export book
module.exports= mongoose.model('Book',bookSchema);
