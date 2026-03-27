const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

// Schemas and models
const logSchema = new mongoose.Schema({
  userId: String,
  date: { type: Date, default: Date.now },
  type: String, // workout, sleep, nutrition
  data: Object
});

const Log = mongoose.model('Log', logSchema);

// Routes
app.post('/logs', async (req, res) => {
  const newLog = new Log(req.body);
  await newLog.save();
  res.json(newLog);
});

app.get('/logs/:userId', async (req, res) => {
  const logs = await Log.find({ userId: req.params.userId });
  res.json(logs);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));