import { createClient } from "@supabase/supabase-js";

export const supabase = createClient("https://yvdjyzuybubfxkqhtmoj.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl2ZGp5enV5YnViZnhrcWh0bW9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDg1MTE5OTksImV4cCI6MjA2NDA4Nzk5OX0.BhJ8xNOmymSwUPr9z8jfIr6RERCNys_AFyDueeC4VQs")