import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://dmnmwkhewgajsabwzgph.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRtbm13a2hld2dhanNhYnd6Z3BoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0NzE4ODksImV4cCI6MjA5MzA0Nzg4OX0.JBpwky4xgBeybaiqqjbX6W4BFyFgh6T9B6tWYSw_Pmg"

export const supabase = createClient(supabaseUrl, supabaseKey)