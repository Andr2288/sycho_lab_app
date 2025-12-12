const express = require("express");
const router = express.Router();
const statsController = require("../controllers/statsController");

// Статистика активності клієнтів
router.get("/clients_activity", statsController.getClientsActivity);

// Форма статистики навантаження
router.get("/load", statsController.showLoadStatsForm);

// Отримати статистику навантаження
router.post("/load", statsController.getLoadStats);

module.exports = router;