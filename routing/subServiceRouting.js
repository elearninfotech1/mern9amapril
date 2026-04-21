const express = require('express');
const SubService = require('../model/subServiceModel');
const subserviceRouter = express.Router();

subserviceRouter.get('/subservice', async (req, res) => {
    try
    {
        const subservicedata =await SubService.find();
        if (subservicedata.length > 0)
        {
            res.send({subservicedata, message: 'Sub Services Fetched Successfully'});
        }
        else
        {
            res.send({message: 'No sub services found'});
        }
    }
    catch (err)
    {
        res.send({message: 'Failed to fetch services', error: err.message});
    }
});

subserviceRouter.post('/subservice', async (req, res) => {
    try
    {
        const subservicedata = new SubService(req.body);
        const result = await subservicedata.save();
        if(result._id)
        {
            res.send({result, message: 'Sub Service Added Successfully'});
        }
        else
        {
            res.send({message: 'Failed to add sub service'});
        }
    }
    catch(err)
    {
        res.send({message: 'Failed to add sub service', error: err.message});
    }
});

subserviceRouter.delete('/subservice/:sid', async (req, res) => {
    try
    {
        const sid = req.params.sid;
        const subservicedata = await SubService.deleteOne({ _id: sid });
        if (subservicedata.deletedCount > 0)
        {
            res.send({message: 'Sub Service Deleted Successfully'});
        }
        else
        {
            res.send({message: 'Sub Service not found'});
        }
    }
    catch(err)
    {
        res.send({message: 'Failed to delete sub service', error: err.message});
    }
});


subserviceRouter.get('/subservice/:sname', async (req, res) => {
    try
    {
        const sname = req.params.sname;
        const subservicedata =await SubService.find({ sname: sname });
        if (subservicedata.length > 0)
        {
            res.send({ message: subservicedata });
        }
        else
        {
            res.send({message: 'No sub services found'});
        }
    }
    catch (err)
    {
        res.send({message: 'Failed to fetch services', error: err.message});
    }
});

subserviceRouter.get('/subser/:subsname', async (req, res) => {
    try
    {
        const subsname = req.params.subsname;
        const subservicedata =await SubService.findOne({ subsname: subsname });
        if (subservicedata)
        {
            res.send({ message: subservicedata });
        }
        else
        {
            res.send({message: 'No sub services found'});
        }
    }
    catch (err)
    {
        res.send({message: 'Failed to fetch services', error: err.message});
    }
});


subserviceRouter.put('/subservice/:sid', async (req, res) => {
    try {
        const sid = req.params.sid;
        const subservicedata = await SubService.updateOne({ _id: sid },{$set: req.body});
        
        if (subservicedata.modifiedCount > 0)
        {
            res.send({message: 'Sub Service Updated Successfully'});
        }
        else
        {
            res.send({message: 'Sub Service not found or no changes made'});
        }
    }
    catch (err) {
        res.send({message: 'Failed to update sub service', error: err.message});
    }
});

module.exports = subserviceRouter;