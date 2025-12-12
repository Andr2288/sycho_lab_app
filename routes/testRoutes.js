const express = require("express");
const router = express.Router();
const testController = require("../controllers/testController");

// Отримати всі тести
router.get("/", testController.getAllTests);

// Форма додавання тесту
router.get("/add", testController.showAddTestForm);

// Додати тест
router.post("/add", testController.addTest);

// Форма редагування тесту
router.get("/update/:id", testController.showUpdateForm);

// Оновити тест
router.put("/update/:id", testController.updateTest);

// Видалити тест
router.delete("/delete/:id", testController.deleteTest);

module.exports = router;