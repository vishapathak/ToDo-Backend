const { default: mongoose } = require("mongoose");

const username = process.env.DB_USERNAME;
const password = process.env.DB_PASSWORD;
const db_name = process.env.DB_NAME;
const db_host = process.env.DB_HOST;

const uri = `mongodb+srv://${username}:${password}@${db_host}/${db_name}`;

const connectDB = async() => {
    try {
        await mongoose. connect(uri);
        console.log(" db connected");
    } catch (error) {
        console.log(" db connection fail",error);
        process.exit(1);
        
    }
}

module.exports = connectDB;
