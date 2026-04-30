import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.resolve(__dirname, '.env');
if (existsSync(envPath)) {
  dotenv.config({ path: envPath });
}

const uri = process.env.MONGODB_URI;
console.log('URI:', uri?.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@'));

const client = new MongoClient(uri);

async function test() {
  try {
    console.log('Connecting...');
    await client.connect();
    console.log('Connected!');
    
    const db = client.db('smai_pilot');
    console.log('Database:', db.databaseName);
    
    const collections = await db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
    
    await client.close();
    console.log('Done!');
  } catch (e) {
    console.error('Error:', e);
  }
}

test();