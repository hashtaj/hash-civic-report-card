
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseKey) {
    // Only warn in development to avoid crashing build if variables are missing nicely
    if (process.env.NODE_ENV === 'development') {
        console.warn('Missing Supabase Environment Variables');
    }
}

export const supabase = createClient(supabaseUrl, supabaseKey);
