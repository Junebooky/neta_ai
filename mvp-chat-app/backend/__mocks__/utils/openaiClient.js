const openaiMock = {
  chat: {
    completions: {
      create: jest.fn(), // This will be specifically mocked in tests
                         // e.g., openaiMock.chat.completions.create.mockResolvedValue({ choices: [{ message: { content: "AI Response" } }] });
    },
  },
};

module.exports = openaiMock;
