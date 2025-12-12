const StatsModel = require("../models/StatsModel");

// Стандартна функція обробки помилок
const handleError = (res, error, message = "Помилка сервера") => {
    console.error("Помилка статистики:", error);
    res.status(500).send(message);
};

// Статистика активності клієнтів
exports.getClientsActivity = async (req, res) => {
    try {
        const results = await StatsModel.getClientsActivity();
        res.render("stat_clients_activity", { results });
    } catch (err) {
        handleError(res, err);
    }
};

// Відобразити форму статистики навантаження
exports.showLoadStatsForm = (req, res) => {
    res.render("stat_load");
};

// Отримати статистику навантаження за період
exports.getLoadStats = async (req, res) => {
    try {
        const { startDate, endDate } = req.body;

        const stats = await StatsModel.getLoadStatistics(startDate, endDate);

        res.render("stat_load_result", {
            ...stats,
            startDate,
            endDate,
        });
    } catch (err) {
        handleError(res, err);
    }
};