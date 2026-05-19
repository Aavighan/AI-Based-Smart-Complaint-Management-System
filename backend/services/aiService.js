const OpenAI = require('openai');

const analyzeWithOpenRouter = async (title, description, category) => {
  const openai = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,
    // Add default headers for OpenRouter
    defaultHeaders: {
      'HTTP-Referer': 'http://localhost:5173', // Your frontend URL
      'X-Title': 'Smart Complaint System',
    }
  });

  const prompt = `
  Analyze the following complaint and provide a structured JSON response.
  Do not include markdown blocks like \`\`\`json, just return raw valid JSON.
  
  Complaint Title: ${title}
  Complaint Description: ${description}
  Category: ${category}
  
  Provide the response in EXACTLY this JSON format:
  {
    "priority": "High" | "Medium" | "Low",
    "department": "Name of the recommended department",
    "summary": "A concise 1-sentence summary of the issue",
    "autoResponse": "A professional automatic acknowledgement message for the user"
  }
  `;

  try {
    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.5-flash',
      messages: [
        { role: 'system', content: 'You are an AI assistant that analyzes and categorizes complaints.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 1000
    });

    const content = completion.choices[0].message.content;
    let jsonString = content.trim();

    // Clean up potential markdown formatting if the model still includes it
    if (jsonString.startsWith('\`\`\`json')) {
      jsonString = jsonString.replace(/\`\`\`json/g, '').replace(/\`\`\`/g, '').trim();
    } else if (jsonString.startsWith('\`\`\`')) {
      jsonString = jsonString.replace(/\`\`\`/g, '').trim();
    }

    return JSON.parse(jsonString);
  } catch (error) {
    console.error('Error calling OpenRouter API:', error);
    throw new Error('Failed to communicate with AI service');
  }
};

module.exports = {
  analyzeWithOpenRouter
};
