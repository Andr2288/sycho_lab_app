const express = require("express");
const router = express.Router();
const clientController = require("../controllers/clientController");

// Отримати всіх клієнтів
router.get("/", clientController.getAllClients);

// Форма додавання клієнта
router.get("/add", clientController.showAddClientForm);

// Додати клієнта
router.post("/add", clientController.addClient);

// Форма редагування клієнта
router.get("/update/:id", clientController.showUpdateForm);

// Оновити клієнта
router.put("/update/:id", clientController.updateClient);

// Видалити клієнта
router.delete("/delete/:id", clientController.deleteClient);

// Інформація про клієнта
router.get("/info/:id", clientController.getClientInfo);

module.exports = router;