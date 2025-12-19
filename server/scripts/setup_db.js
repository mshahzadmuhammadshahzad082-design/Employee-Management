const { Client } = require('pg');
require('dotenv').config();

const dbName = 'employee_management_system';

// Connect to default 'postgres' database to check/create target db
const client = new Client({
    connectionString: process.env.DATABASE_URL.replace(dbName, 'postgres')
});

async function setup() {
    try {
        await client.connect();

        // Check if database exists
        const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = '${dbName}'`);

        if (res.rowCount === 0) {
            console.log(`Database '${dbName}' not found. Creating...`);
            await client.query(`CREATE DATABASE "${dbName}"`);
            console.log(`Database '${dbName}' created successfully.`);
        } else {
            console.log(`Database '${dbName}' already exists.`);
        }
    } catch (err) {
        console.error('Error checking/creating database:', err);
    } finally {
        await client.end();
    }
}

setup();
