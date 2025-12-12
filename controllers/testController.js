const TestModel = require("../models/TestModel");

// Стандартна функція обробки помилок
const handleError = (res, error, redirectPath = "/tests") => {
    console.error("Помилка:", error);
    res.status(500).json({
        success: false,
        redirect: redirectPath,
        message: "Internal Server Error"
    });
};

// Отримати всі тести
exports.getAllTests = async (req, res) => {
    try {
        const tests = await TestModel.findAll();
        res.render("tests", { tests });
    } catch (err) {
        console.error("Помилка при отриманні тестів:", err);
        res.status(500).send("Помилка сервера");
    }
};

// Відобразити форму додавання тесту
exports.showAddTestForm = async (req, res) => {
    try {
        const clients = await TestModel.getAllClients();
        res.render("add_test", { clients });
    } catch (err) {
        console.error("Помилка при отриманні клієнтів:", err);
        res.status(500).send("Помилка сервера");
    }
};

// Додати новий тест
exports.addTest = async (req, res) => {
    try {
        await TestModel.create(req.body);
        res.status(201).redirect("/tests");
    } catch (err) {
        console.error("Помилка при додаванні тесту:", err);
        res.status(500).send("Помилка сервера");
    }
};

// Відобразити форму редагування тесту
exports.showUpdateForm = async (req, res) => {
    try {
        const [test] = await TestModel.findById(req.params.id);
        if (!test) {
            return res.status(404).send("Тест не знайдений");
        }

        const clients = await TestModel.getAllClients();
        res.render("update_test", { test, clients });
    } catch (err) {
        console.error(err);
        res.status(500).send("Помилка сервера");
    }
};

// Оновити тест
exports.updateTest = async (req, res) => {
    try {
        await TestModel.update(req.params.id, req.body);
        res.status(200).json({
            success: true,
            redirect: "/tests",
        });
    } catch (err) {
        handleError(res, err, `/tests/update/${req.params.id}`);
    }
};

// Видалити тест
exports.deleteTest = async (req, res) => {
    try {
        await TestModel.delete(req.params.id);
        res.status(200).json({
            success: true,
            redirect: "/tests",
        });
    } catch (err) {
        handleError(res, err, "/tests");
    }
};