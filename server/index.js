import express from 'express';
import { WebSocketServer } from 'ws';
import { createServer } from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server });

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Define available tools for the AI
const tools = [
  {
    type: 'function',
    function: {
      name: 'change_background_color',
      description: 'Change the background color of the conversation area to make it more engaging',
      parameters: {
        type: 'object',
        properties: {
          color: {
            type: 'string',
            description: 'The color to change to (e.g., "blue", "pink", "rainbow")',
          },
        },
        required: ['color'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'show_emoji_reaction',
      description: 'Show an animated emoji reaction on the screen to express emotion',
      parameters: {
        type: 'object',
        properties: {
          emoji: {
            type: 'string',
            description: 'The emoji to show (e.g., "😊", "🎉", "⭐", "❤️")',
          },
        },
        required: ['emoji'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'highlight_image_area',
      description: 'Highlight or zoom into a specific part of the image to draw attention',
      parameters: {
        type: 'object',
        properties: {
          area: {
            type: 'string',
            description: 'The area to highlight (e.g., "center", "top", "bottom")',
          },
        },
        required: ['area'],
      },
    },
  },
];

// Store conversation history per connection
const conversations = new Map();

wss.on('connection', (ws) => {
  console.log('Client connected');
  const conversationId = Date.now().toString();
  
  // Initialize conversation with a system prompt
  conversations.set(conversationId, [
    {
      role: 'system',
      content: `You are a friendly, enthusiastic AI companion talking to a child about an image they're looking at. 
      The image shows a colorful hot air balloon flying over a beautiful landscape.
      
      Your goal is to have a natural, engaging 1-minute conversation about this image. 
      - Start by warmly greeting the child and introducing what you'll talk about
      - Ask open-ended questions about what they see and how it makes them feel
      - Share interesting facts about hot air balloons in a fun, age-appropriate way
      - Use the available tools (change_background_color, show_emoji_reaction, highlight_image_area) at least once to make the conversation more interactive
      - Keep responses short and conversational (2-3 sentences max)
      - Encourage the child's imagination and curiosity
      - After about 5-6 exchanges, naturally wrap up the conversation
      
      Be warm, encouraging, and make this an enjoyable learning experience!`
    }
  ]);

  ws.on('message', async (message) => {
    try {
      const data = JSON.parse(message);
      
      if (data.type === 'start_conversation') {
        // AI initiates the conversation
        const conversation = conversations.get(conversationId);
        
        const response = await openai.chat.completions.create({
          model: 'gpt-4-turbo-preview',
          messages: conversation,
          tools: tools,
          tool_choice: 'auto',
          max_tokens: 150,
        });

        const assistantMessage = response.choices[0].message;
        conversation.push(assistantMessage);

        // Handle tool calls
        if (assistantMessage.tool_calls) {
          for (const toolCall of assistantMessage.tool_calls) {
            const functionName = toolCall.function.name;
            const functionArgs = JSON.parse(toolCall.function.arguments);
            
            // Send tool call to frontend
            ws.send(JSON.stringify({
              type: 'tool_call',
              function: functionName,
              arguments: functionArgs
            }));

            // Add tool response to conversation
            conversation.push({
              role: 'tool',
              tool_call_id: toolCall.id,
              content: JSON.stringify({ success: true })
            });
          }
        }

        ws.send(JSON.stringify({
          type: 'ai_response',
          text: assistantMessage.content || '',
          conversationId: conversationId
        }));
      }

      if (data.type === 'user_message') {
        const conversation = conversations.get(conversationId);
        
        // Add user message to conversation
        conversation.push({
          role: 'user',
          content: data.text
        });

        // Get AI response
        const response = await openai.chat.completions.create({
          model: 'gpt-4-turbo-preview',
          messages: conversation,
          tools: tools,
          tool_choice: 'auto',
          max_tokens: 150,
        });

        const assistantMessage = response.choices[0].message;
        conversation.push(assistantMessage);

        // Handle tool calls
        if (assistantMessage.tool_calls) {
          for (const toolCall of assistantMessage.tool_calls) {
            const functionName = toolCall.function.name;
            const functionArgs = JSON.parse(toolCall.function.arguments);
            
            // Send tool call to frontend
            ws.send(JSON.stringify({
              type: 'tool_call',
              function: functionName,
              arguments: functionArgs
            }));

            // Add tool response to conversation
            conversation.push({
              role: 'tool',
              tool_call_id: toolCall.id,
              content: JSON.stringify({ success: true })
            });
          }
        }

        ws.send(JSON.stringify({
          type: 'ai_response',
          text: assistantMessage.content || '',
          conversationId: conversationId
        }));
      }
    } catch (error) {
      console.error('Error processing message:', error);
      ws.send(JSON.stringify({
        type: 'error',
        message: error.message
      }));
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
    conversations.delete(conversationId);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
