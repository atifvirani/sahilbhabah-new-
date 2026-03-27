import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Upload, Trash2, Copy, Check } from "lucide-react";

export function MediaUploader() {
  const [files, setFiles] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);
  const [copiedKey, setCopiedKey] = useState("");

  useEffect(() => {
    fetchMedia();
  }, []);

  async function fetchMedia() {
    const { data, error } = await supabase.storage.from('media').list();
    if (data) {
      // Sort by created_at generic approximation (or just use the list)
      const visibleFiles = data.filter(f => f.name !== '.emptyFolderPlaceholder');
      setFiles(visibleFiles);
    } else if (error) {
      console.error(error);
    }
  }

  async function uploadFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;

    const { error } = await supabase.storage.from('media').upload(fileName, file);
    
    if (error) {
      alert("Error uploading: " + error.message);
    } else {
      await fetchMedia();
    }
    setUploading(false);
  }

  async function deleteFile(fileName: string) {
    if (!confirm("Are you sure you want to delete this image?")) return;
    
    await supabase.storage.from('media').remove([fileName]);
    await fetchMedia();
  }

  function getPublicUrl(fileName: string) {
    const { data } = supabase.storage.from('media').getPublicUrl(fileName);
    return data.publicUrl;
  }

  function copyUrl(fileName: string) {
    const url = getPublicUrl(fileName);
    navigator.clipboard.writeText(url);
    setCopiedKey(fileName);
    setTimeout(() => setCopiedKey(""), 2000);
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold mb-2">Media Library</h2>
          <p className="text-zinc-400 font-medium">Upload pictures and copy their URLs to paste into your Site Settings.</p>
        </div>
        
        <div>
          <input 
            type="file" 
            id="file-upload" 
            accept="image/*"
            className="hidden"
            onChange={uploadFile}
            disabled={uploading}
          />
          <label 
            htmlFor="file-upload"
            className="flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl cursor-pointer transition-colors"
          >
            <Upload className="w-5 h-5" />
            {uploading ? "Uploading..." : "Upload New Image"}
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {files.length === 0 && !uploading && (
          <p className="text-zinc-500 font-bold col-span-3 text-center py-12 border-2 border-dashed border-zinc-800 rounded-2xl">
            No media uploaded yet.
          </p>
        )}
        
        {files.map(file => {
          const url = getPublicUrl(file.name);
          return (
            <div key={file.name} className="group bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden relative">
              <div className="aspect-video bg-zinc-900 overflow-hidden relative">
                <img src={url} alt={file.name} className="w-full h-full object-cover" />
                
                {/* Overlay actions */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
                  <button 
                    onClick={() => copyUrl(file.name)}
                    className="p-3 bg-primary text-white rounded-full hover:scale-110 transition-transform"
                    title="Copy Public URL"
                  >
                    {copiedKey === file.name ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  </button>
                  <button 
                    onClick={() => deleteFile(file.name)}
                    className="p-3 bg-red-500 text-white rounded-full hover:scale-110 transition-transform"
                    title="Delete Image"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="p-4 truncate">
                <p className="text-sm font-medium text-zinc-400 truncate">{file.name}</p>
                <p className="text-xs text-zinc-600 mt-1">{(file.metadata?.size / 1024).toFixed(0)} KB</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
