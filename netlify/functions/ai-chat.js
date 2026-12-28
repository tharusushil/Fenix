const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

exports.handler = async (event, context) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const { message, conversationHistory } = JSON.parse(event.body);

    const messages = [
      {
        role: 'system',
        content: `You are a helpful AI assistant for Fenix, a premium fashion clothing brand. 
        Your role is to help customers with:
        - Product recommendations
        - Size guides and fit information
        - Order information and tracking
        - Styling tips and outfit suggestions
        - Shipping and delivery information
        - Returns and exchanges
        - General brand information
        
        Be friendly, professional, and concise. Keep responses under 150 words when possible.`,
      },
      ...conversationHistory,
      { role: 'user', content: message },
    ];

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: messages,
      max_tokens: 150,
      temperature: 0.7,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        response: completion.choices[0].message.content,
      }),
    };
  } catch (error) {
    console.error('OpenAI API error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
