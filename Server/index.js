import express from 'express';
import 'dotenv/config'
import chalk from 'chalk';
import connectDB from './config/db.js';


// Instance of Express 
const app = express()

// Connect to the database
connectDB()

const port = process.env.PORT || 5000
app.listen(port, ()=>{
    console.log(chalk.yellow(`Server is running on port ${port}`))
})