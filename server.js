const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// JSON data ko parse karne ke liye middleware
app.use(express.json()); 

// Root route - index.html serve karo ya ek message
app.get('/', (req, res) => {
    const indexPath = path.join(__dirname, 'index.html');
    if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
    } else {
        res.send('Server chal raha hai! Aap POST request bhej kar data save kar sakte hain.');
    }
});

// POST route - device info save karne ke liye
app.post('/save-info', (req, res) => {
    const { deviceName, latitude, longitude } = req.body;

    // Validation
    if (!deviceName || latitude === undefined || longitude === undefined) {
        return res.status(400).json({ message: 'deviceName, latitude aur longitude zaroori hain' });
    }

    // Optional: latitude aur longitude ki type validation
    if (typeof latitude !== 'number' || typeof longitude !== 'number') {
        return res.status(400).json({ message: 'Latitude aur Longitude numbers hone chahiye' });
    }

    const dataLine = `Device: ${deviceName}, Latitude: ${latitude}, Longitude: ${longitude}\n`;

    // Data ko file me append karna
    fs.appendFile(path.join(__dirname, 'device_data.txt'), dataLine, (err) => {
        if (err) {
            console.error('Error saving data:', err);
            return res.status(500).json({ message: 'Data save karne me error hua' });
        }
        console.log('Data saved:', dataLine.trim());
        res.json({ message: 'Data successfully save ho gaya' });
    });
});

// Server start
app.listen(PORT, () => {
    console.log(`Server chalu hai: http://localhost:${PORT}`);
});