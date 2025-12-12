const AppointmentModel = require("../models/AppointmentModel");

// Стандартна функція обробки помилок
const handleError = (res, error, redirectPath = "/appointments") => {
    console.error("Помилка:", error);
    res.status(500).json({
        success: false,
        redirect: redirectPath,
        message: "Internal Server Error"
    });
};

// Отримати всі записи
exports.getAllAppointments = async (req, res) => {
    try {
        const appointments = await AppointmentModel.findAll();
        res.render("appointments", { appointments });
    } catch (err) {
        console.error("Помилка при отриманні записів:", err);
        res.status(500).send("Помилка сервера");
    }
};

// Відобразити форму додавання запису
exports.showAddAppointmentForm = async (req, res) => {
    try {
        const clients = await AppointmentModel.getAllClients();
        res.render("add_appointment", { clients });
    } catch (err) {
        console.error("Помилка при отриманні клієнтів:", err);
        res.status(500).send("Помилка сервера");
    }
};

// Додати новий запис
exports.addAppointment = async (req, res) => {
    try {
        await AppointmentModel.create(req.body);
        res.status(201).redirect("/appointments");
    } catch (err) {
        console.error("Помилка при додаванні консультації:", err);
        res.status(500).send("Помилка сервера");
    }
};

// Відобразити форму редагування запису
exports.showUpdateForm = async (req, res) => {
    try {
        const [appointment] = await AppointmentModel.findById(req.params.id);
        if (!appointment) {
            return res.status(404).send("Запис не знайдено");
        }

        const clients = await AppointmentModel.getAllClients();
        res.render("update_appointment", { appointment, clients });
    } catch (err) {
        console.error(err);
        res.status(500).send("Помилка сервера");
    }
};

// Оновити запис
exports.updateAppointment = async (req, res) => {
    try {
        await AppointmentModel.update(req.params.id, req.body);
        res.status(200).json({
            success: true,
            redirect: "/appointments",
        });
    } catch (err) {
        handleError(res, err, `/appointments/update/${req.params.id}`);
    }
};

// Видалити запис
exports.deleteAppointment = async (req, res) => {
    try {
        await AppointmentModel.delete(req.params.id);
        res.status(200).json({
            success: true,
            redirect: "/appointments",
        });
    } catch (err) {
        handleError(res, err, "/appointments");
    }
};