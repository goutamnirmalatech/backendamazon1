const mysql = require('mysql2');
const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT,
    password:process.env.DB_PASSWORD,
    database: process.env.DB_NAME
     
})
connection.connect(function (err){
    if (err){
        console.log('error',err.sqlMessage)
    }
    else{
        console.log("connected...")
    }
})
module.exports = connection;