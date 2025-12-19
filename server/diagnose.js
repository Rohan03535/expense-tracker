const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

async function checkDB() {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/expense-tracker';
        console.log('Connecting to:', uri);
        const conn = await mongoose.connect(uri);

        console.log('--- Detailed Database Diagnostic ---');
        console.log('Database Name:', conn.connection.name);

        const collections = await conn.connection.db.listCollections().toArray();
        console.log('Collections:', collections.map(c => c.name));

        for (const col of collections) {
            const docs = await conn.connection.db.collection(col.name).find({}).toArray();
            console.log(`\nCollection: ${col.name} (${docs.length} documents)`);
            docs.forEach((doc, i) => {
                // Sanitize sensitive info for the log
                const displayDoc = { ...doc };
                if (displayDoc.password) displayDoc.password = '[HIDDEN]';
                console.log(`  [${i}]`, JSON.stringify(displayDoc));
            });
        }

        process.exit(0);
    } catch (err) {
        console.error('Error:', err.message);
        process.exit(1);
    }
}

checkDB();
