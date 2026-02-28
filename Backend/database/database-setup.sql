
CREATE TABLE IF NOT EXISTS assignments (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  difficulty VARCHAR(50) NOT NULL,
  description TEXT,
  question TEXT NOT NULL
);

INSERT INTO assignments (title, difficulty, description, question)
VALUES
('Filter Employees by City', 'Easy', 'Select employees from Pune',
 'Write a query to select all employees where city is Pune.'),

('Count Total Employees', 'Easy', 'Total employee count',
 'Write a query to count total number of employees.'),

('Employees Between Age 20 and 25', 'Medium', 'Filter by age range',
 'Write a query to select employees whose age is between 20 and 25.'),

('Group Employees by City', 'Medium', 'Group and count',
 'Write a query to count number of employees in each city.'),

('Second Highest Salary', 'Hard', 'Advanced SQL query',
 'Write a query to find the second highest salary.');