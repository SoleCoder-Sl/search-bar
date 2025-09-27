# Perplexity AI Setup Instructions

## Perplexity AI Integration

Your chat interface now uses Perplexity AI for real-time, accurate responses! Here's how to set it up:

### Perplexity AI Setup

1. **Create a Perplexity account** at [perplexity.ai](https://perplexity.ai)
2. **Get your API key**:
   - Go to [console.perplexity.ai](https://console.perplexity.ai)
   - Sign up/Login with your account
   - Navigate to API Keys section
   - Create a new API key
3. **Update the code**:
   - Open `script.js`
   - Replace `pplx-your_perplexity_api_key_here` with your actual API key
   - Line 68: `'Authorization': 'Bearer YOUR_ACTUAL_PERPLEXITY_KEY'`

### Why Perplexity AI?

✅ **Real-time information** - Access to current web data
✅ **Accurate responses** - Citations and source verification
✅ **Fast responses** - Optimized for speed
✅ **Reliable API** - Stable and well-maintained
✅ **Cost-effective** - Competitive pricing

### Current Features:

✅ **Real-time API calls** to Perplexity AI
✅ **Web search capabilities** for current information
✅ **Error handling** with fallback responses
✅ **Loading states** with typing indicators
✅ **Input disabled** during API calls
✅ **Proper error messages** for users

### API Model Used:

- **Primary**: llama-3.1-sonar-small-128k-online (Perplexity's online model)
- **Fallback**: Mock responses when API is unavailable

### Testing:

1. Get your Perplexity API key
2. Update the code with your key
3. Open the chat interface
4. Type any message (try asking about current events!)
5. Watch the typing indicator
6. Get real-time AI responses with web search!

### Example Queries to Test:

- "What's the weather like today?"
- "Latest news about AI developments"
- "How to cook pasta"
- "Current stock prices"
- "Recent sports scores"

The chat will work even without API setup (using fallback responses), but you'll get much more accurate and up-to-date responses with Perplexity AI!
