const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 1. API: Create a new Welfare Package Request (Customer)
app.post('/api/requests', (req, res) => {
    const { customer_name, phone, address, package_name, package_price } = req.body;
    
    if (!customer_name || !phone || !package_name) {
        return res.status(400).json({ error: 'Please fill all required fields' });
    }

    const sql = `INSERT INTO requests (customer_name, phone, address, package_name, package_price) VALUES (?, ?, ?, ?, ?)`;
    db.run(sql, [customer_name, phone, address, package_name, package_price], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, message: 'Request submitted successfully!' });
    });
});

// 2. API: Get all requests (For Operator/Admin)
app.get('/api/requests', (req, res) => {
    db.all(`SELECT * FROM requests ORDER BY id DESC`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// 3. API: Update Request Status (Operator)
app.put('/api/requests/:id', (req, res) => {
    const { status } = req.body;
    const { id } = req.params;
    db.run(`UPDATE requests SET status = ? WHERE id = ?`, [status, id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Status updated' });
    });
});

app.listen(PORT, () => {
    console.log(`Khidmat Server running on http://localhost:${PORT}`);
});