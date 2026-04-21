const mongoose = require('mongoose');

const serviceProviderSchema = new mongoose.Schema({
    sname: {
        type: String,
        required: true
    },
    subsname: {
        type: String,
        required:true
    },
    spname: {
        type: String,
        required:true
    },
    spbname: {
        type: String,
        required:true
    },
    phone: {
        type: Number,
        required:true
    },
    email: {
        type: String,
        required:true
    },
    address: {
        type: String,
        required: true,
    },
})

module.exports=mongoose.model("serviceproviders", serviceProviderSchema);