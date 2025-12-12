const mysql = require("mysql2");

// Підключення до бази даних
const connection = mysql.createConnection({
    host: "localhost",
    user: "admin",
    password: "1234567890",
    database: "psychology_clinic",
});

connection.connect(function (err) {
    if (err) {
        console.error("❌ Помилка підключення: " + err.stack);
        return;
    }
    console.log("✅ Підключення до бази даних успішне!");
});

// Оновлена обгортка для роботи з БД з підтримкою параметрів
function runDBCommand(sqlQuery, params = []) {
    return new Promise((resolve, reject) => {
        connection.query(sqlQuery, params, (error, results) => {
            if (error) {
                reject(error);
            } else {
                resolve(results);
            }
        });
    });
}

module.exports = { runDBCommand };