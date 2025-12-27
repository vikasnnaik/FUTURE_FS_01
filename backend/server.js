const express = require("express");
const app = express();
app.use(express.json());
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "*");
    next();
});
let data = [];
app.post("/api/contact", (req, res) => {
    console.log("Received:", req.body);
    data.push(req.body);
    res.json({ success: true });
});
app.get("/api/contacts", (req, res) => {
    res.json({ data });
});
app.listen(5000, () => console.log("? Server: http://localhost:5000"));
