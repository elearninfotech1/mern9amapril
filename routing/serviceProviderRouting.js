const express = require('express');
const ServiceProvider = require('../model/serviceProviderModel');
const ServiceProviderRouter = express.Router();

ServiceProviderRouter.get('/serviceprovider', async (req, res) => {
    try
    {
        const servicePdata =await ServiceProvider.find();
        if (servicePdata.length > 0)
        {
            res.send({servicePdata, message: 'Services Provider Fetched Successfully'});
        }
        else
        {
            res.send({message: 'No service providers found'});
        }
    }
    catch (err)
    {
        res.send({message: 'Failed to fetch services', error: err.message});
    }
});

ServiceProviderRouter.post('/serviceprovider', async (req, res) => {
    try
    {
        const servicepdata = new ServiceProvider(req.body);
        const result = await servicepdata.save();
        if(result._id)
        {
            res.send({result, message: 'Service Provider Added Successfully'});
        }
        else
        {
            res.send({message: 'Failed to add Service Provider'});
        }
    }
    catch(err)
    {
        res.send({message: 'Failed to add Service Provider', error: err.message});
    }
});

ServiceProviderRouter.delete('/serviceprovider/:sid', async (req, res) => {
    try
    {
        const sid = req.params.sid;
        const servicepdata = await ServiceProvider.deleteOne({ _id: sid });
        if (servicepdata.deletedCount > 0)
        {
            res.send({message: 'Service Provider Deleted Successfully'});
        }
        else
        {
            res.send({message: 'Service Provider Unable to Delete'});
        }
    }
    catch(err)
    {
        res.send({message: 'Failed to delete service provider', error: err.message});
    }
});


ServiceProviderRouter.get('/serviceprovider/:sername/:subsname', async (req, res) => {
    try
    {
        const { sername, subsname } = req.params;
        const servicedata =await ServiceProvider.find({ sname: sername, subsname:subsname });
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


ServiceProviderRouter.put('/serviceprovider/:sid', async (req, res) => {
    try {
        const sid = req.params.sid;
        const servicedata = await ServiceProvider.updateOne({ _id: sid },{$set: req.body});
        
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

module.exports = ServiceProviderRouter;