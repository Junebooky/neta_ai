const supabaseMock = {
  from: jest.fn().mockReturnThis(),
  select: jest.fn().mockReturnThis(),
  insert: jest.fn().mockReturnThis(),
  eq: jest.fn().mockReturnThis(),
  single: jest.fn(), // This will be specifically mocked in tests
  order: jest.fn().mockReturnThis(),
};

// To allow chaining like supabase.from('users').select('*')
// and then specific mockResolvedValue for single() or insert()
// e.g., supabaseMock.single.mockResolvedValue({ data: user, error: null });
// e.g., supabaseMock.insert.mockResolvedValue({ data: [newUser], error: null });

module.exports = supabaseMock;
