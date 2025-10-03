// api/categorize.js
import { Configuration, OpenAIApi } from "openai";

// Load your API key from environment variables (hidden from public)
const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

export default async function (req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { todoText } = req.body;

  try {
    const response = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that categorizes a user's to-do item. Respond with only a single word from these categories: 'Work', 'Personal', 'Shopping', 'Household', 'Health', or 'General'. If none fit, use 'General'."
        },
        {
          role: "user",
          content: todoText,
        },
      ],
      temperature: 0.2,
      max_tokens: 10,
    });

    const category = response.data.choices[0].message.content.trim();
    res.status(200).json({ category: category });

  } catch (error) {
    console.error("OpenAI API error:", error.response ? error.response.data : error.message);
    res.status(500).json({ message: "An error occurred with the AI service." });
  }
}