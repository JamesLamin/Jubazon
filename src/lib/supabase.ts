import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://qsemhlthgmzqvthzbmpl.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImNlMTI2YmFiLWU5MzctNGJhNC1hODUzLTUwOWI1ODM5ODg0MiJ9.eyJwcm9qZWN0SWQiOiJxc2VtaGx0aGdtenF2dGh6Ym1wbCIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzYyODYzMTMzLCJleHAiOjIwNzgyMjMxMzMsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.n3f3Prc3-xFktlZkABAT9SL8EQbMXYFM2wrT_jBeIC8';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };