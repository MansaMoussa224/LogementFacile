const express = require('express');
const router = express.Router();
const User = require('../models/user');

const userController = require('../controller/userController');
// GET all users
router.get('/', userController.getUsers);
// POST create user
router.post('/', userController.createUser);

// POST login user
router.post('/login', userController.loginUser);
// PUT update user
router.put('/:id', userController.updateUser);
// DELETE user
router.delete('/:id', userController.deleteUser);
module.exports = router;
