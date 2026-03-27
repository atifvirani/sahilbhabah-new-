import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zscvhhqpaeexqdhmeoyv.supabase.co";
const serviceRoleKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpzY3ZoaHFwYWVleHFkaG1lb3l2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NDYwNjQ5NSwiZXhwIjoyMDkwMTgyNDk1fQ.xm07vE1dgfSvCUiZ9kpVKXRDVS4EwntESRJ4kQ8r9io";

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function main() {
  console.log("Creating Media bucket...");
  const { data, error } = await supabase.storage.createBucket("media", {
    public: true,
    fileSizeLimit: 5242880, // 5MB limit
    allowedMimeTypes: ["image/png", "image/jpeg", "image/webp", "image/gif"],
  });

  if (error) {
    if (error.message.includes("already exists") || error.message.includes("duplicate key")) {
      console.log("Bucket 'media' already exists. Skipping.");
    } else {
      console.error("Error creating bucket:", error.message);
      process.exit(1);
    }
  } else {
    console.log("Bucket 'media' created successfully!");
  }
}

main();
