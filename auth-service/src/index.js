const express = require('express');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();
app.use(express.json({ limit: '10kb' }));

app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'auth-service' });
});

const start = async () => {
  await connectDB();
  app.listen(3001, () => {
    console.log('🔐 Auth service running on 3001');
  });
};

start();
