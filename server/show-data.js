const mongoose = require('mongoose');
require('dotenv').config();

async function showMeData() {
    await mongoose.connect(process.env.MONGO_URI);
    const User = mongoose.model('User', new mongoose.Schema({ name: String, email: String }));
    const users = await User.find({});

    console.log('\n--- CURRENT USERS IN DATABASE ---');
    if (users.length === 0) {
        console.log('No users found.');
    } else {
        console.table(users.map(u => ({ id: u._id.toString(), name: u.name, email: u.email })));
    }

    process.exit(0);
}

showMeData();
