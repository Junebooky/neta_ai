const express = require('express');
const router = express.Router();
const supabase = require('../utils/supabaseClient');
const openai = require('../utils/openaiClient');
const authMiddleware = require('../middleware/authMiddleware');

// Apply JWT authentication middleware to all chat routes
router.use(authMiddleware);

// POST /api/chat/send - Send a message
router.post('/send', async (req, res) => {
  const { message } = req.body; // userId is now taken from req.user set by authMiddleware
  const userId = req.user.userId; // Extracted from JWT by authMiddleware

  if (!userId || !message) {
    return res.status(400).json({ error: 'User ID and message are required.' });
  }

  try {
    // 1. Get AI response from OpenAI
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful and friendly assistant. Keep your responses concise and positive." },
        { role: "user", content: message }
      ],
    });

    const aiResponse = completion.choices[0]?.message?.content?.trim();

    if (!aiResponse) {
      console.error('OpenAI API did not return a valid response.');
      return res.status(500).json({ error: 'Error getting response from AI.' });
    }

    // 2. Store user message and AI response in Supabase
    // Assumes a 'chat_messages' table with 'user_id', 'user_message', 'ai_response'
    // and an auto-generated 'timestamp' and 'id'
    const { data, error: insertError } = await supabase
      .from('chat_messages')
      .insert([
        { user_id: userId, user_message: message, ai_response: aiResponse }
      ]);

    if (insertError) {
      console.error('Supabase error inserting chat message:', insertError);
      return res.status(500).json({ error: 'Error storing chat message.' });
    }

    res.status(200).json({ ai_response: aiResponse });

  } catch (error) {
    console.error('Error in /send endpoint:', error);
    if (error.response && error.response.data) { // Axios-like error structure from OpenAI client
        console.error('OpenAI API Error:', error.response.data);
    }
    res.status(500).json({ error: 'Internal server error.' });
  }
});

// GET /api/chat/history - Get chat history for a user
router.get('/history', async (req, res) => {
  const userId = req.user.userId; // Extracted from JWT by authMiddleware

  if (!userId) {
    // This case should ideally be caught by authMiddleware if token is missing/invalid
    // but an explicit check here is good practice.
    return res.status(400).json({ error: 'User ID is required (from token).' });
  }

  try {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('user_message, ai_response, created_at') // 'created_at' is often the default timestamp column name
      .eq('user_id', userId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Supabase error fetching chat history:', error);
      return res.status(500).json({ error: 'Error fetching chat history.' });
    }

    res.status(200).json(data);

  } catch (error) {
    console.error('Error in /history endpoint:', error);
    res.status(500).json({ error: 'Internal server error.' });
  }
});

module.exports = router;
