// api/src/server.js
import dotenv from 'dotenv';
dotenv.config();

// App
import app from './app.js';

// Port
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
});