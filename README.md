# AI-Powered Mock Interview Web Application

A complete full-stack platform for practicing interviews with AI interaction, featuring voice-based questioning, real-time feedback, and comprehensive performance analytics.

![Status](https://img.shields.io/badge/Status-Complete-brightgreen)
![Node](https://img.shields.io/badge/Node-v14%2B-blue)
![Production](https://img.shields.io/badge/Production-Ready-green)

---

## 🎯 Overview

This is a professional-grade mock interview platform that simulates real interview experiences using AI. Users practice with realistic questions, receive instant AI-powered feedback, and track their improvement over time.

### ✨ Key Features

✅ **Voice-Based Interviews** - Record answers and get transcribed  
✅ **AI Questions** - Generated using Google Gemini AI  
✅ **Text-to-Speech** - Questions read aloud via Murf AI  
✅ **Real-Time Feedback** - Immediate AI analysis with scores  
✅ **Performance Tracking** - Complete interview history and analytics  
✅ **Responsive Design** - Works on desktop, tablet, and mobile  
✅ **Dark/Light Themes** - User preference support  
✅ **Security** - JWT authentication, password hashing, rate limiting  

---

## 🏗️ Architecture

### Frontend Stack
- **HTML5** - Semantic markup
- **CSS3** - Responsive design (1200+ lines)
- **JavaScript ES6+** - Modern interactive features
- **APIs** - Fetch, MediaRecorder, LocalStorage

### Backend Stack
- **Node.js + Express.js** - REST API server
- **Mongoose** - MongoDB ODM
- **JWT** - Token-based authentication
- **bcryptjs** - Password encryption
- **Multer** - File upload handling
- **Morgan** - Request logging
- **Helmet** - Security headers
- **Express Rate Limit** - API rate limiting

### Database
- **MongoDB Atlas** - Cloud database
- **4 Collections** - Users, Sessions, Responses, Logs
- **Optimized Indexes** - Fast queries
- **TTL Indexes** - Auto-cleanup

### AI Services
- **Google Gemini** - Question generation & response analysis
- **AssemblyAI** - Speech-to-text transcription
- **Murf AI** - Text-to-speech conversion

---

## 📋 Prerequisites

- **Node.js** v14 or higher
- **npm** v6 or higher
- **Git** for version control
- **API Keys** for:
  - Google Gemini AI
  - AssemblyAI
  - Murf AI
- **MongoDB Atlas** account (free tier available)
- LocalStorage for state management

Backend:
- Node.js
- Express.js
- Mongoose ODM
- JWT (jsonwebtoken)
- bcryptjs for password hashing
- CORS, Helmet, Morgan

Database:
- MongoDB Atlas (Cloud)
- 4 collections with proper indexing

APIs:
- Google Gemini API
- AssemblyAI API
- Murf AI API
- Custom REST APIs

DevOps:
- Environment variables (.env)
- Rate limiting
- Error handling
- Logging system
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- Google Gemini API key
- AssemblyAI API key
- Murf AI API key
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd aimock
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
```env
PORT=5000
NODE_ENV=development
ORIGIN=http://localhost:3000

# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/aimock

# JWT
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d

# APIs
GEMINI_API_KEY=your_gemini_key
ASSEMBLYAI_API_KEY=your_assemblyai_key
MURF_API_KEY=your_murf_key

# Interview Config
INTERVIEW_DURATION=600
QUESTION_PER_INTERVIEW=5
```

4. **Start the server**
```bash
npm run dev
```

The server will run at `http://localhost:5000`

5. **Open frontend**
Navigate to `http://localhost:5000` in your browser

## 📁 Project Structure

```
aimock/
├── config/                 # Configuration files
│   └── database.js        # MongoDB connection
├── controllers/            # Business logic
│   ├── authController.js
│   └── interviewController.js
├── models/                 # MongoDB schemas
│   ├── User.js
│   ├── InterviewSession.js
│   ├── InterviewResponse.js
│   └── APILog.js
├── routes/                 # API routes
│   ├── authRoutes.js
│   └── interviewRoutes.js
├── services/               # External API integrations
│   ├── geminiService.js
│   ├── assemblyAIService.js
│   └── murfAIService.js
├── middleware/             # Express middleware
│   ├── auth.js
│   ├── errorHandler.js
│   └── rateLimiter.js
├── utils/                  # Utility functions
│   ├── logger.js
│   ├── validators.js
│   └── apiCall.js
├── public/                 # Frontend files
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── config.js
│       ├── api.js
│       ├── main.js
│       ├── interview.js
│       └── ui.js
├── .env.example           # Environment template
├── .gitignore
├── package.json
├── README.md
└── server.js              # Entry point
```

## 🔐 Authentication Flow

1. **User Registration**
   - POST `/api/auth/register`
   - Validates email and password strength
   - Hashes password with bcrypt
   - Returns JWT token

2. **User Login**
   - POST `/api/auth/login`
   - Validates credentials
   - Returns JWT token and user data

3. **Protected Routes**
   - JWT token required in Authorization header
   - `Authorization: Bearer <token>`

## 🎤 Interview Flow

1. **Start Interview**
   - User selects category, difficulty, and optional custom topic
   - Backend generates first question using Gemini AI
   - Question converted to speech using Murf AI
   - Interview session created with unique ID

2. **Question & Answer**
   - AI asks question via voice
   - User records answer via microphone
   - Audio uploaded to server

3. **Response Processing**
   - Audio transcribed using AssemblyAI
   - Response analyzed by Gemini AI
   - Feedback generated (scores, strengths, weaknesses)
   - Next question generated or interview ends

4. **Results & Feedback**
   - Interview summary displayed
   - Detailed performance metrics shown
   - Suggestions for improvement provided
   - Report saved to database

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  password: String (hashed),
  fullName: String,
  profileImage: String,
  totalInterviews: Number,
  averageScore: Number,
  theme: String,
  createdAt: Date,
  updatedAt: Date
}
```

### InterviewSessions Collection
```javascript
{
  _id: ObjectId,
  sessionId: String (unique),
  userId: ObjectId,
  category: String,
  difficulty: String,
  totalScore: Number,
  communicationScore: Number,
  technicalScore: Number,
  totalDuration: Number,
  responseCount: Number,
  status: String, // 'ongoing', 'completed', 'abandoned'
  interviewSummary: String,
  suggestedImprovements: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### InterviewResponses Collection
```javascript
{
  _id: ObjectId,
  sessionId: ObjectId,
  userId: ObjectId,
  questionNumber: Number,
  question: String,
  userAnswer: String,
  audioTranscript: String,
  score: Number,
  communicationScore: Number,
  technicalScore: Number,
  feedbackDetails: {
    confidence: String,
    communicationQuality: String,
    technicalAccuracy: String,
    clarity: String,
    relevance: String,
    grammar: String,
    strengths: [String],
    weaknesses: [String],
    improvementSuggestions: [String]
  },
  createdAt: Date,
  updatedAt: Date
}
```

## 🔌 API Endpoints

### Authentication

**Register User**
```
POST /api/auth/register
Body: {
  username: string,
  email: string,
  password: string,
  fullName: string
}
Response: { success: true, token: string, user: object }
```

**Login User**
```
POST /api/auth/login
Body: {
  email: string,
  password: string
}
Response: { success: true, token: string, user: object }
```

**Get Profile**
```
GET /api/auth/profile
Headers: { Authorization: "Bearer <token>" }
Response: { success: true, user: object }
```

### Interview

**Start Interview**
```
POST /api/interview/start
Body: {
  category: string,
  difficulty: string,
  customTopic?: string
}
Response: {
  success: true,
  sessionId: string,
  question: { text: string, audioUrl: string, questionNumber: number }
}
```

**Submit Answer**
```
POST /api/interview/answer
Body: {
  sessionId: string,
  questionNumber: number,
  answer: string,
  audioFile: boolean
}
Response: {
  success: true,
  feedback: object,
  nextQuestion: object,
  isLastQuestion: boolean,
  sessionStats: object
}
```

**End Interview**
```
POST /api/interview/end
Body: { sessionId: string }
Response: {
  success: true,
  report: {
    totalScore: number,
    communicationScore: number,
    technicalScore: number,
    interviewSummary: string,
    suggestedImprovements: [string]
  }
}
```

**Get Interview History**
```
GET /api/interview/history?page=1&limit=10
Headers: { Authorization: "Bearer <token>" }
Response: {
  success: true,
  data: [array of sessions],
  pagination: object
}
```

**Get Interview Report**
```
GET /api/interview/report/:sessionId
Headers: { Authorization: "Bearer <token>" }
Response: {
  success: true,
  report: {
    session: object,
    responses: [array of responses]
  }
}
```

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based auth
- **CORS**: Restricted origin access
- **Helmet**: Security headers
- **Rate Limiting**: Prevents API abuse
- **Input Validation**: Server-side validation
- **Input Sanitization**: XSS protection
- **Environment Variables**: Sensitive data protection
- **HTTPS Ready**: Secure communication
- **Error Handling**: No sensitive info exposed

## 📈 Performance Optimization

- **Database Indexing**: Optimized queries
- **Connection Pooling**: MongoDB connection management
- **Rate Limiting**: Request throttling
- **Caching**: LocalStorage for client state
- **Lazy Loading**: On-demand data fetching
- **Compression**: GZIP compression ready
- **CDN Ready**: Static files can be served from CDN

## 🧪 Testing

### API Testing with Postman

1. **Import Postman Collection**
   - Collection file: `postman_collection.json`
   - Set base URL: `http://localhost:5000`
   - Add token to Authorization header

2. **Test Authentication**
   - Register new user
   - Login and get token
   - Use token for protected routes

3. **Test Interview Flow**
   - Start interview
   - Submit answer with/without audio
   - End interview
   - Get interview report

## 🚀 Deployment

### Deploy to Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Add MongoDB URI config
heroku config:set MONGODB_URI=<your-mongodb-uri>

# Deploy
git push heroku main
```

### Deploy to Azure

```bash
# Install Azure CLI
npm install -g @azure/cli

# Login
az login

# Create resource group
az group create --name myResourceGroup --location eastus

# Create app service
az appservice plan create --name myAppServicePlan --resource-group myResourceGroup --sku F1
az webapp create --name your-app-name --resource-group myResourceGroup --plan myAppServicePlan --runtime "node|14-lts"

# Configure environment variables
az webapp config appsettings set --resource-group myResourceGroup --name your-app-name --settings @settings.json

# Deploy
az webapp up --name your-app-name --resource-group myResourceGroup
```

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Project overview and setup guide |
| `SETUP.sh` | Step-by-step installation script |
| `QUICK_START.js` | Quick reference for developers |
| `DEVELOPMENT_NOTES.js` | Architecture and implementation details |
| `PROJECT_COMPLETION.js` | Project statistics and checklist |
| `postman_collection.json` | API testing collection |
| `.env.example` | Environment variables template |

---

## 🎓 Interview Categories

The platform supports 7 interview categories:

1. **Frontend** - HTML, CSS, JavaScript, React, Vue, Angular
2. **Backend** - Node.js, Python, Java, Databases, APIs
3. **Full Stack** - Combined frontend and backend concepts
4. **AI/ML** - Machine Learning, Deep Learning, NLP, CV
5. **Data Science** - Data Analysis, Statistics, Visualization
6. **DevOps** - CI/CD, Docker, Kubernetes, Cloud
7. **Communication** - Soft skills and communication interview

---

## 🏆 Interview Difficulty Levels

1. **Beginner** - Basic concepts, fundamentals, theory
2. **Intermediate** - Practical application, scenarios, problem-solving
3. **Advanced** - Complex problems, system design, optimization

---

## 📊 Scoring System

- **Overall Score**: 0-10 scale
- **Communication Score**: 0-10 (clarity, articulation, confidence)
- **Technical Score**: 0-10 (accuracy, depth, completeness)

Each response is evaluated on:
- Confidence level
- Communication quality
- Technical accuracy
- Clarity of explanation
- Relevance to question
- Grammar and language

---

## 🔧 Environment Variables

Create a `.env` file with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development
ORIGIN=http://localhost:5000

# Database
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/aimock?retryWrites=true&w=majority

# JWT
JWT_SECRET=your-secret-key-min-32-characters-long
JWT_EXPIRE=7d

# Google Gemini API
GEMINI_API_KEY=your-gemini-api-key

# AssemblyAI API
ASSEMBLYAI_API_KEY=your-assemblyai-api-key

# Murf AI API
MURF_API_KEY=your-murf-ai-api-key
MURF_VOICE_ID=en-US-female  # or en-US-male

# Interview Configuration
INTERVIEW_DURATION=600          # 10 minutes
QUESTIONS_PER_INTERVIEW=5
MAX_RECORDING_TIME=120          # 2 minutes per answer

# Logging
LOG_LEVEL=info
LOG_FILE=true

# Rate Limiting
RATE_LIMIT_WINDOW=15           # minutes
RATE_LIMIT_MAX_REQUESTS=100
AUTH_RATE_LIMIT_MAX=5          # for auth endpoints
```

---

## 🚨 Troubleshooting

### MongoDB Connection Issues
- Verify connection string in .env
- Check IP whitelist in MongoDB Atlas
- Ensure cluster is active

### API Key Errors
- Verify all API keys are correct
- Check API quotas and limits
- Ensure APIs are enabled in respective services

### Audio Recording Not Working
- Check browser permissions
- Verify HTTPS (for production)
- Check browser console for errors
- Ensure microphone is connected

### Transcription Failures
- Verify AssemblyAI API key
- Check audio file format (WAV recommended)
- Verify internet connectivity

### Speech Generation Issues
- Verify Murf AI API key
- Check Murf AI account status
- Verify voice ID is valid

---

## 📈 Future Enhancements

### Phase 1: Core Features
- ✅ Voice-based interviews
- ✅ AI feedback
- ✅ Performance tracking

### Phase 2: Advanced Features
- 📋 Video recording with webcam
- 📋 PDF report export
- 📋 Email report delivery
- 📋 Resume upload for context

### Phase 3: Social & Community
- 📋 Leaderboard system
- 📋 User comparisons
- 📋 Share results
- 📋 Discussion forum

### Phase 4: Analytics
- 📋 Advanced analytics dashboard
- 📋 Performance trends
- 📋 Comparison with peers
- 📋 Recommended learning paths

### Phase 5: Expansion
- 📋 Mobile app (React Native)
- 📋 Multi-language support
- 📋 Interview scheduling
- 📋 Interview groups
- 📋 Live interview coaching

---

## 🤝 Support

For issues, questions, or suggestions:

1. **Check Documentation**
   - Review README.md
   - Check QUICK_START.js
   - Review code comments

2. **Check Logs**
   - Application logs in `logs/` directory
   - Browser console for frontend errors
   - Network tab for API issues

3. **Debug Mode**
   - Set `NODE_ENV=development`
   - Check detailed error messages
   - Review DEVELOPMENT_NOTES.js

---

## 📄 License

MIT License - Feel free to use this project for personal and commercial purposes

---

## 👨‍💻 Developer Information

**Project Type**: Full-Stack Web Application  
**Built With**: Node.js, Express, MongoDB, JavaScript  
**Purpose**: Interview Preparation & Practice  
**Status**: Production Ready  

---

## 📊 Project Statistics

- **Total Files**: 35+
- **Lines of Code**: 7250+
- **API Endpoints**: 11
- **Database Collections**: 4
- **Frontend Pages**: 7
- **CSS Lines**: 1200+
- **JavaScript Functions**: 50+

---

## ✨ Key Features Summary

| Feature | Status | Details |
|---------|--------|---------|
| User Authentication | ✅ | JWT, bcrypt, email validation |
| Interview Flow | ✅ | Q&A, feedback, scoring |
| Voice Recording | ✅ | MediaRecorder API, audio upload |
| AI Integration | ✅ | Gemini, AssemblyAI, Murf AI |
| Performance Tracking | ✅ | History, analytics, reports |
| Responsive Design | ✅ | Mobile, tablet, desktop |
| Security | ✅ | Rate limiting, input validation, CORS |
| Error Handling | ✅ | Global handler, logging |
| Documentation | ✅ | README, guides, comments |
| Deployment Ready | ✅ | Multiple platform support |

---

## 🎯 Use Cases

✅ **Job Interview Preparation** - Practice before real interviews  
✅ **Skill Assessment** - Evaluate your interview skills  
✅ **Learning Tool** - Improve communication and technical skills  
✅ **Resume Supplement** - Demonstrate technical knowledge  
✅ **Confidence Building** - Practice in a safe environment  
✅ **Portfolio Project** - Showcase full-stack development  

---

## 🏅 Quality Assurance

- ✅ Production-ready code
- ✅ Security best practices implemented
- ✅ Comprehensive error handling
- ✅ Detailed logging and monitoring
- ✅ Input validation and sanitization
- ✅ Responsive UI tested on multiple devices
- ✅ API endpoints tested with Postman
- ✅ Documentation comprehensive and clear

---

## 📞 Contact & Support

- Check the documentation files
- Review error logs for debugging
- Refer to Postman collection for API testing
- Check code comments for implementation details

---

**Last Updated**: 2024  
**Version**: 1.0.0  
**Status**: ✅ Production Ready  

*Built with ❤️ for better interview preparation*

# Deploy
az webapp up --name your-app-name --resource-group myResourceGroup
```

### Deploy to AWS

```bash
# Install AWS CLI
npm install -g aws-cli

# Configure credentials
aws configure

# Deploy to Elastic Beanstalk
eb init -p node.js your-app
eb create your-env
eb deploy
```

## 📝 Environment Variables

```env
# Server
PORT=5000
NODE_ENV=development
ORIGIN=http://localhost:3000

# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/aimock

# Authentication
JWT_SECRET=super_secret_key_min_32_chars
JWT_EXPIRE=7d

# AI APIs
GEMINI_API_KEY=your_key
ASSEMBLYAI_API_KEY=your_key
MURF_API_KEY=your_key

# Interview Config
INTERVIEW_DURATION=600
QUESTION_PER_INTERVIEW=5
MAX_ATTEMPTS=3

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
```

## 🐛 Troubleshooting

### Microphone Not Working
- Check browser permissions
- Ensure HTTPS in production
- Verify media constraints

### API Key Errors
- Verify API keys in .env
- Check API quotas and billing
- Ensure APIs are enabled

### Database Connection Issues
- Verify MongoDB URI
- Check MongoDB Atlas IP whitelist
- Ensure network connectivity

### Audio Transcription Fails
- Check audio file format
- Verify AssemblyAI API key
- Check audio quality

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [JWT Authentication](https://jwt.io/)
- [Google Gemini API](https://ai.google.dev/)
- [AssemblyAI Docs](https://www.assemblyai.com/docs)
- [Murf AI Docs](https://murf.ai/developers)

## 📞 Support & Contributing

For issues and contributions, please open a GitHub issue or pull request.

## 📄 License

This project is licensed under the MIT License.

## 🎉 Future Enhancements

- [ ] Video recording with webcam
- [ ] Resume upload for custom questions
- [ ] PDF report export
- [ ] Leaderboard system
- [ ] Multi-language support
- [ ] Real-time typing transcript
- [ ] Advanced analytics dashboard
- [ ] Interview scheduling
- [ ] Community features
- [ ] Mobile app (React Native)

## 👨‍💼 Project Metadata

- **Project Type**: Full-Stack Web Application
- **Use Case**: Interview Preparation Platform
- **Suitable For**: Internship/Final Year Project Viva
- **Deployment Ready**: Yes
- **Production Grade**: Yes
- **Maintenance**: Active

---

**Built with ❤️ for aspiring developers and job seekers**
