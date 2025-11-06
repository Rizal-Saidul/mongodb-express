import Users from "../models/users.mjs";
import asynchandler from "../utils/asynhandler.js";

// CREATE
export const createUser = asynchandler(async(req, res) => {
    const { name, birth, gender, clas, address } = req.body;
    const user = new Users({ name, birth, gender, clas, address });
    const saved = await user.save();
    res.status(201).json(saved);
});

// READ ALL
export const getUsers = asynchandler(async(req, res) => {
    const users = await Users.find();
    res.status(200).json(users);
});

// READ ONE
export const getUserById = asynchandler(async(req, res) => {
    const user = await Users.findById(req.params.id);
    if (!user) {
        res.status(404);
        throw new Error('User not found');
    }
    res.status(200).json(user);
});

// UPDATE
export const updateUser = asynchandler(async(req, res) => {
    const { name, birth, gender, clas, address } = req.body;
    const user = await Users.findById(req.params.id);
    
    if (!user) {
        res.status(404);
        throw new Error('User not found');
    }

    user.name = name || user.name;
    user.birth = birth || user.birth;
    user.gender = gender !== undefined ? gender : user.gender;
    user.clas = clas || user.clas;
    user.address = address || user.address;

    const updated = await user.save();
    res.status(200).json(updated);
});

// DELETE
export const deleteUser = asynchandler(async(req, res) => {
    const user = await Users.findById(req.params.id);
    
    if (!user) {
        res.status(404);
        throw new Error('User not found');
    }

    await user.deleteOne();
    res.status(200).json({ message: 'User removed' });
});