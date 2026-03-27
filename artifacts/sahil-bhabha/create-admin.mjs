import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zscvhhqpaeexqdhmeoyv.supabase.co";
const serviceRoleKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpzY3ZoaHFwYWVleHFkaG1lb3l2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NDYwNjQ5NSwiZXhwIjoyMDkwMTgyNDk1fQ.xm07vE1dgfSvCUiZ9kpVKXRDVS4EwntESRJ4kQ8r9io";

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function main() {
  const email = "admin@sahilbhabha.in";
  const password = "AdminPassword123!";

  console.log(`Creating user: ${email}...`);

  const { data, error } = await supabase.auth.admin.createUser({
    email: email,
    password: password,
    email_confirm: true, // Bypass email verification!
  });

  if (error) {
    if (error.message.includes("already exist")) {
      console.log("Admin user already exists!");
    } else {
      console.error("Failed to create admin:", error.message);
    }
  } else {
    console.log("Admin user created successfully!");
  }
}

main();
