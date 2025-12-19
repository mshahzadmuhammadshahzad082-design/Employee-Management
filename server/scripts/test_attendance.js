const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const sequelize = require('./config/database');
const { User, Employee, Attendance } = require('./models');

const testCheckIn = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected.');

        const email = 'employe@gmail.com';
        const user = await User.findOne({ where: { email } });
        const emp = await Employee.findOne({ where: { email } });

        if (!user || !emp) {
            console.log('❌ User or Employee not found for test.');
            return;
        }

        console.log(`Testing Check-In for ${email} (Emp ID: ${emp.id})`);

        const body = { notes: "Test Check-in" };
        const employee_id = emp.id;
        const today = new Date().toISOString().split('T')[0];

        // LOGIC FROM CONTROLLER
        const checkInTime = new Date();
        let status = 'Present';
        const hour = checkInTime.getHours();
        const minutes = checkInTime.getMinutes();
        if (hour > 9 || (hour === 9 && minutes > 30)) {
            status = 'Late';
        }

        console.log(`Payload: date=${today}, status=${status}`);

        const att = await Attendance.create({
            employee_id,
            date: today,
            check_in_time: checkInTime,
            status,
            notes: body.notes
        });

        console.log('✅ Success:', att.toJSON());

    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        await sequelize.close();
    }
};

testCheckIn();
