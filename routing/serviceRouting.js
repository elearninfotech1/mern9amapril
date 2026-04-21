const express = require('express');
const Service = require('../model/serviceModel');
const serviceRouter = express.Router();

serviceRouter.get('/service', async (req, res) => {
    try
    {
        const servicedata =await Service.find();
        if (servicedata.length > 0)
        {
            res.send({servicedata, message: 'Services Fetched Successfully'});
        }
        else
        {
            res.send({message: 'No services found'});
        }
    }
    catch (err)
    {
        res.send({message: 'Failed to fetch services', error: err.message});
    }
});

serviceRouter.post('/service', async (req, res) => {
    try
    {
        const servicedata = new Service(req.body);
        const result = await servicedata.save();
        if(result._id)
        {
            res.send({result, message: 'Service Added Successfully'});
        }
        else
        {
            res.send({message: 'Failed to add service'});
        }
    }
    catch(err)
    {
        res.send({message: 'Failed to add service', error: err.message});
    }
});

serviceRouter.delete('/service/:sid', async (req, res) => {
    try
    {
        const sid = req.params.sid;
        const servicedata = await Service.deleteOne({ _id: sid });
        if (servicedata.deletedCount > 0)
        {
            res.send({message: 'Service Deleted Successfully'});
        }
        else
        {
            res.send({message: 'Service not found'});
        }
    }
    catch(err)
    {
        res.send({message: 'Failed to delete service', error: err.message});
    }
});


serviceRouter.get('/service/:sername', async (req, res) => {
    try
    {
        const sername = req.params.sername;
        const servicedata =await Service.findOne({ sname: sername });
        if (servicedata)
        {
            res.send(servicedata);
        }
        else
        {
            res.send({message: 'Service not found'});
        }
    }
    catch (err)
    {
        res.send({message: 'Failed to fetch services', error: err.message});
    }
});


serviceRouter.put('/service/:sid', async (req, res) => {
    try {
        const sid = req.params.sid;
        const servicedata = await Service.updateOne({ _id: sid },{$set: req.body});
        
        if (servicedata.modifiedCount > 0)
        {
            res.send({message: 'Service Updated Successfully'});
        }
        else
        {
            res.send({message: 'Service not found or no changes made'});
        }
    }
    catch (err) {
        res.send({message: 'Failed to update service', error: err.message});
    }
});

module.exports = serviceRouter;