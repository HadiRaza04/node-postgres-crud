
const { Pool } = require('pg');
const { DB, DB_PORT, USER, PASSWORD, HOST } = require('../env');
require('dotenv').config();

const pool = new Pool({
    user: USER,
    host: HOST,
    database: DB,
    password: PASSWORD,
    port: DB_PORT,
})
// const pool = new Pool({
//   user: process.env.USER,
//   host: process.env.HOST,      // This will now be 'localhost'
//   database: process.env.DB,
//   password: process.env.PASSWORD,
//   port: process.env.DB_PORT,
// });

// const connectDB = async () => {
//     try {
//         await pool.connect();
//         console.log('Connected to the database successfully!');
//     } catch (error) {
//         console.error('Error connecting to the database:', error);
//     }
// }
// connectDB();

pool.on('connect', () => {
    console.log('Connected to the database successfully!');
});

module.exports = pool;