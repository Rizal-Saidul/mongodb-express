const express = require('express')
const dotenv = require('dotenv')
const { default: connectDB } = require('./db/db.mjs')

const app = express()
dotenv.config()
connectDB()

const port = process.env.PORT || 7000;

app.listen(port, ()=> {
    console.log(`running in port ${port}`)
})