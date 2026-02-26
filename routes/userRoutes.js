const express = require('express');
const { getAllUser, createUser, updateUser, getUserById, deleteUser } = require('../controllers/userController');
const validateUser = require('../middlewares/inputValidator');

const router = express.Router();

router.get('/user', getAllUser)
router.post('/user', validateUser, createUser)
router.put('/user/:id', validateUser, updateUser)
router.get('/user/:id', getUserById)
router.delete('/user/:id', deleteUser)

module.exports = router;