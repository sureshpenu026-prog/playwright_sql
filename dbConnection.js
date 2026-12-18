const mysql = require('mysql2/promise');

async function getConnection() {
    try {
        const connection = await mysql.createConnection({
            //host: 'localhost',
            host: 'host.docker.internal',
            user: 'root',
            password: 'Playwright@1226d',
            database: 'practicedb'
        });

        console.log('Database connection successful');
        return connection;

    } catch (error) {
        console.error('Database connection failed');
        console.error('Error message:', error.message);
        throw error;
    }
}

module.exports = { getConnection };
