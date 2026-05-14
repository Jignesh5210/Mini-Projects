const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    todoData: {
        type: String
    }
})

module.exports = mongoose.model("User", userSchema);