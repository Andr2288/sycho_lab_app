const express = require("express");
const ejs = require("ejs");
const bodyParser = require("body-parser");

const app = express();

// Налаштування шаблонізатора
app.set("view engine", "ejs");

// Middleware
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));

// Підключення маршрутів
const clientRoutes = require("./routes/clientRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const testRoutes = require("./routes/testRoutes");
const statsRoutes = require("./routes/statsRoutes");

// Використання маршрутів
app.use("/client", clientRoutes);
app.use("/appointments", appointmentRoutes);
app.use("/tests", testRoutes);
app.use("/stat", statsRoutes);

// Головна сторінка
app.get("/", (req, res) => {
    res.redirect("/client");
});

// Запуск сервера
app.listen(3000, () => {
    console.log("🚀 Сервер запущено на http://localhost:3000");
});