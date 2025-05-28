const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '../.env' }); // Ensure .env is loaded from the backend directory

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Supabase URL or Anon Key is missing. Check your .env file.");
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

module.exports = supabase;
