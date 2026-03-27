import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export function useSiteSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSettings() {
      const { data, error } = await supabase.from('site_settings').select('*');
      if (!error && data) {
        const formatted = data.reduce((acc, row) => ({ ...acc, [row.key]: row.value }), {});
        setSettings(formatted);
      }
      setLoading(false);
    }
    fetchSettings();
  }, []);

  return { settings, loading };
}
