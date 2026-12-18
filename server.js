
const express = require("express");
const path = require("path");
const db = require("./db");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Contact API
app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof subject !== "string" ||
        typeof message !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !subject.trim() ||
        !message.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Please complete all fields."
        });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (
        cleanName.length > 100 ||
        cleanEmail.length > 150 ||
        cleanSubject.length > 200 ||
        cleanMessage.length > 3000 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
        return res.status(400).json({
            success: false,
            message: "Please check your information."
        });
    }

    // Save to MySQL
    const sql = `
        INSERT INTO contact_messages
        (name, email, subject, message)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [cleanName, cleanEmail, cleanSubject, cleanMessage],
        (err, result) => {
            if (err) {
                console.error("Database error:", err);

                return res.status(500).json({
                    success: false,
                    message: "Sorry, your message could not be saved."
                });
            }

            console.log("New contact message saved!");
            console.log("Message ID:", result.insertId);

            res.status(201).json({
                success: true,
                message: "Thank you! Your message was saved successfully."
            });
        }
    );
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
