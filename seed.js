const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Profile = require('./server/models/Profile');
const Project = require('./server/models/Project');
const Skill = require('./server/models/Skill');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await Profile.deleteMany();
    await Project.deleteMany();
    await Skill.deleteMany();

    // Create Profile
    const profile = new Profile({
      name: 'Hariharan',
      bio: 'Full Stack Developer with expertise in Node.js, Express, and MongoDB. Passionate about building scalable web applications and solving complex problems.',
      email: 'hari@example.com',
      avatar: 'https://via.placeholder.com/150',
      location: 'Chennai, India',
      phone: '+91 9876543210',
      website: 'https://hariharan.dev',
      socialLinks: {
        github: 'https://github.com/hariharan',
        linkedin: 'https://linkedin.com/in/hariharan',
        twitter: 'https://twitter.com/hariharan'
      }
    });
    await profile.save();

    // Create Skills
    const skills = [
      { name: 'JavaScript', level: 'Advanced', category: 'Frontend', icon: 'fab fa-js', yearsOfExperience: 5 },
      { name: 'Node.js', level: 'Advanced', category: 'Backend', icon: 'fab fa-node-js', yearsOfExperience: 4 },
      { name: 'MongoDB', level: 'Intermediate', category: 'Database', icon: 'fas fa-database', yearsOfExperience: 3 },
      { name: 'React', level: 'Advanced', category: 'Frontend', icon: 'fab fa-react', yearsOfExperience: 3 },
      { name: 'CSS3', level: 'Advanced', category: 'Frontend', icon: 'fab fa-css3-alt', yearsOfExperience: 5 }
    ];
    await Skill.insertMany(skills);

    // Create Projects
    const projects = [
      {
        title: 'E-commerce Platform',
        description: 'A full-featured e-commerce platform with payment integration.',
        techStack: ['Node.js', 'Express', 'MongoDB', 'React'],
        githubLink: 'https://github.com',
        liveDemo: 'https://example.com',
        startDate: new Date('2023-01-01'),
        endDate: new Date('2023-06-01'),
        featured: true
      },
      {
        title: 'Task Management App',
        description: 'A collaborative task management tool for teams.',
        techStack: ['Node.js', 'Express', 'MongoDB'],
        githubLink: 'https://github.com',
        liveDemo: 'https://example.com',
        startDate: new Date('2023-07-01'),
        featured: false
      }
    ];
    await Project.insertMany(projects);

    console.log('Database seeded successfully!');
    process.exit();
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedData();
