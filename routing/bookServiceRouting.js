const express = require('express');
const BookService = require('../model/bookServiceModel');
const bookServiceRouter = express.Router();

bookServiceRouter.get('/bookservice', async (req, res) => {
    try
    {
        const sdata =await BookService.find();
        if (sdata.length > 0)
        {
            res.send({sdata, message: 'Service Data Fetched Successfully'});
        }
        else
        {
            res.send({message: 'Unable to Fetch Book Service Data'});
        }
    }
    catch (err)
    {
        res.send({message: err.message});
    }
});

bookServiceRouter.post('/bookservice', async (req, res) => {
    try
    {
        const servicepdata = new BookService(req.body);
        const result = await servicepdata.save();
        if(result._id)
        {
            res.send({result, message: 'Service Booked Successfully'});
        }
        else
        {
            res.send({message: 'Failed to Book The Service'});
        }
    }
    catch(err)
    {
        res.send({message: 'Failed to Book Service', error: err.message});
    }
});

bookServiceRouter.delete('/bookservice/:sid', async (req, res) => {
    try
    {
        const sid = req.params.sid;
        const servicepdata = await BookService.deleteOne({ _id: sid });
        if (servicepdata.deletedCount > 0)
        {
            res.send({message: 'Service Data Deleted Successfully'});
        }
        else
        {
            res.send({message: 'Service Data Unable to Delete'});
        }
    }
    catch(err)
    {
        res.send({message: 'Failed to delete service Data', error: err.message});
    }
});


bookServiceRouter.put('/bookservice/:sid', async (req, res) => {
    try {
        const sid = req.params.sid;
        const servicedata = await BookService.updateOne({ _id: sid },{$set: req.body});
        
        if (servicedata.modifiedCount > 0)
        {
            res.send({message: 'Service Data Updated Successfully'});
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

module.exports = bookServiceRouter;