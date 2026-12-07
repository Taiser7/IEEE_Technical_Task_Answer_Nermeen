CREATE TABLE users (
  id INTEGER,
  name TEXT,
  city TEXT,
  age INTEGER
);

INSERT INTO users VALUES
(1, 'Ali', 'Cairo', 19),
(2, 'Sara', 'Giza', 21),
(3, 'Omar', 'Alex', 22);

SELECT name, city
FROM users
WHERE age > 20;