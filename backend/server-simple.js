const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Simple in-memory storage
let contacts = [];

// Routes
app.get("/", (req, res) => {
    res.json({
        message: "✅ Portfolio Backend API",
        status: "Running",
        endpoints: [
            "POST /api/contact - Submit contact form",
            "GET /api/contacts - View all submissions"
        ],
        contactsCount: contacts.length
    });
});

// Submit contact form
app.post("/api/contact", (req, res) => {
    try {
        console.log("📨 Received:", req.body);
        
        const { name, email, subject, message } = req.body;
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                error: "All fields are required"
            });
        }
        
        // Create contact
        const newContact = {
            id: Date.now(),
            name,
            email,
            subject,
            message,
            date: new Date().toISOString()
        };
        
        // Store in memory
        contacts.push(newContact);
        
        console.log(`✅ Saved contact from: ${name}`);
        
        // Respond
        res.status(201).json({
            success: true,
            message: "Message received successfully!",
            data: newContact
        });
        
    } catch (error) {
        console.error("❌ Error:", error);
        res.status(500).json({
            success: false,
            error: "Server error"
        });
    }
});

// Get all contacts
app.get("/api/contacts", (req, res) => {
    res.json({
        success: true,
        count: contacts.length,
        data: contacts
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ================================
    🚀 BACKEND SERVER STARTED
    ================================
    🔗 http://localhost:${PORT}
    📧 POST: /api/contact
    👁️ GET: /api/contacts
    📊 Storage: In-memory
    ================================
    `);
});
