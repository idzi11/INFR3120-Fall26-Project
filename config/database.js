const mongoose = require('mongoose');

async function connectToMongoDB()
{
    try
    {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log('Successfully connected to MongoDB!');
    } catch (err)
    {
        console.error('MongoDB connection failed:', err);
        throw err;
    }
}
module.exports = connectToMongoDB;