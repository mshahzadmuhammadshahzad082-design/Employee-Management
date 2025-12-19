const sequelize = require('./config/database');
const { User } = require('./models');

const addUser = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        const email = 'laibakorangi@gmail.com';
        const password = 'password123';

        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            console.log('User already exists. Updating password...');
            existingUser.password = password;
            await existingUser.save();
            console.log(`Password for ${email} updated to: ${password}`);
        } else {
            console.log('Creating new user...');
            await User.create({
                username: 'Laiba',
                email: email,
                password: password,
                role: 'Admin' // Assuming Admin for now
            });
            console.log(`User created: ${email} / ${password}`);
        }

    } catch (error) {
        console.error('Error adding user:', error);
    } finally {
        await sequelize.close();
    }
};

addUser();
