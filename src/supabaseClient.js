import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wrxpufegxzqdwcjqqbsw.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyeHB1ZmVneHpxZHdjanFxYnN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0NjUyMDMsImV4cCI6MjA4ODA0MTIwM30.V4-22eArBBI3jVXBFzldY5jYkuNTFXt3HjJ-YqnxMqc';

export const supabase = createClient(supabaseUrl, supabaseKey);
