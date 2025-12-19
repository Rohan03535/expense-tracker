const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Expense = require('./models/Expense');

async function migrate() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB for migration...');

        const expenses = await Expense.find({ userName: { $exists: false } });
        console.log(`Found ${expenses.length} expenses needing update.`);

        for (const exp of expenses) {
            const user = await User.findById(exp.user);
            if (user) {
                exp.userName = user.name;
                await exp.save();
                console.log(`Updated expense ${exp._id} with user ${user.name}`);
            }
        }

        console.log('Migration complete!');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

migrate();
