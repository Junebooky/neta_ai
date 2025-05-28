const request = require('supertest');
const app = require('../index'); // Adjust path as necessary
const supabase = require('../utils/supabaseClient');
const openai = require('../utils/openaiClient');
// authMiddleware is automatically mocked due to its location in __mocks__

// Ensure JWT_SECRET is set for any token generation/verification not fully mocked
// (authMiddleware mock bypasses actual token verification for these tests)
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'test_jwt_secret_key_for_chat_tests';
}

describe('Chat API', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  // Test Suite: POST /api/chat/send
  describe('POST /api/chat/send', () => {
    const mockUserId = 'test-user-id'; // Same as in authMiddleware mock
    const mockUserMessage = 'Hello AI';
    const mockAiResponse = 'Hello User!';

    it('should send a message successfully and store it', async () => {
      openai.chat.completions.create.mockResolvedValue({
        choices: [{ message: { content: mockAiResponse } }],
      });
      supabase.from('chat_messages').insert.mockResolvedValue({ data: [{}], error: null });

      const res = await request(app)
        .post('/api/chat/send')
        // .set('Authorization', 'Bearer dummy-token') // Not needed if authMiddleware is effectively mocked
        .send({ message: mockUserMessage });

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveProperty('ai_response', mockAiResponse);
      expect(openai.chat.completions.create).toHaveBeenCalledWith(
        expect.objectContaining({
          messages: expect.arrayContaining([
            expect.objectContaining({ role: 'user', content: mockUserMessage }),
          ]),
        })
      );
      expect(supabase.from('chat_messages').insert).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({
            user_id: mockUserId,
            user_message: mockUserMessage,
            ai_response: mockAiResponse,
          }),
        ])
      );
    });

    it('should return 500 if OpenAI API fails', async () => {
      openai.chat.completions.create.mockRejectedValue(new Error('OpenAI API Error'));

      const res = await request(app)
        .post('/api/chat/send')
        .send({ message: mockUserMessage });

      expect(res.statusCode).toEqual(500);
      expect(res.body).toHaveProperty('error', 'Internal server error.');
    });
    
    it('should return 500 if OpenAI API does not return a valid response', async () => {
      openai.chat.completions.create.mockResolvedValue({ choices: [{ message: { content: null } }] }); // No content

      const res = await request(app)
        .post('/api/chat/send')
        .send({ message: mockUserMessage });
      
      expect(res.statusCode).toEqual(500);
      expect(res.body).toHaveProperty('error', 'Error getting response from AI.');
    });


    it('should return 500 if Supabase fails to save the message', async () => {
      openai.chat.completions.create.mockResolvedValue({
        choices: [{ message: { content: mockAiResponse } }],
      });
      supabase.from('chat_messages').insert.mockResolvedValue({ data: null, error: new Error('Supabase DB Error') });

      const res = await request(app)
        .post('/api/chat/send')
        .send({ message: mockUserMessage });

      expect(res.statusCode).toEqual(500);
      expect(res.body).toHaveProperty('error', 'Error storing chat message.');
    });
    
    it('should return 400 if message is missing', async () => {
      const res = await request(app)
        .post('/api/chat/send')
        .send({}); // Missing message

      expect(res.statusCode).toEqual(400);
      expect(res.body).toHaveProperty('error', 'User ID and message are required.'); // Message from route validation
    });

    // Test for auth middleware (requires more specific mocking if not globally mocked to pass)
    // For this example, we assume the global mock of authMiddleware works.
    // If you wanted to test the actual middleware logic, you'd unmock it for specific tests
    // and provide a real token or no token.
  });

  // Test Suite: GET /api/chat/history
  describe('GET /api/chat/history', () => {
    const mockUserId = 'test-user-id';
    const mockHistory = [
      { user_id: mockUserId, user_message: 'Msg1', ai_response: 'Resp1', created_at: new Date().toISOString() },
      { user_id: mockUserId, user_message: 'Msg2', ai_response: 'Resp2', created_at: new Date().toISOString() },
    ];

    it('should fetch chat history successfully', async () => {
      supabase.from('chat_messages').select().eq().order.mockResolvedValue({ data: mockHistory, error: null });

      const res = await request(app)
        .get('/api/chat/history');
        // .set('Authorization', 'Bearer dummy-token'); // Not needed with current mock setup

      expect(res.statusCode).toEqual(200);
      expect(res.body).toEqual(mockHistory);
      expect(supabase.from('chat_messages').select).toHaveBeenCalledWith('user_message, ai_response, created_at');
      expect(supabase.from('chat_messages').eq).toHaveBeenCalledWith('user_id', mockUserId);
    });

    it('should return 500 if Supabase fails to fetch history', async () => {
      supabase.from('chat_messages').select().eq().order.mockResolvedValue({ data: null, error: new Error('Supabase DB Error') });

      const res = await request(app)
        .get('/api/chat/history');

      expect(res.statusCode).toEqual(500);
      expect(res.body).toHaveProperty('error', 'Error fetching chat history.');
    });
  });
});
