const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json());
app.use(cors());

// Add these lines to serve static files
app.use(express.static(path.join(__dirname)));

// Redirect root to surgery_floor.html
app.get('/', (req, res) => {
    res.redirect('/surgery_floor.html');
});

// SSE clients
let clients = [];

// SSE endpoint to establish connection and manage updates
app.get('/events', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // Send initial connection message
    res.write(`data: ${JSON.stringify({ type: 'connected', message: 'Connected to SSE' })}\n\n`);

    // Add client to the list
    clients.push(res);

    // Handle client disconnects
    req.on('close', () => {
        clients = clients.filter(client => client !== res);
    });
});

// Notify clients function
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

        res.status(200).json({ 
            message: 'Map updated successfully',
            data: existingData
        });
    } catch (error) {
        console.error('Error updating map:', error);
        res.status(500).json({ error: 'Failed to update map' });
    }
});

// GET endpoint to return the server's running webpage URL and open it
app.get('/api/v1/server-page-url', async (req, res) => {
    const protocol = req.protocol; // 'http' or 'https'
    const host = req.get('host');  // e.g., 'localhost:3000'
    const pageUrl = `${protocol}://${host}/surgery_floor.html`;

    // Automatically open the URL in the default browser using dynamic import
    try {
        const open = await import('open');
        await open.default(pageUrl);
        res.status(200).json({ 
            message: 'Server webpage URL opened in browser', 
            url: pageUrl 
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to open the page automatically' });
    }
});

// Start server
const IP_ADDRESS = process.env.IP_ADDRESS || 'localhost';
const PORT = process.env.PORT || 3000;
app.listen(PORT, IP_ADDRESS, () => {
    console.log(`Server running on http://${IP_ADDRESS}:${PORT}`);
});
