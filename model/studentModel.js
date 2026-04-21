const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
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

module.exports=mongoose.model("students", studentSchema);