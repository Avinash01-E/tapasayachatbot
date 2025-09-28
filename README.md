# Tapasya College AI Chatbot

An intelligent AI-powered chatbot for Tapasya College of Commerce and Management, built with Next.js and DeepSeek R1 API.

## Features

- 🤖 **Intelligent AI Responses** - Powered by DeepSeek R1 API for contextual understanding
- 📱 **Modern Chat Interface** - Beautiful, responsive design with real-time messaging
- 👤 **User Session Management** - Collects name and phone number for personalized experience
- 💰 **Branch-Specific Fee Information** - Dynamic fee structures based on location and course
- 🎓 **Comprehensive Course Information** - Details about all courses, admissions, and facilities
- 📍 **Multi-Branch Support** - Information for all Hyderabad and Bangalore campuses
- 🚫 **Topic Boundaries** - Stays focused only on college-related topics
- 💬 **Contextual Memory** - Remembers conversation context for better assistance

## Getting Started

### Prerequisites

- Node.js 18+ 
- DeepSeek API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tapasyachatbot
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env.local
```

4. Add your DeepSeek API key to `.env.local`:
```
DEEPSEEK_API_KEY=your_actual_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Configuration

### DeepSeek R1 API

The chatbot uses DeepSeek R1 API for intelligent responses. Get your API key from [DeepSeek Platform](https://platform.deepseek.com/api_keys).

## Features Overview

### Conversation Flow

1. **Welcome Message** - Greets users and asks for name
2. **Information Collection** - Collects phone number for follow-up
3. **Contextual Assistance** - Provides intelligent help based on user type (student/parent)

### Fee Structure

The chatbot includes comprehensive fee information for all branches:

**Hyderabad Branches:**
- Madhapur, Kukatpally, Lakdikapul, Narayanaguda, Dilsukhnagar, Secunderabad, Charminar

**Bangalore Branches:**
- KR Puram, Hulimavu, Chandapura, Yelahanka, Magadi

**Course Categories:**
- Intermediate (MEC, CEC)
- Degree (B.Com, BBA, B.Com Computers)
- BS Programs (Computer Science, Economics)
- Integrated (CA, CMA, CS, CLAT, ACCA, etc.)

### Supported Topics

- Course information and curriculum
- Admission process and requirements
- Fee structures and payment options
- Branch locations and facilities
- Placement records and career support
- Campus life and activities
- Scholarships and financial aid
- Contact information

## Project Structure

```
tapasyachatbot/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts      # Main chatbot API endpoint
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx           # App layout
│   │   └── page.tsx             # Main chat interface
├── chatbot-questions-examples.md # Example questions and guidelines
├── env.example                  # Environment variables template
└── package.json
```

## Customization

### Adding New Courses

Update the `COLLEGE_INFO.courses` object in `/src/app/api/chat/route.ts`:

```typescript
courses: {
  // Add new course categories here
  new_category: ["Course 1", "Course 2"]
}
```

### Modifying Fee Structures

Update the `FEE_STRUCTURES` object with new branches or courses:

```typescript
FEE_STRUCTURES = {
  hyderabad: {
    new_branch: {
      intermediate: { mec: 45000, cec: 42000 },
      // Add more courses
    }
  }
}
```

### Customizing AI Responses

Modify the `SYSTEM_PROMPT` in `/src/app/api/chat/route.ts` to change the AI's behavior and knowledge base.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your `DEEPSEEK_API_KEY` in Vercel environment variables
4. Deploy

### Other Platforms

Ensure you set the `DEEPSEEK_API_KEY` environment variable in your deployment platform.

## Usage Guidelines

### For Students
- Ask about courses, eligibility, and career prospects
- Get fee information for specific branches
- Learn about campus facilities and student life
- Understand admission requirements

### For Parents
- Get comprehensive information about courses and fees
- Learn about the college's achievements and placements
- Understand payment options and scholarships
- Get contact information for direct communication

## Technical Details

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI API**: DeepSeek R1 (deepseek-reasoner model)
- **Type Safety**: TypeScript

## Support

For technical support or questions about the chatbot:
- Email: info@tapasyaedu.com
- Phone: +91 888 555 6611 / +91 888 555 6622

## License

This project is proprietary to Tapasya College of Commerce and Management.