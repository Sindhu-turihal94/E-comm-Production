const express = require('express');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());
let limiter = require('./src/middlewares/ratelimit')
app.use(limiter); // Apply rate limiting middleware
let statusrouter=require('./src/routes/status.routes'); // Import routes and pass the app instance
let factrouter=require('./src/routes/fact.routes');
let productrouter=require('./src/routes/product.routes'); // Import product routes
app.use('/api',factrouter); // register fact routes with /api 
app.use('/',statusrouter); // register status routes with /
app.use('/v2',productrouter); // register product routes with /v2
module.exports = app;  // Export the app for use in server.js