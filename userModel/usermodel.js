const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    moviename: {
        type: String
    },
    ticketprice: {
        type: String
    }
})

const userModel = mongoose.model('movie', userSchema)

module.exports = userModel