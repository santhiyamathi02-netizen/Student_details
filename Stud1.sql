create database if not exists Student_Database;
use Student_database;

create table Stud2 (
id int primary key auto_increment,
name varchar(100) not null,
dob date not null
);
INSERT INTO Stud2 (name, dob) 
VALUES
("Lavanya", '1995-01-17'),
("Sure", '1992-05-22'),
("Loki", '1993-02-21'),
("Raji",'1998-06-27'),
("Rajalakshmi",'1997-03-28'),
("Latha raj",'1996-02-27'),
("Rajeshkumar",'1998-08-28'),
("Ramesh",  '1992-08-26'),
("Punith", '1990-09-30'),
("Arjunesh", '1994-10-27');

SHOW TABLES;
SELECT * FROM Stud2;