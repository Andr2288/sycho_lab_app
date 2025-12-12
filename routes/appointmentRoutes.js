const express = require("express");
const router = express.Router();
const appointmentController = require("../controllers/appointmentController");

// Отримати всі записи
router.get("/", appointmentController.getAllAppointments);

// Форма додавання запису
router.get("/add", appointmentController.showAddAppointmentForm);

// Додати запис
router.post("/add", appointmentController.addAppointment);

// Форма редагування запису
router.get("/update/:id", appointmentController.showUpdateForm);

// Оновити запис
router.put("/update/:id", appointmentController.updateAppointment);

// Видалити запис
router.delete("/delete/:id", appointmentController.deleteAppointment);

module.exports = router;