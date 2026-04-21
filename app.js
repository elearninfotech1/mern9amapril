const express = require('express');
const cors=require('cors');
const registerRouter = require('./routing/registerRouting');
const serviceRouter = require('./routing/serviceRouting');
const subserviceRouter = require('./routing/subServiceRouting');
const ServiceProviderRouter = require('./routing/serviceProviderRouting');
const bookServiceRouter = require('./routing/bookServiceRouting');
const contactRouter = require('./routing/contactRouting');
const offerRouter = require('./routing/offerRouting');
require('./dbconfig/dbconfig');
const app = express();

const port = 4000;
app.use(express.json());
app.use(cors());

app.use("/", registerRouter);
app.use("/", serviceRouter);
app.use("/", subserviceRouter);
app.use("/", ServiceProviderRouter);
app.use("/", bookServiceRouter);
app.use("/", contactRouter);
app.use("/", offerRouter);

app.use((req, res) => { 
    res.send('<h1>404 Not Found</h1>');
});

app.listen(port, () => { 
    console.log(`Server is running on port ${port}`);
});