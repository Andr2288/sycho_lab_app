const { runDBCommand } = require("../db/connection");

class StatsModel {
    // Статистика активності клієнтів
    static async getClientsActivity() {
        const query = `SELECT c.client_id, c.client_name,
                       COUNT(a.appointment_id) AS total_appointments,
                       MIN(a.appointment_date) AS first_visit,
                       MAX(a.appointment_date) AS last_visit
                       FROM Client c
                       LEFT JOIN Appointment a ON c.client_id = a.client_id
                       GROUP BY c.client_id, c.client_name
                       ORDER BY total_appointments DESC`;
        return await runDBCommand(query);
    }

    // Навантаження по годинах за період
    static async getHourlyLoad(startDate, endDate) {
        const query = `SELECT HOUR(appointment_time) AS hour, COUNT(*) AS count
                      FROM Appointment
                      WHERE appointment_date BETWEEN ? AND ?
                      GROUP BY HOUR(appointment_time)
                      ORDER BY hour`;
        return await runDBCommand(query, [startDate, endDate]);
    }

    // Навантаження по днях тижня за період
    static async getWeeklyLoad(startDate, endDate) {
        const query = `SELECT *
                      FROM (
                        SELECT DAYNAME(appointment_date) AS weekday, COUNT(*) AS count
                        FROM Appointment
                        WHERE appointment_date BETWEEN ? AND ?
                        GROUP BY DAYNAME(appointment_date)
                      ) AS t
                      ORDER BY FIELD(t.weekday, 'Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday')`;
        return await runDBCommand(query, [startDate, endDate]);
    }

    // ТОП-3 найзавантаженіші години
    static async getTopHours(startDate, endDate) {
        const query = `SELECT HOUR(appointment_time) AS hour, COUNT(*) AS cnt
                      FROM Appointment
                      WHERE appointment_date BETWEEN ? AND ?
                      GROUP BY HOUR(appointment_time)
                      ORDER BY cnt DESC
                      LIMIT 3`;
        return await runDBCommand(query, [startDate, endDate]);
    }

    // Найбільш завантажений день
    static async getTopDay(startDate, endDate) {
        const query = `SELECT DAYNAME(appointment_date) AS weekday, COUNT(*) AS cnt
                      FROM Appointment
                      WHERE appointment_date BETWEEN ? AND ?
                      GROUP BY DAYNAME(appointment_date)
                      ORDER BY cnt DESC
                      LIMIT 1`;
        return await runDBCommand(query, [startDate, endDate]);
    }

    // Найменш завантажений день
    static async getBottomDay(startDate, endDate) {
        const query = `SELECT DAYNAME(appointment_date) AS weekday, COUNT(*) AS cnt
                      FROM Appointment
                      WHERE appointment_date BETWEEN ? AND ?
                      GROUP BY DAYNAME(appointment_date)
                      ORDER BY cnt ASC
                      LIMIT 1`;
        return await runDBCommand(query, [startDate, endDate]);
    }

    // Комплексна статистика навантаження
    static async getLoadStatistics(startDate, endDate) {
        const [hours, weekdays, topHours, topDayResult, bottomDayResult] = await Promise.all([
            this.getHourlyLoad(startDate, endDate),
            this.getWeeklyLoad(startDate, endDate),
            this.getTopHours(startDate, endDate),
            this.getTopDay(startDate, endDate),
            this.getBottomDay(startDate, endDate)
        ]);

        return {
            hours,
            weekdays,
            topHours,
            topDay: topDayResult.length > 0 ? topDayResult[0] : { weekday: "Немає даних", cnt: 0 },
            bottomDay: bottomDayResult.length > 0 ? bottomDayResult[0] : { weekday: "Немає даних", cnt: 0 }
        };
    }
}

module.exports = StatsModel;
