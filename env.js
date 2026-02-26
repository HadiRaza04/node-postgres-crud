require('dotenv').config();


const PORT=process.env.PORT;
const HOST=process.env.HOST;
const DB=process.env.DB;
const DB_PORT=process.env.DB_PORT;
const USER=process.env.USER;
const PASSWORD=process.env.PASSWORD;
const SALT_ROUNDS = parseInt(process.env.SALT_ROUNDS);



module.exports = {
    PORT,
    HOST,
    DB,
    DB_PORT,
    USER,
    PASSWORD,
    SALT_ROUNDS
}