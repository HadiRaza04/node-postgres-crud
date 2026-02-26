const express = require('express');
const cors = require('cors');
const { PORT } = require('./env');
const pool = require('./config/db');
const errorHandler = require('./middlewares/errorHandler');
const userRoutes = require('./routes/userRoutes');
const createUserTable = require('./data/createUserTable');

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// error handling middleware
app.use(errorHandler);

// create user table if not exists
createUserTable();

// routes
app.use('/api', userRoutes);


app.get('/', async (req, res) => {
    const result = await pool.query('SELECT current_database()')
    res.send(result);
})


// listen
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));