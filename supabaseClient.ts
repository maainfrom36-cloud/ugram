
import { createClient } from '@supabase/supabase-js';

// Hardcoded credentials as requested for immediate implementation
const supabaseUrl = 'https://tqtjhwztktklalpostye.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxdGpod3p0a3RrbGFscG9zdHllIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzODk3MzAsImV4cCI6MjA3OTk2NTczMH0.UD8sGNda1v_hliJ235vcZwcokiKtFVI-rNCE9pUIgro';

export const supabase = createClient(supabaseUrl, supabaseKey);
