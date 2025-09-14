const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({

  username: {
     type: String,
      required: true, 
      unique: true 
    },
  passwordHash: {
     type: String,
      required: true 
    },
  role: {
     type: String, 
     enum: ['admin','agent','user'], 
     default: 'user' }
}, 
{ 
  timestamps: true
});
module.exports = mongoose.model('userModels', userSchema);
