import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Trash2, ExternalLink, Plus, Loader2, Image as ImageIcon, Upload } from "lucide-react";

type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  image_url: string;
  source: string;
  permalink?: string;
  posted_at: string;
};

export function GalleryManager() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState({ title: "", caption: "", image_url: "" });

  useEffect(() => { fetchGallery(); }, []);

  async function fetchGallery() {
    setLoading(true);
    const { data } = await supabase.from("gallery").select("*").order("posted_at", { ascending: false });
    if (data) setItems(data);
    setLoading(false);
  }

  async function deleteItem(id: string) {
    if (!confirm("Remove this image from the gallery?")) return;
    await supabase.from("gallery").delete().eq("id", id);
    fetchGallery();
  }

  async function addItem() {
    if (!newItem.image_url) return alert("Image URL is required");
    await supabase.from("gallery").insert([{ ...newItem, source: "manual" }]);
    setNewItem({ title: "", caption: "", image_url: "" });
    setShowAdd(false);
    fetchGallery();
  }

  async function uploadAndAdd(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);

    const ext = file.name.split(".").pop();
    const fileName = `gallery_${Date.now()}.${ext}`;
    const { error: uploadError } = await supabase.storage.from("media").upload(fileName, file);

    if (uploadError) {
      alert("Upload error: " + uploadError.message);
      setUploading(false);
      return;
    }

    const { data: { publicUrl } } = supabase.storage.from("media").getPublicUrl(fileName);
    await supabase.from("gallery").insert([{
      title: file.name.replace(/\.[^/.]+$/, ""),
      caption: "",
      image_url: publicUrl,
      source: "manual"
    }]);

    setUploading(false);
    fetchGallery();
  }

  if (loading) return <div className="text-zinc-500 font-bold py-8 text-center">Loading Gallery...</div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-3"><ImageIcon className="w-6 h-6 text-primary" /> Gallery Manager</h2>
          <p className="text-zinc-400 font-medium">Manage all gallery images (manual uploads + Instagram synced). Total: <span className="text-white font-bold">{items.length} images</span></p>
        </div>
        <div className="flex gap-3 flex-wrap">
          <label className="flex items-center gap-2 px-5 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl cursor-pointer transition-colors">
            <Upload className="w-4 h-4" />
            {uploading ? <span className="flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Uploading...</span> : "Quick Upload"}
            <input type="file" accept="image/*" className="hidden" onChange={uploadAndAdd} disabled={uploading} />
          </label>
          <button onClick={() => setShowAdd(!showAdd)} className="flex items-center gap-2 px-5 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors">
            <Plus className="w-4 h-4" /> Add via URL
          </button>
        </div>
      </div>

      {showAdd && (
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-4">
          <h3 className="font-bold text-white text-lg">Add Gallery Image</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text" placeholder="Title"
              value={newItem.title} onChange={e => setNewItem({ ...newItem, title: e.target.value })}
              className="px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-primary"
            />
            <input
              type="text" placeholder="Image URL *"
              value={newItem.image_url} onChange={e => setNewItem({ ...newItem, image_url: e.target.value })}
              className="px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-primary"
            />
            <textarea
              placeholder="Caption / Description"
              value={newItem.caption} onChange={e => setNewItem({ ...newItem, caption: e.target.value })}
              className="px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-primary md:col-span-2 resize-none h-24"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setShowAdd(false)} className="px-5 py-2 text-zinc-400 hover:text-white font-bold">Cancel</button>
            <button onClick={addItem} className="px-6 py-2 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors">Add Image</button>
          </div>
        </div>
      )}

      {/* Masonry Grid */}
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {items.map(item => (
          <div key={item.id} className="break-inside-avoid group relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800">
            <img
              src={item.image_url}
              alt={item.title || "Gallery"}
              className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
              {item.caption && <p className="text-white text-xs font-medium line-clamp-2 mb-2">{item.caption}</p>}
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-1 rounded-full font-bold ${item.source === 'instagram' ? 'bg-pink-500/20 text-pink-400' : 'bg-primary/20 text-primary'}`}>
                  {item.source === 'instagram' ? '📷 Instagram' : '📁 Manual'}
                </span>
                <div className="ml-auto flex gap-2">
                  {item.permalink && (
                    <a href={item.permalink} target="_blank" rel="noreferrer" className="p-1.5 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">
                      <ExternalLink className="w-3.5 h-3.5 text-white" />
                    </a>
                  )}
                  <button onClick={() => deleteItem(item.id)} className="p-1.5 bg-red-500/20 hover:bg-red-500 rounded-lg transition-colors">
                    <Trash2 className="w-3.5 h-3.5 text-red-400 hover:text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="col-span-full text-center py-16 text-zinc-500 font-bold border-2 border-dashed border-zinc-800 rounded-2xl">
            No gallery images yet. Sync from Instagram or upload manually.
          </div>
        )}
      </div>
    </div>
  );
}
