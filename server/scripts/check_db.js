const sequelize = require('./config/database');
const { User, Employee, Department } = require('./models');

const checkDatabase = async () => {
    try {
        console.log('Testing connection...');
        await sequelize.authenticate();
        console.log('✅ Database connected successfully.');

        console.log('Fetching Users...');
        const users = await User.findAll({ attributes: ['id', 'username', 'email', 'role'] });
        console.log(`Found ${users.length} users:`);
        users.forEach(u => console.log(` - [${u.role}] ${u.username} (${u.email})`));

        console.log('Fetching Employees...');
        const employees = await Employee.findAll();
        console.log(`Found ${employees.length} employees.`);

        console.log('Fetching Departments...');
        const departments = await Department.findAll();
        console.log(`Found ${departments.length} departments:`);
        departments.forEach(d => console.log(` - ${d.name} (${d.description || 'No description'})`));

    } catch (error) {
        console.error('❌ Database Error:', error);
    } finally {
        await sequelize.close();
    }
};

checkDatabase();
