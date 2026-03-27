import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Save, Loader2 } from "lucide-react";

export function SettingsManager() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchSettings();
  }, []);

  async function fetchSettings() {
    const { data, error } = await supabase.from('site_settings').select('*');
    if (!error && data) {
      const formatted = data.reduce((acc, row) => ({ ...acc, [row.key]: row.value }), {});
      setSettings(formatted);
    }
    setLoading(false);
  }

  async function saveSettings() {
    setSaving(true);
    setMessage("");
    
    // Upsert all keys
    const updates = Object.entries(settings).map(([key, value]) => ({ key, value }));
    const { error } = await supabase.from('site_settings').upsert(updates);
    
    if (error) setMessage("Error saving: " + error.message);
    else setMessage("Settings saved successfully!");
    
    setSaving(false);
    setTimeout(() => setMessage(""), 3000);
  }

  const handleChange = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const predefinedKeys = [
    { key: "hero_title", label: "Hero Title", type: "text" },
    { key: "hero_subtitle", label: "Hero Subtitle", type: "textarea" },
    { key: "whatsapp_number", label: "WhatsApp Number", type: "text" },
    { key: "instagram_link", label: "Instagram Link", type: "text" },
    { key: "hero_image_url", label: "Hero Image URL", type: "text" },
    { key: "banner_image_url", label: "Banner Image URL", type: "text" }
  ];

  if (loading) return <div className="text-zinc-500 font-bold">Loading Settings...</div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div>
        <h2 className="text-2xl font-bold mb-2">Site Settings</h2>
        <p className="text-zinc-400 font-medium">Update the dynamic strings and image references across the entire website instantly.</p>
      </div>

      <div className="grid gap-6">
        {predefinedKeys.map(({ key, label, type }) => (
          <div key={key} className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800">
            <label className="block text-sm font-bold text-primary mb-2 uppercase tracking-wider">{label}</label>
            <p className="text-xs text-zinc-500 mb-4 font-mono">{key}</p>
            {type === 'textarea' ? (
              <textarea 
                value={settings[key] || ""}
                onChange={e => handleChange(key, e.target.value)}
                className="w-full h-32 px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-primary transition-colors resize-none"
              />
            ) : (
              <input 
                type="text" 
                value={settings[key] || ""}
                onChange={e => handleChange(key, e.target.value)}
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-primary transition-colors"
              />
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-4 pt-6 border-t border-zinc-800">
        <button 
          onClick={saveSettings}
          disabled={saving}
          className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
          Save Changes
        </button>
        {message && (
          <span className={`font-bold ${message.includes('Error') ? 'text-red-500' : 'text-green-500'}`}>
            {message}
          </span>
        )}
      </div>
    </div>
  );
}
