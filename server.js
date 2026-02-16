const express = require('express');
const path = require('path');
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
const PORT = process.env.PORT || 3333;
app.listen(PORT, '0.0.0.0', () => console.log(`Baby Care running on http://localhost:${PORT}`));
