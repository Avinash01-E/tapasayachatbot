# DeepSeek API Setup Instructions

## Quick Setup

Your chatbot is currently working with a **smart fallback system** that provides intelligent responses even without the DeepSeek API. To enable full AI capabilities, follow these steps:

### Step 1: Get DeepSeek API Key

1. Go to: https://platform.deepseek.com/
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the API key (starts with `sk-`)

### Step 2: Add API Key to Environment

1. Open the `.env.local` file in your project root
2. Replace `your_deepseek_api_key_here` with your actual API key:

```env
DEEPSEEK_API_KEY=sk-your-actual-api-key-here
```

### Step 3: Restart the Server

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

## Current Status

✅ **Name & Phone Collection** - Working perfectly  
✅ **Branch-Specific Fees** - All branches configured  
✅ **Smart Fallback Responses** - Handles all college topics  
✅ **Session Management** - Remembers conversation context  
🔄 **DeepSeek AI Integration** - Requires API key  

## Fallback System Features

Even without the API key, your chatbot provides intelligent responses for:

- **Course Information**: CA, MEC, CEC, B.Com, BBA, etc.
- **Branch Details**: All Hyderabad and Bangalore locations
- **Admission Process**: Requirements and procedures
- **Fee Structures**: Branch-specific pricing
- **General Information**: About the college, achievements, etc.

## Testing Without API Key

You can test these queries right now:

1. "I want to know about CA course"
2. "What are your branches in Hyderabad?"
3. "Tell me about admission process"
4. "What courses do you offer?"
5. "CA fees in Madhapur branch"

## Benefits of Adding DeepSeek API

With the API key, you'll get:
- More natural, conversational responses
- Better context understanding
- Dynamic response generation
- Advanced question handling

The chatbot works great both ways! 🎉
