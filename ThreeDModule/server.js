const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json());
app.use(cors());

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Redirect root to surgery_floor.html
app.get('/', (req, res) => {
    res.redirect('/surgery_floor.html');
});

// SSE clients list
let clients = [];

// SSE endpoint to establish connection and send updates
app.get('/events', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // Send initial connection message
    res.write(`data: ${JSON.stringify({ type: 'connected', message: 'Connected to SSE' })}\n\n`);

    // Add the client to the list
    clients.push(res);

    console.log('New SSE client connected.');

    // Remove the client on disconnect
    req.on('close', () => {
        clients = clients.filter(client => client !== res);
        console.log('SSE client disconnected.');
    });
});

// Function to notify clients
const notifyClients = (update) => {
    clients.forEach(client => {
        client.write(`data: ${JSON.stringify(update)}\n\n`);
    });
};

// POST endpoint to update rooms.json
app.post('/api/v1/rooms/schedule', (req, res) => {
    try {
        const newMapData = req.body;
        const filePath = path.join(__dirname, 'rooms', 'rooms.json');
        const dirPath = path.join(__dirname, 'rooms');

        // Ensure the rooms directory exists
        fs.mkdirSync(dirPath, { recursive: true });

        // Read the existing rooms.json
        let existingData = {};
        if (fs.existsSync(filePath)) {
            existingData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        }

        // Update only the map property
        existingData.map = newMapData.map;

        // Write the updated data back to rooms.json
        fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2));

        // Notify connected clients with an update
        notifyClients({ type: 'update', message: 'Map updated successfully', map: existingData.map });

        // Respond to the POST request
        res.status(200).json({ 
            message: 'Map updated successfully',
            data: existingData
        });
    } catch (error) {
        console.error('Error updating map:', error);
        res.status(500).json({ error: 'Failed to update map' });
    }
});

// Start the server
const IP_ADDRESS = process.env.IP_ADDRESS || 'localhost';
const PORT = process.env.PORT || 3000;
app.listen(PORT, IP_ADDRESS, () => {
    console.log(`Server running on http://${IP_ADDRESS}:${PORT}`);
});
