// SIMPLE BACKEND FOR PORTFOLIO - NO DEPENDENCIES NEEDED
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 5000;
const DB_FILE = path.join(__dirname, "contacts.json");

// Initialize contacts.json if not exists
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, "[]");
    console.log("📁 Created contacts.json");
}

let contacts = [];

// Load existing contacts
try {
    const data = fs.readFileSync(DB_FILE, "utf8");
    contacts = JSON.parse(data);
    console.log(`📊 Loaded ${contacts.length} existing contacts`);
} catch (error) {
    console.log("📊 Starting with empty contacts");
}

const server = http.createServer((req, res) => {
    // Enable CORS
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    
    // Handle preflight
    if (req.method === "OPTIONS") {
        res.writeHead(200);
        res.end();
        return;
    }
    
    // Handle routes
    if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({
            message: "✅ Portfolio Backend API",
            status: "Running",
            endpoints: [
                "POST /api/contact - Submit contact form",
                "GET /api/contacts - View submissions"
            ],
            contactsCount: contacts.length
        }));
        return;
    }
    
    if (req.method === "GET" && req.url === "/api/contacts") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({
            success: true,
            count: contacts.length,
            data: contacts
        }));
        return;
    }
    
    if (req.method === "POST" && req.url === "/api/contact") {
        let body = "";
        
        req.on("data", chunk => {
            body += chunk.toString();
        });
        
        req.on("end", () => {
            try {
                const data = JSON.parse(body);
                const { name, email, subject, message } = data;
                
                // Validation
                if (!name || !email || !subject || !message) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({
                        success: false,
                        error: "All fields are required"
                    }));
                    return;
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
                
                // Add to memory and save to file
                contacts.push(newContact);
                fs.writeFileSync(DB_FILE, JSON.stringify(contacts, null, 2));
                
                console.log(`✅ Saved: ${name} (${email})`);
                
                // Respond
                res.writeHead(201, { "Content-Type": "application/json" });
                res.end(JSON.stringify({
                    success: true,
                    message: "Message saved successfully!",
                    data: newContact
                }));
                
            } catch (error) {
                console.error("❌ Error:", error);
                res.writeHead(500, { "Content-Type": "application/json" });
                res.end(JSON.stringify({
                    success: false,
                    error: "Server error"
                }));
            }
        });
        return;
    }
    
    // 404 for other routes
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found" }));
});

// Start server
server.listen(PORT, () => {
    console.log(`
    ====================================
    🚀 BACKEND SERVER STARTED
    ====================================
    🌐 http://localhost:${PORT}
    📧 POST: /api/contact
    👁️ GET: /api/contacts
    💾 Database: ${DB_FILE}
    📊 Contacts: ${contacts.length}
    ====================================
    `);
    console.log("✅ Ready to receive form submissions!");
});

// Handle shutdown
process.on("SIGINT", () => {
    console.log("\n👋 Server shutting down...");
    process.exit(0);
});