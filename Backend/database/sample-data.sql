
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  age INTEGER,
  city VARCHAR(100),
  salary INTEGER
);

INSERT INTO users (name, age, city, salary)
VALUES
('Akshay', 22, 'Pune', 50000),
('Rahul', 25, 'Mumbai', 70000),
('Priya', 21, 'Delhi', 45000),
('Smriti', 19, 'Delhi', 30000),
('Vishal', 22, 'Jalgaon', 60000),
('Ashish', 23, 'Jalgaon', 55000),
('Sumit', 24, 'Pune', 80000);