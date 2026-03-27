import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Film, Trash2, ExternalLink, Plus, Edit2, Save, X } from "lucide-react";

type Reel = {
  id: string;
  title: string;
  caption: string;
  video_url: string;
  thumbnail_url?: string;
  source: string;
  permalink?: string;
  posted_at: string;
};

export function ReelsManager() {
  const [reels, setReels] = useState<Reel[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [formData, setFormData] = useState({ title: "", caption: "", video_url: "", thumbnail_url: "", permalink: "" });

  useEffect(() => { fetchReels(); }, []);

  async function fetchReels() {
    setLoading(true);
    const { data } = await supabase.from("reels").select("*").order("posted_at", { ascending: false });
    if (data) setReels(data);
    setLoading(false);
  }

  async function deleteReel(id: string) {
    if (!confirm("Delete this reel?")) return;
    await supabase.from("reels").delete().eq("id", id);
    fetchReels();
  }

  async function saveReel() {
    if (!formData.video_url) return alert("Video URL is required");

    if (editingId && editingId !== "new") {
      await supabase.from("reels").update(formData).eq("id", editingId);
    } else {
      await supabase.from("reels").insert([{ ...formData, source: "manual" }]);
    }
    setEditingId(null);
    setShowAdd(false);
    setFormData({ title: "", caption: "", video_url: "", thumbnail_url: "", permalink: "" });
    fetchReels();
  }

  function startEdit(reel: Reel) {
    setEditingId(reel.id);
    setFormData({ title: reel.title, caption: reel.caption, video_url: reel.video_url, thumbnail_url: reel.thumbnail_url || "", permalink: reel.permalink || "" });
    setShowAdd(true);
  }

  if (loading) return <div className="text-zinc-500 font-bold py-8 text-center">Loading Reels...</div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-3"><Film className="w-6 h-6 text-primary" /> Reels & Videos</h2>
          <p className="text-zinc-400">Manage all video content. Sync from Instagram or add manually. Total: <span className="text-white font-bold">{reels.length} videos</span></p>
        </div>
        <button
          onClick={() => { setEditingId("new"); setShowAdd(true); setFormData({ title: "", caption: "", video_url: "", thumbnail_url: "", permalink: "" }); }}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-5 h-5" /> Add Video
        </button>
      </div>

      {showAdd && (
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-white text-lg">{editingId === "new" ? "Add New Video" : "Edit Video"}</h3>
            <button onClick={() => { setShowAdd(false); setEditingId(null); }}><X className="w-5 h-5 text-zinc-500 hover:text-white" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Title" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })}
              className="px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-primary" />
            <input type="text" placeholder="Video URL *" value={formData.video_url} onChange={e => setFormData({ ...formData, video_url: e.target.value })}
              className="px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-primary" />
            <input type="text" placeholder="Thumbnail URL (optional)" value={formData.thumbnail_url} onChange={e => setFormData({ ...formData, thumbnail_url: e.target.value })}
              className="px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-primary" />
            <input type="text" placeholder="External Link (optional)" value={formData.permalink} onChange={e => setFormData({ ...formData, permalink: e.target.value })}
              className="px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-primary" />
            <textarea placeholder="Caption / Description" value={formData.caption} onChange={e => setFormData({ ...formData, caption: e.target.value })}
              className="px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-primary md:col-span-2 h-24 resize-none" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => { setShowAdd(false); setEditingId(null); }} className="px-5 py-2 text-zinc-400 hover:text-white font-bold">Cancel</button>
            <button onClick={saveReel} className="flex items-center gap-2 px-6 py-2 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors">
              <Save className="w-4 h-4" /> Save
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reels.map(reel => (
          <div key={reel.id} className="group bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden">
            {/* Thumbnail / Video preview */}
            <div className="relative aspect-video bg-zinc-900 overflow-hidden">
              {reel.thumbnail_url ? (
                <img src={reel.thumbnail_url} alt={reel.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Film className="w-12 h-12 text-zinc-600" />
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <div className="w-0 h-0 border-l-[20px] border-l-white border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent ml-2" />
                </div>
              </div>
              <span className={`absolute top-3 right-3 text-xs px-2 py-1 rounded-full font-bold ${reel.source === 'instagram' ? 'bg-pink-500/80 text-white' : 'bg-primary/80 text-white'}`}>
                {reel.source === 'instagram' ? '📷 Instagram' : '📁 Manual'}
              </span>
            </div>

            <div className="p-5">
              <h3 className="font-bold text-white text-base line-clamp-2 mb-1">{reel.title || "Untitled Reel"}</h3>
              {reel.caption && <p className="text-zinc-400 text-sm line-clamp-2 mb-4">{reel.caption}</p>}

              <div className="flex items-center gap-2 pt-3 border-t border-zinc-800">
                <button onClick={() => startEdit(reel)} className="flex-1 py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg flex items-center justify-center gap-2 font-bold transition-colors text-sm">
                  <Edit2 className="w-4 h-4" /> Edit
                </button>
                {reel.permalink && (
                  <a href={reel.permalink} target="_blank" rel="noreferrer" className="py-2 px-3 bg-zinc-900 hover:bg-zinc-800 rounded-lg transition-colors">
                    <ExternalLink className="w-4 h-4 text-zinc-400" />
                  </a>
                )}
                <button onClick={() => deleteReel(reel.id)} className="py-2 px-3 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {reels.length === 0 && (
          <div className="col-span-3 text-center py-16 text-zinc-500 font-bold border-2 border-dashed border-zinc-800 rounded-2xl">
            No reels yet. Sync from Instagram or add a video manually.
          </div>
        )}
      </div>
    </div>
  );
}
