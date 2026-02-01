
const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

// 1. Read .env manually
const envPath = path.join(__dirname, '.env');
const envContent = fs.readFileSync(envPath, 'utf8');

const env = {};
envContent.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) {
        env[key.trim()] = value.trim();
    }
});

const supabaseUrl = env.REACT_APP_SUPABASE_URL;
const supabaseKey = env.REACT_APP_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Error: Missing credentials in .env');
    process.exit(1);
}

console.log('Testing connection to:', supabaseUrl);

// 2. Initialize Supabase
const supabase = createClient(supabaseUrl, supabaseKey);

// 3. Test Connection
async function testConnection() {
    try {
        const { data, error } = await supabase.auth.getSession();
        if (error) {
            console.error('Connection failed:', error.message);
        } else {
            console.log('Connection successful! Supabase is reachable.');
        }
    } catch (err) {
        console.error('Unexpected error:', err.message);
    }
}

testConnection();
