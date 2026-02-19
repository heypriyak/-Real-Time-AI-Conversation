import { useState, useEffect, useRef } from 'react';
import './App.css';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState('#f0f8ff');
  const [emojiReactions, setEmojiReactions] = useState<string[]>([]);
  const [imageZoom, setImageZoom] = useState('center');
  const [conversationStarted, setConversationStarted] = useState(false);
  const [timer, setTimer] = useState(60);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const wsRef = useRef<WebSocket | null>(null);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  // Initialize WebSocket connection
  useEffect(() => {
    const ws = new WebSocket('ws://localhost:3001');
    
    ws.onopen = () => {
      console.log('Connected to server');
      setIsConnected(true);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      if (data.type === 'ai_response') {
        if (data.text) {
          setMessages(prev => [...prev, { role: 'assistant', content: data.text }]);
          speakText(data.text);
        }
      }

      if (data.type === 'tool_call') {
        handleToolCall(data.function, data.arguments);
      }

      if (data.type === 'error') {
        console.error('Error from server:', data.message);
      }
    };

    ws.onclose = () => {
      console.log('Disconnected from server');
      setIsConnected(false);
    };

    wsRef.current = ws;
    synthRef.current = window.speechSynthesis;

    return () => {
      ws.close();
    };
  }, []);

  // Timer countdown
  useEffect(() => {
    if (conversationStarted && timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else if (timer === 0) {
      stopConversation();
    }
  }, [conversationStarted, timer]);

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        console.log('User said:', transcript);
        setMessages(prev => [...prev, { role: 'user', content: transcript }]);
        
        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
          wsRef.current.send(JSON.stringify({
            type: 'user_message',
            text: transcript
          }));
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const startConversation = () => {
    setConversationStarted(true);
    setTimer(60);
    
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        type: 'start_conversation'
      }));
    }
  };

  const stopConversation = () => {
    setConversationStarted(false);
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  };

  const startListening = () => {
    if (recognitionRef.current && !isListening && !isSpeaking) {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const speakText = (text: string) => {
    if (synthRef.current && text) {
      synthRef.current.cancel(); // Cancel any ongoing speech
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      utterance.volume = 1;
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      
      synthRef.current.speak(utterance);
    }
  };

  const handleToolCall = (functionName: string, args: any) => {
    console.log('Tool call:', functionName, args);
    
    switch (functionName) {
      case 'change_background_color':
        const colorMap: { [key: string]: string } = {
          blue: '#e3f2fd',
          pink: '#fce4ec',
          yellow: '#fff9c4',
          green: '#e8f5e9',
          rainbow: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 50%, #c2e9fb 100%)'
        };
        const color = colorMap[args.color.toLowerCase()] || args.color;
        setBackgroundColor(color);
        break;
      
      case 'show_emoji_reaction':
        setEmojiReactions(prev => [...prev, args.emoji]);
        setTimeout(() => {
          setEmojiReactions(prev => prev.slice(1));
        }, 3000);
        break;
      
      case 'highlight_image_area':
        setImageZoom(args.area);
        setTimeout(() => setImageZoom('center'), 3000);
        break;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1>🎈 Hot Air Balloon Adventure 🎈</h1>
        {conversationStarted && (
          <div className="timer">Time: {formatTime(timer)}</div>
        )}
      </div>

      <div className="main-content">
        <div 
          className="image-section"
          style={{ 
            background: backgroundColor.includes('gradient') ? backgroundColor : 'transparent',
            backgroundColor: !backgroundColor.includes('gradient') ? backgroundColor : 'transparent'
          }}
        >
          <div className={`image-container zoom-${imageZoom}`}>
            <svg viewBox="0 0 800 600" className="balloon-image">
              {/* Sky background */}
              <defs>
                <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#87CEEB', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#E0F6FF', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <rect width="800" height="600" fill="url(#skyGradient)" />
              
              {/* Sun */}
              <circle cx="650" cy="100" r="60" fill="#FFD700" opacity="0.8" />
              
              {/* Clouds */}
              <ellipse cx="150" cy="120" rx="60" ry="30" fill="white" opacity="0.7" />
              <ellipse cx="180" cy="110" rx="50" ry="25" fill="white" opacity="0.7" />
              <ellipse cx="500" cy="150" rx="70" ry="35" fill="white" opacity="0.7" />
              
              {/* Mountains */}
              <polygon points="0,500 200,300 400,500" fill="#8B7355" />
              <polygon points="300,500 500,250 700,500" fill="#A0826D" />
              <polygon points="600,500 750,350 800,500" fill="#8B7355" />
              
              {/* Mountain snow caps */}
              <polygon points="500,250 450,320 550,320" fill="white" />
              
              {/* Hot air balloon */}
              <g className="balloon" transform="translate(0, 0)">
                {/* Balloon envelope */}
                <ellipse cx="400" cy="200" rx="120" ry="140" fill="#FF6B9D" />
                <ellipse cx="360" cy="200" rx="50" ry="140" fill="#FF1744" />
                <ellipse cx="440" cy="200" rx="50" ry="140" fill="#F50057" />
                <path d="M 280 200 Q 400 160 520 200" stroke="#C51162" strokeWidth="3" fill="none" />
                <path d="M 280 240 Q 400 200 520 240" stroke="#C51162" strokeWidth="3" fill="none" />
                
                {/* Basket */}
                <rect x="370" y="360" width="60" height="50" fill="#8B4513" stroke="#654321" strokeWidth="2" />
                <line x1="375" y1="360" x2="375" y2="410" stroke="#654321" strokeWidth="1" />
                <line x1="390" y1="360" x2="390" y2="410" stroke="#654321" strokeWidth="1" />
                <line x1="405" y1="360" x2="405" y2="410" stroke="#654321" strokeWidth="1" />
                <line x1="420" y1="360" x2="420" y2="410" stroke="#654321" strokeWidth="1" />
                
                {/* Ropes */}
                <line x1="350" y1="340" x2="375" y2="360" stroke="#654321" strokeWidth="2" />
                <line x1="450" y1="340" x2="425" y2="360" stroke="#654321" strokeWidth="2" />
                <line x1="320" y1="280" x2="375" y2="360" stroke="#654321" strokeWidth="1.5" />
                <line x1="480" y1="280" x2="425" y2="360" stroke="#654321" strokeWidth="1.5" />
              </g>
              
              {/* Birds */}
              <path d="M 100 200 Q 110 195 120 200" stroke="#333" strokeWidth="2" fill="none" />
              <path d="M 120 200 Q 130 195 140 200" stroke="#333" strokeWidth="2" fill="none" />
              <path d="M 600 180 Q 610 175 620 180" stroke="#333" strokeWidth="2" fill="none" />
            </svg>
          </div>

          {/* Emoji reactions */}
          {emojiReactions.map((emoji, index) => (
            <div key={index} className="emoji-reaction" style={{ left: `${Math.random() * 80 + 10}%` }}>
              {emoji}
            </div>
          ))}
        </div>

        <div className="conversation-section">
          <div className="messages">
            {messages.length === 0 && !conversationStarted && (
              <div className="welcome-message">
                <p>👋 Hi there! Click "Start Adventure" to begin our conversation about this amazing hot air balloon!</p>
              </div>
            )}
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.role}`}>
                <div className="message-avatar">
                  {msg.role === 'assistant' ? '🤖' : '👦'}
                </div>
                <div className="message-content">
                  {msg.content}
                </div>
              </div>
            ))}
          </div>

          <div className="controls">
            {!conversationStarted ? (
              <button 
                className="start-btn"
                onClick={startConversation}
                disabled={!isConnected}
              >
                {isConnected ? '🚀 Start Adventure' : 'Connecting...'}
              </button>
            ) : (
              <>
                <button 
                  className={`listen-btn ${isListening ? 'listening' : ''} ${isSpeaking ? 'disabled' : ''}`}
                  onClick={startListening}
                  disabled={isListening || isSpeaking}
                >
                  {isListening ? '🎤 Listening...' : isSpeaking ? '🔊 AI Speaking...' : '🎤 Push to Talk'}
                </button>
                <button 
                  className="stop-btn"
                  onClick={stopConversation}
                >
                  ⏹️ Stop
                </button>
              </>
            )}
          </div>

          <div className="status">
            {isListening && <span className="status-indicator">🎤 Listening to you...</span>}
            {isSpeaking && <span className="status-indicator">🔊 AI is speaking...</span>}
            {!isListening && !isSpeaking && conversationStarted && (
              <span className="status-indicator">💬 Click "Push to Talk" to respond</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
