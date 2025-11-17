const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
require("dotenv").config();
const app = express();
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    dateStrings: true
});
db.connect(err =>{if(err){console.error("DB.connect failed:", err);
    process.exit(1);
}
console.log("DB Connected");
});

app.get("/Students", (req, res) => {
    const sql = "SELECT * FROM stud2";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "DB Fetch Error",
                error: err
            });
        }

        res.status(200).json({
            message: "Students fetched successfully",
            data: result
        });
    });
});

app.get("/Students/:id", (req, res) => {
    const Id = req.params.id;

    const query = "SELECT id, name, dob FROM Stud2 WHERE id = ?";

    db.query(query, [Id], (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Database error" });
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        const Student = result[0];

        const dob = new Date(Student.dob);
        const today = new Date();

        let age = today.getFullYear() - dob.getFullYear();
        const m = today.getMonth() - dob.getMonth();

        if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
            age--;
        }

        return res.status(200).json({
            message: "Student fetched successfully",
            data: {
                id: Student.id,
                name: Student.name,
                age: age  
            }
        });
    });
});

app.post("/Students", (req,res)=>{
    const{id, name, dob} = req.body;
if (!id || !name || !dob) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const sql = "INSERT INTO stud2 (name, dob) VALUES (?, ?)";
    db.query(sql, [id, name, dob], (err, result) => {
        if (err) {
            return res.status(500).json({ message: "DB Insert Error", error: err });
        }
        res.status(201).json({ message: "Student added successfully" });
    });
});

app.listen(4000, () => {
    console.log("Server running on port 4000");
});