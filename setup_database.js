#!/usr/bin/env node

/**
 * Скрипт для ініціалізації бази даних психологічної клініки
 * Database initialization script for psychological clinic management system
 */

const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');

// Конфігурація підключення до бази даних
const dbConfig = {
  host: 'localhost',
  user: 'admin',
  password: process.env.DB_PASSWORD || '1234567890', // Замініть на свій пароль
  multipleStatements: true // Дозволяємо виконання множинних SQL команд
};

// Конфігурація з базою даних після створення
const dbConfigWithDB = {
  ...dbConfig,
  database: 'psychology_clinic'
};

class DatabaseSetup {
  constructor() {
    this.connection = null;
    this.setupComplete = false;
  }

  async connect(config = dbConfig) {
    try {
      this.connection = mysql.createConnection(config);
      
      return new Promise((resolve, reject) => {
        this.connection.connect((err) => {
          if (err) {
            console.error('❌ Помилка підключення до бази даних:', err.message);
            reject(err);
          } else {
            console.log('✅ Успішне підключення до MySQL сервера');
            resolve();
          }
        });
      });
    } catch (error) {
      console.error('❌ Помилка створення з\'єднання:', error.message);
      throw error;
    }
  }

  async disconnect() {
    if (this.connection) {
      this.connection.end();
      console.log('🔌 З\'єднання з базою даних закрито');
    }
  }

  async executeSQL(sql, description = '') {
    return new Promise((resolve, reject) => {
      if (description) {
        console.log(`📋 ${description}...`);
      }

      this.connection.query(sql, (error, results) => {
        if (error) {
          console.error(`❌ Помилка виконання SQL${description ? ` (${description})` : ''}:`, error.message);
          reject(error);
        } else {
          if (description) {
            console.log(`✅ ${description} виконано успішно`);
          }
          resolve(results);
        }
      });
    });
  }

  async executeSQLFile(filePath, description = '') {
    try {
      if (!fs.existsSync(filePath)) {
        throw new Error(`Файл не знайдено: ${filePath}`);
      }

      const sql = fs.readFileSync(filePath, 'utf8');
      
      if (description) {
        console.log(`📂 Виконання файлу: ${path.basename(filePath)} - ${description}`);
      }

      await this.executeSQL(sql, description);
      
    } catch (error) {
      console.error(`❌ Помилка виконання SQL файлу ${filePath}:`, error.message);
      throw error;
    }
  }

  async createDatabase() {
    try {
      console.log('🚀 Початок створення бази даних...\n');

      // Підключаємося без вказання бази даних
      await this.connect();

      // Виконуємо скрипт створення бази даних
      await this.executeSQLFile(
        path.join(__dirname, 'create_database.sql'),
        'Створення бази даних та таблиць'
      );

      // Закриваємо з'єднання
      await this.disconnect();

      // Підключаємося до створеної бази даних
      await this.connect(dbConfigWithDB);

      console.log('\n✅ База даних psychology_clinic успішно створена!\n');

    } catch (error) {
      console.error('\n❌ Помилка створення бази даних:', error.message);
      throw error;
    }
  }

  async seedDatabase() {
    try {
      console.log('🌱 Заповнення бази даних тестовими даними...\n');

      // Виконуємо скрипт заповнення даними
      await this.executeSQLFile(
        path.join(__dirname, 'seed_data.sql'),
        'Заповнення таблиць тестовими даними'
      );

      console.log('\n✅ База даних успішно заповнена тестовими даними!\n');

    } catch (error) {
      console.error('\n❌ Помилка заповнення бази даних:', error.message);
      throw error;
    }
  }

  async resetDatabase() {
    try {
      console.log('🔄 Скидання бази даних...\n');

      const dropQuery = `
        SET FOREIGN_KEY_CHECKS = 0;
        DROP DATABASE IF EXISTS psychology_clinic;
        SET FOREIGN_KEY_CHECKS = 1;
      `;

      await this.executeSQL(dropQuery, 'Видалення існуючої бази даних');
      
      console.log('✅ База даних скинута успішно\n');

    } catch (error) {
      console.error('❌ Помилка скидання бази даних:', error.message);
      throw error;
    }
  }

  async setup(options = {}) {
    try {
      const { reset = false, seed = true, stats = true } = options;

      if (reset) {
        await this.resetDatabase();
      }

      await this.createDatabase();

      if (seed) {
        await this.seedDatabase();
      }

      if (stats) {
        await this.getStatistics();
      }

      this.setupComplete = true;
      console.log('\n🎉 Ініціалізація бази даних завершена успішно!');

    } catch (error) {
      console.error('\n💥 Критична помилка під час ініціалізації:', error.message);
      process.exit(1);
    } finally {
      await this.disconnect();
    }
  }
}

// Функція для обробки аргументів командного рядка
function parseArguments() {
  const args = process.argv.slice(2);
  const options = {
    reset: args.includes('--reset'),
    seed: !args.includes('--no-seed'),
    stats: !args.includes('--no-stats'),
    help: args.includes('--help') || args.includes('-h')
  };

  return options;
}

// Функція для показу довідки
function showHelp() {
  console.log(`
🏥 Скрипт ініціалізації бази даних психологічної клініки

Використання:
  node setup_database.js [опції]

Опції:
  --reset     Видалити існуючу базу даних перед створенням нової
  --no-seed   Не заповнювати базу даних тестовими даними
  --no-stats  Не показувати статистику після створення
  --help, -h  Показати цю довідку

Приклади:
  node setup_database.js                    # Стандартна ініціалізація
  node setup_database.js --reset            # Повне перестворення бази
  node setup_database.js --no-seed          # Тільки створення структури
  node setup_database.js --reset --no-stats # Перестворення без статистики

Примітка: Переконайтеся, що MySQL сервер запущено та правильно налаштовано
          підключення в змінних конфігурації.
`);
}

// Головна функція
async function main() {
  const options = parseArguments();

  if (options.help) {
    showHelp();
    return;
  }

  console.log('🏥 Ініціалізація бази даних психологічної клініки\n');

  const setup = new DatabaseSetup();
  await setup.setup(options);
}

// Обробка помилок процесу
process.on('uncaughtException', (error) => {
  console.error('💥 Необроблена помилка:', error.message);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 Необроблене відхилення promise:', reason);
  process.exit(1);
});

// Запуск скрипта якщо він викликається напряму
if (require.main === module) {
  main().catch(error => {
    console.error('💥 Помилка виконання:', error.message);
    process.exit(1);
  });
}

module.exports = DatabaseSetup;
