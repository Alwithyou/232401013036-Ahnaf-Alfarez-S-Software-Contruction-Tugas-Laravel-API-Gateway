require('dotenv').config();

const express = require('express');
const app = express();

const mentorRoutes = require('./routes/mentor');

app.use(express.json());

// route gateway
app.use('/mentor', mentorRoutes);

app.listen(3000, () => {
    console.log('Gateway running on http://localhost:3000');
});