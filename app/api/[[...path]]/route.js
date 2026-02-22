import { MongoClient } from 'mongodb';
import { NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';

const uri = process.env.MONGO_URL;
const dbName = process.env.DB_NAME || 'altitans_db';

let cachedClient = null;

async function connectToDatabase() {
  if (cachedClient) {
    return cachedClient;
  }

  const client = new MongoClient(uri);
  await client.connect();
  cachedClient = client;
  return client;
}

export async function GET(request, { params }) {
  const path = params?.path?.join('/') || '';

  try {
    // Root endpoint
    if (!path) {
      return NextResponse.json({ 
        message: 'ALTITANS API - SEBI Registered Research Analyst',
        status: 'active' 
      });
    }

    // Get contact submissions
    if (path === 'contact') {
      const client = await connectToDatabase();
      const db = client.db(dbName);
      const submissions = await db.collection('contact_submissions')
        .find({})
        .sort({ createdAt: -1 })
        .limit(50)
        .toArray();

      return NextResponse.json({ 
        success: true, 
        data: submissions 
      });
    }

    return NextResponse.json({ 
      error: 'Endpoint not found' 
    }, { status: 404 });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message 
    }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  const path = params?.path?.join('/') || '';

  try {
    // Contact form submission
    if (path === 'contact') {
      const body = await request.json();
      const { name, email, message } = body;

      // Validation
      if (!name || !email || !message) {
        return NextResponse.json({ 
          error: 'Missing required fields',
          message: 'Name, email, and message are required' 
        }, { status: 400 });
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return NextResponse.json({ 
          error: 'Invalid email format' 
        }, { status: 400 });
      }

      const client = await connectToDatabase();
      const db = client.db(dbName);

      const submission = {
        id: uuidv4(),
        name: name.trim(),
        email: email.trim().toLowerCase(),
        message: message.trim(),
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      await db.collection('contact_submissions').insertOne(submission);

      return NextResponse.json({ 
        success: true,
        message: 'Thank you for your inquiry. We will respond within 7 working days.',
        submissionId: submission.id
      }, { status: 201 });
    }

    return NextResponse.json({ 
      error: 'Endpoint not found' 
    }, { status: 404 });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message 
    }, { status: 500 });
  }
}