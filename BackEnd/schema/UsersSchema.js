const {Schema} = require("mongoose");

const UsersSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    default: 'user', 
  },
});



module.exports = UsersSchema;

