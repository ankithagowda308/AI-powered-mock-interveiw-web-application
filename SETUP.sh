#!/bin/bash

# Setup Guide for AI Mock Interview Application

echo "================================"
echo "AI Mock Interview - Setup Guide"
echo "================================"
echo ""

echo "Step 1: Install Dependencies"
echo "Run: npm install"
echo ""

echo "Step 2: Setup Environment Variables"
echo "Run: cp .env.example .env"
echo ""
echo "Edit .env file with:"
echo "- MongoDB URI (from MongoDB Atlas)"
echo "- Google Gemini API Key (from https://ai.google.dev/)"
echo "- AssemblyAI API Key (from https://www.assemblyai.com/)"
echo "- Murf AI API Key (from https://murf.ai/)"
echo "- JWT Secret (generate a random string)"
echo ""

echo "Step 3: Get API Keys"
echo ""
echo "Google Gemini API:"
echo "1. Go to https://ai.google.dev/"
echo "2. Click 'Get API Key'"
echo "3. Create a new API key"
echo "4. Copy and paste in .env"
echo ""

echo "AssemblyAI API:"
echo "1. Go to https://www.assemblyai.com/"
echo "2. Sign up or login"
echo "3. Go to API tokens"
echo "4. Copy your API token"
echo "5. Paste in .env"
echo ""

echo "Murf AI API:"
echo "1. Go to https://murf.ai/"
echo "2. Sign up or login"
echo "3. Navigate to API section"
echo "4. Get your API key"
echo "5. Paste in .env"
echo ""

echo "MongoDB Atlas:"
echo "1. Go to https://www.mongodb.com/cloud/atlas"
echo "2. Create a cluster"
echo "3. Create a database user"
echo "4. Get connection string"
echo "5. Update MONGODB_URI in .env"
echo ""

echo "Step 4: Start the Server"
echo "Run: npm run dev"
echo ""

echo "Step 5: Open in Browser"
echo "Navigate to: http://localhost:5000"
echo ""

echo "================================"
echo "Setup Complete!"
echo "================================"
