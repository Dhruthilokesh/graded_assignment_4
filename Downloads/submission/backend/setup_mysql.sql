-- Run once as a MySQL admin (e.g. in MySQL Workbench). No passwords are stored here.
CREATE DATABASE IF NOT EXISTS student_management_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
-- Optional dedicated user (choose your own password):
-- CREATE USER 'sms_user'@'localhost' IDENTIFIED BY '<your-password>';
-- GRANT ALL PRIVILEGES ON student_management_db.* TO 'sms_user'@'localhost';
-- FLUSH PRIVILEGES;
