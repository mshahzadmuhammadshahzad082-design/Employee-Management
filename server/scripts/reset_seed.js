const sequelize = require('./config/database');
const { User } = require('./models');

const resetAndSeed = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        // Force sync clears all data
        await sequelize.sync({ force: true });
        console.log('Database tables dropped and recreated.');

        // Create Users passing RAW passwords so the Model Hook handles hashing safely
        // 1. Shahzad (Admin)
        await User.create({
            username: 'Shahzad',
            email: 'shahzad@gmail.com',
            password: 'password123', // Raw password, Hook will hash it
            role: 'Admin'
        });
        console.log('Created: shahzad@gmail.com / password123');

        // 2. Standard Admin backup
        await User.create({
            username: 'Admin',
            email: 'admin@gmail.com',
            password: 'password123',
            role: 'Admin'
        });
        console.log('Created: admin@gmail.com / password123');

    } catch (error) {
        console.error('Error seeding:', error);
    } finally {
        await sequelize.close();
    }
};

resetAndSeed();
