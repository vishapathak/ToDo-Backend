const express = require('express');
const userRoutes = require('./routes/v1/user.route');
require('dotenv').config();
const connectDB = require('./connections/dbconnection');

const app = express();

app.use(express.json());
app.use(userRoutes);


const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
