const express = require('express');
const app = express();
const path = require('path');
const PORT = process.env.PORT || 3000;

// This line tells Express to serve static files from the current directory.
// This includes your index.html file.
app.use(express.static(path.join(__dirname, '/')));

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});