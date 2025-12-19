const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const sequelize = require('./config/database');
const { User, Employee } = require('./models');

const fixLinks = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected to database.');

        const users = await User.findAll();
        const employees = await Employee.findAll();

        console.log(`Checking ${users.length} users and ${employees.length} employees...`);

        let linkedCount = 0;
        let createdCount = 0;

        for (const user of users) {
            // Find employee with matching email
            let employee = employees.find(e => e.email.toLowerCase() === user.email.toLowerCase());

            if (!employee && (user.role === 'Employee' || user.role === 'Manager')) {
                console.log(`🔨 Creating missing employee record for: ${user.email} (${user.role})`);
                employee = await Employee.create({
                    first_name: user.username,
                    last_name: '(Member)',
                    email: user.email,
                    designation: user.role === 'Manager' ? 'Manager' : 'Staff',
                    join_date: new Date().toISOString().split('T')[0],
                    user_id: user.id
                });
                createdCount++;
            }

            if (employee) {
                let updated = false;
                if (user.employee_id !== employee.id) {
                    user.employee_id = employee.id;
                    await user.save();
                    updated = true;
                }
                if (employee.user_id !== user.id) {
                    employee.user_id = user.id;
                    await employee.save();
                    updated = true;
                }
                if (updated) {
                    console.log(`🔗 Linked user ${user.email} to employee ID ${employee.id}`);
                    linkedCount++;
                }
            } else {
                console.log(`⚠️ No employee linked/created for Admin user: ${user.email}`);
            }
        }

        console.log(`Done. Linked ${linkedCount} accounts, created ${createdCount} records.`);
    } catch (error) {
        console.error('❌ Error fixing links:', error);
    } finally {
        await sequelize.close();
    }
};

fixLinks();
