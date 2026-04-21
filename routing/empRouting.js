const express = require('express');
const Employee=require('../model/employeeModel');
const empRouting = express.Router();

empRouting.get("/employee", async (req, res) => {
    try {
        const empData= await Employee.find();
        if (empData.length > 0) {
            res.send({message: "Employee Data Found", data: empData});
        } else {
            res.send({ message: "No Employee Found" });
        }
    }
    catch (error) {
        res.send({ message: error.message });
    }
})

empRouting.post("/employee", async (req, res) => {
    try
    {
        const empData = new Employee(req.body);
        const result=await empData.save(); // _id creation is done by default by MongoDB
        if (result._id) {
            res.send({message: "Employee Added Successfully", data: result});
        }
        else {
            res.send({ message: "Failed to add employee" });
        }
    }
    catch (error)    {
        res.send({ message: error.message });
    }
})

empRouting.get("/employee/:eid", async (req, res) => {
    try
    {
        const eid = req.params.eid;
        const empData = await Employee.findOne({ _id: eid });
        if (empData) {
            res.send({ message: "Employee Found", data: empData });
        }
        else {
            res.send({ message: "Employee not found" });
        }
    }
    catch (error)    {
        res.send({ message: error.message });
    }
})

empRouting.put("/employee/:eid", async (req, res) => {
    try
    {
        const eid = req.params.eid;
        const empData = await Employee.updateOne({ _id: eid }, { $set: req.body });
        if (empData.modifiedCount > 0) {
            res.send({ message: "Employee Updated Successfully" });
        }
        else {
            res.send({ message: "Failed to update employee" });
        }
    }
    catch (error)    {
        res.send({ message: error.message });
    }
})

empRouting.delete("/employee/:eid", async (req, res) => {
    try
    {
        const eid = req.params.eid;
        const empData = await Employee.deleteOne({ _id: eid });
        if (empData.deletedCount > 0) {
            res.send({ message: "Employee Deleted Successfully" });
        }
        else {
            res.send({ message: "Failed to delete employee" });
        }
    }
    catch (error)    {
        res.send({ message: error.message });
    }
})

module.exports = empRouting;