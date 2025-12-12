-- Скрипт для створення бази даних психологічної клініки
-- Database creation script for psychological clinic management system

-- Створення бази даних
CREATE DATABASE IF NOT EXISTS `psychology_clinic` 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE `psychology_clinic`;

-- Видалення існуючих таблиць у правильному порядку (через зовнішні ключі)
DROP TABLE IF EXISTS `Test`;
DROP TABLE IF EXISTS `Appointment`;
DROP TABLE IF EXISTS `Client`;

-- Таблиця клієнтів
CREATE TABLE `Client` (
  `client_id` int(11) NOT NULL AUTO_INCREMENT,
  `client_name` varchar(100) NOT NULL COMMENT 'ПІБ клієнта',
  `age` int(3) NOT NULL COMMENT 'Вік клієнта',
  `client_addr` varchar(200) DEFAULT NULL COMMENT 'Адреса клієнта',
  `client_tel` varchar(20) DEFAULT NULL COMMENT 'Телефон клієнта',
  `email` varchar(100) DEFAULT NULL COMMENT 'Email клієнта',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP COMMENT 'Дата створення запису',
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Дата останнього оновлення',
  PRIMARY KEY (`client_id`),
  UNIQUE KEY `email` (`email`),
  INDEX `idx_client_name` (`client_name`),
  INDEX `idx_client_age` (`age`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Таблиця клієнтів психологічної клініки';

-- Таблиця записів на консультації
CREATE TABLE `Appointment` (
  `appointment_id` int(11) NOT NULL AUTO_INCREMENT,
  `client_id` int(11) NOT NULL COMMENT 'ID клієнта',
  `appointment_date` date NOT NULL COMMENT 'Дата консультації',
  `appointment_time` time NOT NULL COMMENT 'Час консультації',
  `topic` varchar(200) NOT NULL COMMENT 'Тема консультації',
  `notes` text DEFAULT NULL COMMENT 'Примітки до консультації',
  `status` enum('scheduled','completed','cancelled','no_show') DEFAULT 'scheduled' COMMENT 'Статус консультації',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP COMMENT 'Дата створення запису',
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Дата останнього оновлення',
  PRIMARY KEY (`appointment_id`),
  FOREIGN KEY (`client_id`) REFERENCES `Client`(`client_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_appointment_date` (`appointment_date`),
  INDEX `idx_appointment_time` (`appointment_time`),
  INDEX `idx_appointment_status` (`status`),
  INDEX `idx_client_appointments` (`client_id`, `appointment_date`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Таблиця записів на консультації';

-- Таблиця результатів тестувань
CREATE TABLE `Test` (
  `test_id` int(11) NOT NULL AUTO_INCREMENT,
  `client_id` int(11) NOT NULL COMMENT 'ID клієнта',
  `test_name` varchar(100) NOT NULL COMMENT 'Назва тесту',
  `test_date` date NOT NULL COMMENT 'Дата проведення тесту',
  `score` int(11) DEFAULT NULL COMMENT 'Результат тестування',
  `max_score` int(11) DEFAULT 100 COMMENT 'Максимальний можливий результат',
  `conclusion` text NOT NULL COMMENT 'Висновок психолога',
  `test_category` varchar(50) DEFAULT NULL COMMENT 'Категорія тесту (особистість, інтелект, емоційний стан тощо)',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP COMMENT 'Дата створення запису',
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Дата останнього оновлення',
  PRIMARY KEY (`test_id`),
  FOREIGN KEY (`client_id`) REFERENCES `Client`(`client_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_test_date` (`test_date`),
  INDEX `idx_test_name` (`test_name`),
  INDEX `idx_test_category` (`test_category`),
  INDEX `idx_client_tests` (`client_id`, `test_date`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Таблиця результатів психологічних тестувань';

-- Створення представлень для статистики
CREATE VIEW `client_statistics` AS
SELECT 
  c.client_id,
  c.client_name,
  c.age,
  COUNT(DISTINCT a.appointment_id) as total_appointments,
  COUNT(DISTINCT t.test_id) as total_tests,
  MIN(a.appointment_date) as first_appointment,
  MAX(a.appointment_date) as last_appointment,
  AVG(t.score) as average_test_score
FROM Client c
LEFT JOIN Appointment a ON c.client_id = a.client_id
LEFT JOIN Test t ON c.client_id = t.client_id
GROUP BY c.client_id, c.client_name, c.age;

-- Представлення для навантаження за період
CREATE VIEW `workload_by_hour` AS
SELECT 
  HOUR(appointment_time) as hour_of_day,
  COUNT(*) as appointment_count,
  DATE(appointment_date) as appointment_day
FROM Appointment
GROUP BY HOUR(appointment_time), DATE(appointment_date);

-- Представлення для статистики тестувань
CREATE VIEW `test_statistics` AS
SELECT 
  test_name,
  COUNT(*) as tests_conducted,
  AVG(score) as average_score,
  MIN(score) as min_score,
  MAX(score) as max_score,
  test_category
FROM Test
GROUP BY test_name, test_category;

COMMIT;

-- Інформаційне повідомлення
SELECT 'База даних psychology_clinic успішно створена!' as message;
