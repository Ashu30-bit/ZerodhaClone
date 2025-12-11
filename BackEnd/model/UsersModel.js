const {model} = require('mongoose');

const UsersSchema = require('../schema/UsersSchema'); // Correct path to your schema

const UsersModel = new model('User', UsersSchema); // Register the model with its schema

module.exports = UsersModel;


