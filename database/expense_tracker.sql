CREATE DATABASE IF NOT EXISTS expense_tracker;
USE expense_tracker;

CREATE TABLE IF NOT EXISTS expenses (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(100)   NOT NULL,
  category    VARCHAR(50)    NOT NULL,
  amount      DECIMAL(10,2)  NOT NULL,
  date        DATE           NOT NULL,
  description TEXT
);

-- -- Sample data so charts show immediately
-- INSERT INTO expenses (title, category, amount, date, description) VALUES
-- ('Groceries',    'Food',          1500.00, '2026-03-01', 'Monthly grocery shopping'),
-- ('Electric Bill','Utilities',      800.00, '2026-03-05', 'March electricity'),
-- ('Netflix',      'Entertainment',  199.00, '2026-03-10', 'Monthly subscription'),
-- ('Uber',         'Transport',      250.00, '2026-03-12', 'Office commute'),
-- ('Medicines',    'Health',         450.00, '2026-03-15', 'Pharmacy'),
-- ('Lunch',        'Food',           350.00, '2026-04-01', 'Office lunch'),
-- ('Bus Pass',     'Transport',      500.00, '2026-04-02', 'Monthly pass');