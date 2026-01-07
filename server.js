require('dotenv').config();
let app = require('./app');  // Import the Express app from app.js
let connection=require('./src/config/db.config'); // Import the DB connection function


const port = process.env.PORT 
app.listen(port, () => {
    console.log(`Server is running on:${port}`);
    connection(); // Establish the database connection when the server starts
})