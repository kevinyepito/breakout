import { createClient } from '@supabase/supabase-js' 
const supabaseUrl = "https://migehnefaibetkhjbdaw.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1pZ2VobmVmYWliZXRraGpiZGF3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ2MTA3MTYsImV4cCI6MjA4MDE4NjcxNn0.mutrYT2WfowfcmFUkhr5X5dVKOzKSYI9Ysr2QikLDPQ";

export const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;