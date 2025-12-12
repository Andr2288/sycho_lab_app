const ClientModel = require("../models/ClientModel");

// Стандартна функція обробки помилок
const handleError = (res, error, redirectPath = "/client") => {
    console.error("Помилка:", error);
    res.status(500).json({
        success: false,
        redirect: redirectPath,
        message: "Internal Server Error"
    });
};

// Отримати всіх клієнтів
exports.getAllClients = async (req, res) => {
    try {
        const clients = await ClientModel.findAll();
        res.render("client", { clients });
    } catch (err) {
        console.error("Помилка виконання запиту:", err);
        res.status(500).send("Помилка сервера");
    }
};

// Відобразити форму додавання клієнта
exports.showAddClientForm = (req, res) => {
    res.render("add_client");
};

// Додати нового клієнта
exports.addClient = async (req, res) => {
    try {
        await ClientModel.create(req.body);
        res.status(201).redirect("/client");
    } catch (err) {
        console.error(err);
        res.status(500).redirect("/client");
    }
};

// Відобразити форму редагування клієнта
exports.showUpdateForm = async (req, res) => {
    try {
        const [client] = await ClientModel.findById(req.params.id);
        if (!client) {
            return res.status(404).send("Клієнт не знайдений");
        }
        res.render("update", { client });
    } catch (err) {
        console.error(err);
        res.status(500).redirect("/client");
    }
};

// Оновити клієнта
exports.updateClient = async (req, res) => {
    try {
        await ClientModel.update(req.params.id, req.body);
        res.status(200).json({
            success: true,
            redirect: "/client",
        });
    } catch (err) {
        handleError(res, err, `/client/update/${req.params.id}`);
    }
};

// Видалити клієнта
exports.deleteClient = async (req, res) => {
    try {
        await ClientModel.delete(req.params.id);
        res.status(200).json({
            success: true,
            redirect: "/client",
        });
    } catch (err) {
        handleError(res, err, "/client");
    }
};

// Отримати інформацію про клієнта з його записами та тестами
exports.getClientInfo = async (req, res) => {
    try {
        const { client, appointments, tests } = await ClientModel.getClientInfo(req.params.id);

        if (!client) {
            return res.status(404).send("Клієнт не знайдений");
        }

        res.render("info", { client, appointments, tests });
    } catch (err) {
        console.error("Помилка при отриманні даних клієнта:", err);
        res.status(500).send("Помилка сервера");
    }
};