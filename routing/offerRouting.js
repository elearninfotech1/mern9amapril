const express = require('express');
const Offer = require('../model/offerModel');
const offerRouter = express.Router();

offerRouter.get('/offer', async (req, res) => {
    try
    {
        const offerdata =await Offer.find();
        if (offerdata.length > 0)
        {
            res.send({offerdata, message: 'Offer Fetched Successfully'});
        }
        else
        {
            res.send({message: 'No offers found'});
        }
    }
    catch (err)
    {
        res.send({message: 'Failed to fetch offers', error: err.message});
    }
});

offerRouter.post('/offer', async (req, res) => {
    try
    {
        const offerdata = new Offer(req.body);
        const result = await offerdata.save();
        if(result._id)
        {
            res.send({result, message: 'Offe Added Successfully'});
        }
        else
        {
            res.send({message: 'Failed to add Offer'});
        }
    }
    catch(err)
    {
        res.send({message: 'Failed to add Offer', error: err.message});
    }
});

offerRouter.delete('/offer/:oid', async (req, res) => {
    try
    {
        const oid = req.params.oid;
        const offerdata = await Offer.deleteOne({ _id: oid });
        if (offerdata.deletedCount > 0)
        {
            res.send({message: 'Offer Deleted Successfully'});
        }
        else
        {
            res.send({message: 'Offer not found'});
        }
    }
    catch(err)
    {
        res.send({message: 'Failed to delete Offer', error: err.message});
    }
});


offerRouter.get('/offer/:oname', async (req, res) => {
    try
    {
        const oname = req.params.oname;
        const offerdata =await Offer.findOne({ oname: oname });
        if (offerdata)
        {
            res.send(offerdata);
        }
        else
        {
            res.send({message: 'Offer not found'});
        }
    }
    catch (err)
    {
        res.send({message: 'Failed to fetch offer', error: err.message});
    }
});


offerRouter.put('/offer/:oid', async (req, res) => {
    try {
        const oid = req.params.oid;
        const offerdata = await Offer.updateOne({ _id: oid },{$set: req.body});
        
        if (offerdata.modifiedCount > 0)
        {
            res.send({message: 'Offer Updated Successfully'});
        }
        else
        {
            res.send({message: 'Offer not found or no changes made'});
        }
    }
    catch (err) {
        res.send({message: 'Failed to update Offer', error: err.message});
    }
});

module.exports = offerRouter;