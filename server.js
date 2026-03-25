const express = require('express');
const mongoose = require('mongoose');
const routes = require('./routes/inventoryroutes');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/baitap8')
    .then(() => console.log("DB Connected"));

app.use('/api', routes);

app.listen(3000, () => console.log("Server running on port 3000"));