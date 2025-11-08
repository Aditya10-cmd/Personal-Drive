const mongoose = require('mongoose');
const connection = mongoose.connect('mongodb://0.0.0.0/BACKEND').then(() => {
    console.log("Connected to DB");
})

module.exports = connection;