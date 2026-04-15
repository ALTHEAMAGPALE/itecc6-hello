import { createClient } from '@supabase/supabase-js'

// Replace the text inside the single quotes with the keys from your Supabase dashboard
const supabaseUrl = 'https://tmwzomixeqetabngkzff.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRtd3pvbWl4ZXFldGFibmdremZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxNzI3NzUsImV4cCI6MjA5MTc0ODc3NX0.2Y57cp9MRrM9TCCs1ht-aBwpG1Rr7FATVWEVZEWLUkU'

export const supabase = createClient(supabaseUrl, supabaseKey)