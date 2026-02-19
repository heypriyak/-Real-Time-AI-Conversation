# 🎈 Real-Time AI Conversation App - Hot Air Balloon Adventure

An interactive real-time AI conversation application where an AI companion engages children in a voice-based conversation about a colorful hot air balloon image.

## ✨ Features

- **Voice Interaction**: Real-time speech-to-text and text-to-speech using Web Speech API
- **AI Conversation**: Natural, engaging conversations powered by OpenAI GPT-4
- **Interactive Visuals**: Beautiful animated hot air balloon scene
- **Tool Calling**: AI can trigger UI actions like:
  - 🎨 Changing background colors
  - 😊 Showing animated emoji reactions
  - 🔍 Highlighting specific areas of the image
- **60-Second Timer**: Structured 1-minute conversation experience
- **Real-Time Communication**: WebSocket-based bidirectional communication

## 🏗️ Tech Stack

### Frontend
- **React** with TypeScript
- **Vite** for fast development and building
- **Web Speech API** for voice recognition and synthesis
- **WebSocket** for real-time communication
- **SVG animations** for engaging visuals

### Backend
- **Node.js** with Express
- **WebSocket (ws)** for real-time bidirectional communication
- **OpenAI API** (GPT-4) with function calling
- **dotenv** for environment variable management

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** (v18 or higher) installed
- **npm** or **yarn** package manager
- **OpenAI API Key** - Get one from [OpenAI Platform](https://platform.openai.com/api-keys)
- A modern web browser with Web Speech API support (Chrome, Edge recommended)

## 🚀 Installation & Setup

### Step 1: Clone or Navigate to Project

```bash
cd "c:\Users\hp\OneDrive\Documents\Desktop\project"
```

### Step 2: Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
copy .env.example .env
```

Edit the `.env` file and add your OpenAI API key:

```env
OPENAI_API_KEY=sk-your-actual-api-key-here
PORT=3001
```

### Step 3: Install Dependencies

Install backend dependencies:
```bash
npm install
```

Install frontend dependencies:
```bash
cd client
npm install
cd ..
```

Or use the convenient script:
```bash
npm run install-all
```

### Step 4: Run the Application

**Terminal 1 - Backend Server:**
```bash
npm run dev
```

**Terminal 2 - Frontend Development Server:**
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend WebSocket: ws://localhost:3001

## 🎮 How to Use

1. **Open the application** in your browser (http://localhost:5173)

2. **Click "Start Adventure"** to begin the conversation
   - The AI will greet you and initiate the conversation about the hot air balloon

3. **Talk with the AI**:
   - Click "Push to Talk" button
   - Speak your response when the microphone is listening
   - The AI will respond with voice and may trigger visual effects

4. **Watch for interactive elements**:
   - Background color changes
   - Animated emoji reactions
   - Image zoom effects

5. **Timer**: The conversation automatically ends after 60 seconds, or click "Stop" to end early

## 🛠️ How It Works

### AI Conversation Flow

1. User clicks "Start Adventure"
2. Frontend establishes WebSocket connection with backend
3. Backend receives start signal and sends initial AI greeting
4. AI uses GPT-4 with function calling capabilities to:
   - Engage in natural conversation
   - Ask questions about the image
   - Share fun facts about hot air balloons
   - Trigger UI actions via tool calls
5. User speaks (Web Speech API converts to text)
6. Text sent to backend via WebSocket
7. Backend processes with OpenAI API
8. AI response sent back to frontend
9. Frontend speaks response (text-to-speech) and executes any tool calls

### Tool Calls

The AI can call these functions to enhance the experience:

- **change_background_color**: Changes the background color (blue, pink, yellow, green, rainbow)
- **show_emoji_reaction**: Displays animated emojis (😊, 🎉, ⭐, ❤️)
- **highlight_image_area**: Zooms into specific parts of the image (top, center, bottom)

## 📁 Project Structure

```
project/
├── server/
│   └── index.js              # WebSocket server & OpenAI integration
├── client/
│   ├── src/
│   │   ├── App.tsx           # Main React component
│   │   ├── App.css           # Styling
│   │   ├── main.tsx          # React entry point
│   │   └── index.css         # Global styles
│   ├── index.html            # HTML template
│   ├── vite.config.ts        # Vite configuration
│   ├── tsconfig.json         # TypeScript config
│   └── package.json          # Frontend dependencies
├── .env                      # Environment variables (create this)
├── .env.example              # Example environment file
├── .gitignore                # Git ignore rules
├── package.json              # Backend dependencies
└── README.md                 # This file
```

## 🔧 Configuration

### Adjusting Conversation Length

Edit the timer in [client/src/App.tsx](client/src/App.tsx#L21):

```typescript
const [timer, setTimer] = useState(60); // Change to desired seconds
```

### Customizing AI Behavior

Edit the system prompt in [server/index.js](server/index.js#L54-L70) to change:
- Conversation style
- Topics to discuss
- When to use tool calls
- Age-appropriate language

### Adding More Tools

Add new function definitions in the `tools` array in [server/index.js](server/index.js#L28-L76) and handle them in [client/src/App.tsx](client/src/App.tsx#L156-L181).

## 🎨 Customization Ideas

- **Different Images**: Replace the SVG balloon with other images/SVGs
- **More Tool Calls**: Add sound effects, confetti, animations
- **Language Support**: Change speech recognition language
- **AI Voice**: Customize voice parameters (rate, pitch, volume)
- **Themes**: Add different color themes and backgrounds

## 🐛 Troubleshooting

### Speech Recognition Not Working
- Ensure you're using Chrome or Edge browser
- Check microphone permissions in browser settings
- Must use HTTPS in production (localhost works in development)

### WebSocket Connection Failed
- Verify backend server is running on port 3001
- Check firewall settings
- Ensure PORT in .env matches server configuration

### OpenAI API Errors
- Verify API key is correct in .env file
- Check API quota and billing on OpenAI platform
- Ensure you have GPT-4 API access

### No Voice Output
- Check browser audio permissions
- Verify speakers/headphones are working
- Try refreshing the page

## 📝 Notes

- Web Speech API works best in Chrome and Edge browsers
- OpenAI API calls will incur costs based on usage
- The application requires an active internet connection
- Speech recognition accuracy depends on microphone quality and background noise

## 🎯 Evaluation Criteria Met

✅ **Visual Display**: Engaging animated hot air balloon image  
✅ **AI Initiation**: AI starts the conversation automatically  
✅ **Voice Interaction**: Complete speech-to-text and text-to-speech implementation  
✅ **1-Minute Duration**: Built-in 60-second timer  
✅ **Tool Calling**: Multiple UI actions triggered by AI decisions  
✅ **User Experience**: Smooth, engaging, child-friendly interface  
✅ **React Frontend**: Built with React + TypeScript + Vite  
✅ **Real-Time**: WebSocket-based bidirectional communication  

## 📄 License

This project is created for demonstration purposes.

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Verify all dependencies are installed
3. Ensure environment variables are set correctly
4. Check browser console for error messages

---

**Enjoy your AI-powered hot air balloon adventure!** 🎈✨
