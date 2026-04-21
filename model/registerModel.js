const mongoose = require('mongoose');

const registerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    phone: {
        type:Number,
        required: true,
    },
    address: {
        type: String,
        required: false
    }
})

module.exports=mongoose.model("registers", registerSchema);