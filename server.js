import express from 'express';
import { MongoClient } from 'mongodb';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.resolve(__dirname, '.env');
if (existsSync(envPath)) {
  dotenv.config({ path: envPath });
} else {
  dotenv.config();
}

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

let db;

async function connectToMongoDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI not found in environment variables');
    process.exit(1);
  }

  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
  });
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    db = client.db('smai_pilot');
    
    // Create indexes for performance and uniqueness
    await db.collection('pilot_requests').createIndex({ email: 1 }, { unique: true });
    await db.collection('pilot_requests').createIndex({ createdAt: -1 });
    
    return client;
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
    process.exit(1);
  }
}

// Submit pilot request
app.post('/api/pilot-request', async (req, res) => {
  try {
    const { name, email } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }
    
    const pilotRequest = {
      name: name.trim(),
      email: email.toLowerCase().trim(),
      status: 'queued',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const result = await db.collection('pilot_requests').insertOne(pilotRequest);
    
    res.status(201).json({
      message: 'Pilot request submitted successfully',
      id: result.insertedId
    });
  } catch (error) {
    // Check for MongoDB Duplicate Key Error (Code 11000)
    if (error.code === 11000) {
      return res.status(409).json({ error: 'This email is already registered' });
    }
    console.error('Error submitting pilot request:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

async function startServer() {
  const client = await connectToMongoDB();
  
  const server = app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
  
  process.on('SIGINT', async () => {
    console.log('\nShutting down...');
    await client.close();
    server.close();
    process.exit(0);
  });
}

startServer();