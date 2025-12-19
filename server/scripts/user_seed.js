const sequelize = require('./config/database');
const { User } = require('./models');
const bcrypt = require('bcrypt');

const seedDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        // Sync database (ensure tables exist)
        await sequelize.sync();

        const adminEmail = 'shahzad@gmail.com';
        const adminPassword = 'password123';

        // Check if user exists
        const existingUser = await User.findOne({ where: { email: adminEmail } });

        if (existingUser) {
            console.log('User already exists. Updating password...');
            // Update password to ensure it matches what we tell the user
            // Model hook will handle hashing
            existingUser.password = adminPassword;
            await existingUser.save();
            console.log(`Password for ${adminEmail} updated to: ${adminPassword}`);
        } else {
            console.log('Creating new admin user...');
            await User.create({
                username: 'Shahzad',
                email: adminEmail,
                password: adminPassword,
                role: 'Admin'
            });
            console.log(`User created: ${adminEmail} / ${adminPassword}`);
        }

    } catch (error) {
        console.error('Error seeding database:', error);
    } finally {
        await sequelize.close();
    }
};

seedDatabase();
