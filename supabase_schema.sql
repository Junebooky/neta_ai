-- Enable the uuid-ossp extension for uuid_generate_v4()
CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA extensions;

-- 1. Users Table
CREATE TABLE public.users (
  id UUID PRIMARY KEY DEFAULT extensions.uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Enable Row Level Security for users table
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read their own data.
-- Supabase handles public insert (signup) via service key; direct insert by users is not typically allowed.
CREATE POLICY "Users can read their own data"
ON public.users
FOR SELECT
USING (auth.uid() = id);


-- 2. Chat Messages Table
CREATE TABLE public.chat_messages (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE, -- Add ON DELETE CASCADE for data integrity
  user_message TEXT,
  ai_response TEXT,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  conversation_id UUID NULL
);

-- Enable Row Level Security for chat_messages table
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Policy: Users can insert their own messages.
CREATE POLICY "Users can insert their own chat messages"
ON public.chat_messages
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Policy: Users can read their own messages.
CREATE POLICY "Users can read their own chat messages"
ON public.chat_messages
FOR SELECT
USING (auth.uid() = user_id);

-- Optional: Add an index on user_id for faster history lookups in chat_messages
CREATE INDEX IF NOT EXISTS idx_chat_messages_user_id ON public.chat_messages(user_id);

-- Optional: Add an index on conversation_id if it will be frequently queried
CREATE INDEX IF NOT EXISTS idx_chat_messages_conversation_id ON public.chat_messages(conversation_id);

-- Grant usage on schema extensions to postgres and anon roles (often needed for uuid-ossp)
-- This might already be configured in a default Supabase setup, but good to be explicit.
GRANT USAGE ON SCHEMA extensions TO postgres;
GRANT USAGE ON SCHEMA extensions TO anon;
GRANT USAGE ON SCHEMA extensions TO authenticated;
GRANT USAGE ON SCHEMA extensions TO service_role;

-- Note: Default privileges on new tables in public schema usually allow authenticated roles to SELECT, INSERT, UPDATE, DELETE.
-- The RLS policies above will restrict this access further.
-- For the 'users' table, 'anon' role (unauthenticated users) should not have SELECT access by default if RLS is enabled and no 'anon' specific policy is made.
-- Supabase's auth system (GoTrue) manages user creation with elevated privileges (service_role).
-- The policies ensure that once a user is authenticated, they can only access data as permitted.
