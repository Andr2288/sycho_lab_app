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

// Додаткові маршрути для зворотної сумісності
app.get("/add_client", (req, res) => res.redirect("/client/add"));
app.get("/add_appointment", (req, res) => res.redirect("/appointments/add"));
app.get("/add_test", (req, res) => res.redirect("/tests/add"));
app.get("/info/:id", (req, res) => res.redirect(`/client/info/${req.params.id}`));
app.get("/update/:id", (req, res) => res.redirect(`/client/update/${req.params.id}`));
app.delete("/delete/:id", (req, res) => res.redirect(`/client/delete/${req.params.id}`));
app.get("/appointment/update/:id", (req, res) => res.redirect(`/appointments/update/${req.params.id}`));
app.delete("/appointment/delete/:id", (req, res) => res.redirect(`/appointments/delete/${req.params.id}`));
app.get("/test/update/:id", (req, res) => res.redirect(`/tests/update/${req.params.id}`));
app.delete("/test/delete/:id", (req, res) => res.redirect(`/tests/delete/${req.params.id}`));
app.get("/stat_clients_activity", (req, res) => res.redirect("/stat/clients_activity"));
app.get("/stat_load", (req, res) => res.redirect("/stat/load"));
app.post("/stat_load", (req, res) => res.redirect(307, "/stat/load"));

// Головна сторінка
app.get("/", (req, res) => {
    res.redirect("/client");
});

// Запуск сервера
app.listen(3000, () => {
    console.log("🚀 Сервер запущено на http://localhost:3000");
});