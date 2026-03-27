const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  bio: { type: String, required: true },
  email: { type: String, required: true },
  avatar: { type: String },
  location: { type: String },
  phone: { type: String },
  website: { type: String },
  socialLinks: {
    github: { type: String },
    linkedin: { type: String },
    twitter: { type: String },
  },
});

module.exports = mongoose.model('Profile', profileSchema);
