// api/src/server.js
require('dotenv').config();

// App
const app = require('./app');

// Port
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
});