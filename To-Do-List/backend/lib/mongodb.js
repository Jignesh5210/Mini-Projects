const mongoose = require('mongoose')

const MONGODB_URI = 'mongodb://localhost:27017/ToDo'

const connectDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI)
        console.log("Database Connected Successfully")
    } catch (error) {
        console.log("Failed to connect Database")
        process.exit(1);
    }
}

module.exports = connectDB;