const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Intermediate' },
  category: { type: String }, // e.g., 'Frontend', 'Backend', 'Tools'
  icon: { type: String },
  yearsOfExperience: { type: Number },
});

module.exports = mongoose.model('Skill', skillSchema);
