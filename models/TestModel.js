const { runDBCommand } = require("../db/connection");

class TestModel {
    // Отримати всі тести з іменами клієнтів
    static async findAll() {
        const query = `SELECT t.test_id, t.test_name, DATE_FORMAT(t.test_date, '%d.%m.%Y') AS formatted_test_date,
                       t.score, t.conclusion, c.client_name
                       FROM Test t
                       JOIN Client c ON t.client_id = c.client_id
                       ORDER BY t.test_date DESC`;
        return await runDBCommand(query);
    }

    // Створити новий тест
    static async create(testData) {
        const query = `INSERT INTO Test (client_id, test_name, test_date, score, conclusion)
                      VALUES (?, ?, ?, ?, ?)`;
        const params = [
            testData.client_id,
            testData.test_name,
            testData.test_date,
            testData.score,
            testData.conclusion
        ];
        return await runDBCommand(query, params);
    }

    // Знайти тест за ID
    static async findById(id) {
        const query = "SELECT * FROM Test WHERE test_id = ?";
        return await runDBCommand(query, [id]);
    }

    // Оновити тест
    static async update(id, testData) {
        const query = `UPDATE Test 
                      SET client_id = ?, test_name = ?, test_date = ?, score = ?, conclusion = ?
                      WHERE test_id = ?`;
        const params = [
            testData.client_id,
            testData.test_name,
            testData.test_date,
            testData.score,
            testData.conclusion,
            id
        ];
        return await runDBCommand(query, params);
    }

    // Видалити тест
    static async delete(id) {
        const query = "DELETE FROM test WHERE test_id = ?";
        return await runDBCommand(query, [id]);
    }

    // Отримати список клієнтів для форми
    static async getAllClients() {
        const query = "SELECT client_id, client_name FROM Client ORDER BY client_name";
        return await runDBCommand(query);
    }
}

module.exports = TestModel;
