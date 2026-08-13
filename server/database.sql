//the purpose of this file is to create a database and a table for the todo app
// and to define the structure of the table

CREATE DATABASE perntodo;

CREATE TABLE todo(
  todo_id SERIAL PRIMARY KEY,
  description VARCHAR(255)
);
