const express = require('express');
const Student = require('../model/studentModel');
const stuRouter = express.Router();

stuRouter.get('/students', async (req, res) => {
    try
    {
        const studentdata =await Student.find();
        res.send(studentdata);
    }
    catch (err)
    {
        res.send({message: 'Failed to fetch students', error: err.message});
    }
});

stuRouter.post('/students', async (req, res) => {
    try
    {
        const studentdata = new Student(req.body);
        const result = await studentdata.save();
        res.send({result, message: 'Student Added Successfully'});
    }
    catch(err)
    {
        res.send({message: 'Failed to add student', error: err.message});
    }
});

stuRouter.delete('/students/:sid', async (req, res) => {
    try
    {
        const sid = req.params.sid;
        const studentdata = await Student.deleteOne({ _id: sid });
        res.send({message: 'Student Deleted Successfully'});
    }
    catch(err)
    {
        res.send({message: 'Failed to delete student', error: err.message});
    }
});


stuRouter.get('/students/:sid', async (req, res) => {
    try
    {
        const sid= req.params.sid;
        const studentdata =await Student.findOne({ _id: sid });
        res.send(studentdata);
    }
    catch (err)
    {
        res.send({message: 'Failed to fetch students', error: err.message});
    }
});


stuRouter.put('/students/:sid', async (req, res) => {
    try {
        const sid = req.params.sid;
        const studentdata = await Student.updateOne({ _id: sid },{$set: req.body});
        res.send({message: 'Student Updated Successfully'});
    }
    catch (err) {
        res.send({message: 'Failed to update student', error: err.message});
    }
});

module.exports = stuRouter;