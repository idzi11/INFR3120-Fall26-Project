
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
            }
});

//create and export book
module.exports= mongoose.model('Book',bookSchema);
