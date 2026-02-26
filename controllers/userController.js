const { SALT_ROUNDS } = require("../env");
const { createUserService, getUserByIdService, getAllUsersService, updateUserService, deleteUserService } = require("../models/userModel");
const bcrypt = require('bcrypt');

const handleResponse = (res, status, message, data=null) => {
    res.status(status).json({
        status,
        message,
        data
    })
}
const createUser = async (req, res, next) => {
    const { name, email, password } = req.body;
    try {
        const existingUser = await getUserByIdService(email);
        if (existingUser) return handleResponse(res, 400, 'User with this email already exists');
        const hashPassword = bcrypt.hashSync(password, SALT_ROUNDS);
        const newUser = await createUserService(name, email, hashPassword);
        handleResponse(res, 201, 'User created successfully', newUser);
    } catch (error) {
        next(error);
    }
}
const getAllUser = async (req, res, next) => {
    try {
        const users = await getAllUsersService();
        handleResponse(res, 201, 'Users fetched successfully', users);
    } catch (error) {
        next(error);
    }
}
const getUserById = async (req, res, next) => {
    const { id } = req.params;
    try {
        const user = await getUserByIdService(id);
        if (!user) return handleResponse(res, 404, 'User not found');
        handleResponse(res, 201, 'User fetched successfully', user);
    } catch (error) {
        next(error);
    }
}
const updateUser = async (req, res, next) => {
    const { name, email, password } = req.body;
    const { id } = req.params;
    try {
        const user = await getUserByIdService(id);
        if (!user) return handleResponse(res, 404, 'User not found');
        const comparePassword = await bcrypt.compare(password, user.password);
        if (!comparePassword) return handleResponse(res, 400, 'Invalid password');

        const hashPassword = await bcrypt.hash(password, SALT_ROUNDS);
        const updatedUser = await updateUserService(id, name, email, hashPassword);
        if (!updatedUser) return handleResponse(res, 404, 'User not found');
        handleResponse(res, 201, 'User updated successfully', updatedUser);
    } catch (error) {
        next(error);
    }
}
const deleteUser = async (req, res, next) => {
    const { id } = req.params;
    try {
        const deletedUser = await deleteUserService(id);
        if (!deletedUser) return handleResponse(res, 404, 'User not found');
        handleResponse(res, 201, 'User deleted successfully', deletedUser);
    } catch (error) {
        next(error);
    }
}

module.exports = {getAllUser, createUser, updateUser, getUserById, deleteUser};