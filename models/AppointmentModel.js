const { runDBCommand } = require("../db/connection");

class AppointmentModel {
    // Отримати всі записи з іменами клієнтів
    static async findAll() {
        const query = `SELECT a.appointment_id, DATE_FORMAT(a.appointment_date, '%d.%m.%Y') AS formatted_date,
                       a.appointment_time, a.topic, a.notes, c.client_name
                       FROM Appointment a
                       JOIN Client c ON a.client_id = c.client_id
                       ORDER BY a.appointment_date DESC`;
        return await runDBCommand(query);
    }

    // Створити новий запис
    static async create(appointmentData) {
        const query = `INSERT INTO Appointment (client_id, appointment_date, appointment_time, topic, notes)
                      VALUES (?, ?, ?, ?, ?)`;
        const params = [
            appointmentData.client_id,
            appointmentData.appointment_date,
            appointmentData.appointment_time,
            appointmentData.topic,
            appointmentData.notes
        ];
        return await runDBCommand(query, params);
    }

    // Знайти запис за ID
    static async findById(id) {
        const query = "SELECT * FROM Appointment WHERE appointment_id = ?";
        return await runDBCommand(query, [id]);
    }

    // Оновити запис
    static async update(id, appointmentData) {
        const query = `UPDATE Appointment 
                      SET client_id = ?, appointment_date = ?, appointment_time = ?, topic = ?, notes = ?
                      WHERE appointment_id = ?`;
        const params = [
            appointmentData.client_id,
            appointmentData.appointment_date,
            appointmentData.appointment_time,
            appointmentData.topic,
            appointmentData.notes,
            id
        ];
        return await runDBCommand(query, params);
    }

    // Видалити запис
    static async delete(id) {
        const query = "DELETE FROM appointment WHERE appointment_id = ?";
        return await runDBCommand(query, [id]);
    }

    // Отримати список клієнтів для форми
    static async getAllClients() {
        const query = "SELECT client_id, client_name FROM Client ORDER BY client_name";
        return await runDBCommand(query);
    }
}

module.exports = AppointmentModel;
