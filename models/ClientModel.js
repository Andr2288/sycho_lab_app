const { runDBCommand } = require("../db/connection");

class ClientModel {
    // Отримати всіх клієнтів
    static async findAll() {
        const query = "SELECT * FROM client";
        return await runDBCommand(query);
    }

    // Створити нового клієнта
    static async create(clientData) {
        const query = `INSERT INTO client (client_name, age, client_addr, client_tel, email) 
                      VALUES (?, ?, ?, ?, ?)`;
        const params = [
            clientData.client_name,
            clientData.age,
            clientData.client_addr,
            clientData.client_tel,
            clientData.email
        ];
        return await runDBCommand(query, params);
    }

    // Знайти клієнта за ID
    static async findById(id) {
        const query = "SELECT * FROM client WHERE client_id = ?";
        return await runDBCommand(query, [id]);
    }

    // Оновити клієнта
    static async update(id, clientData) {
        const query = `UPDATE client 
                      SET client_name=?, age=?, client_addr=?, client_tel=?, email=? 
                      WHERE client_id=?`;
        const params = [
            clientData.client_name,
            clientData.age,
            clientData.client_addr,
            clientData.client_tel,
            clientData.email,
            id
        ];
        return await runDBCommand(query, params);
    }

    // Видалити клієнта
    static async delete(id) {
        const query = "DELETE FROM client WHERE client_id = ?";
        return await runDBCommand(query, [id]);
    }

    // Отримати інформацію про клієнта з записами та тестами
    static async getClientInfo(clientId) {
        const clientQuery = `SELECT client_id, client_name, age, client_addr, client_tel, email
                           FROM Client WHERE client_id = ?`;
        const [client] = await runDBCommand(clientQuery, [clientId]);

        const appointmentsQuery = `SELECT appointment_id, DATE_FORMAT(appointment_date, '%d.%m.%Y') AS formatted_date,
                                  appointment_time, topic, notes
                                  FROM Appointment WHERE client_id = ?
                                  ORDER BY appointment_date DESC`;
        const appointments = await runDBCommand(appointmentsQuery, [clientId]);

        const testsQuery = `SELECT test_id, test_name, DATE_FORMAT(test_date, '%d.%m.%Y') AS formatted_date,
                           score, conclusion
                           FROM Test WHERE client_id = ?
                           ORDER BY test_date DESC`;
        const tests = await runDBCommand(testsQuery, [clientId]);

        return { client, appointments, tests };
    }
}

module.exports = ClientModel;
