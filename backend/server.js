const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const roadmapRoutes = require('./routes/roadmap');
const testRoutes = require('./routes/tests');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/roadmap', roadmapRoutes);
app.use('/api/tests', testRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
