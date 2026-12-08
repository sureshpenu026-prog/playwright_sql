/*const { getConnection } = require('../dbConnection');
import { test, expect } from '@playwright/test';

test('Validate employee in MySQL', async () => {
    const connection = await getConnection();
    try {
      console.log('Before SQL execution');
        const [rows] = await connection.query(
            //'SELECT * FROM employee WHERE emp_id = ?',
            //[2]
            'select * from employee'
        );
        console.log("SQL query executed sucessfully");
        console.log(rows);

        expect(rows.length).toBe(3);
        expect(rows[0].emp_name).toBe('John');
        expect(rows[0].department).toBe('QA');
        expect(rows[1].emp_id).toBe(2);
        expect(rows[1].emp_name).toBe('David');
    } finally {
        await connection.end();
    }
});*/