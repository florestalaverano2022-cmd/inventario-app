// src/supabase.js
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://iiuzpersxcdjtwudvwqo.supabase.co'
const SUPABASE_KEY = 'sb_publishable_N08vXlS4q7uMUSy5IBp7bw_vuwCDDom'  // ← tu key completa

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)