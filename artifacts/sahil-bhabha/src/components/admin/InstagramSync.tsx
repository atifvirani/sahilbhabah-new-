import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Instagram, RefreshCw, CheckCircle, XCircle, Loader2, Image, Film, FileText } from "lucide-react";

type SyncResult = { synced: number; skipped: number; errors: string[] };

export function InstagramSync() {
  const [token, setToken] = useState("");
  const [syncing, setSyncing] = useState<"posts" | "gallery" | "reels" | null>(null);
  const [results, setResults] = useState<Record<string, SyncResult | null>>({});
  const [preview, setPreview] = useState<any[]>([]);
  const [previewing, setPreviewing] = useState(false);

  async function fetchInstagramMedia(accessToken: string) {
    const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
    const url = `https://graph.instagram.com/me/media?fields=${fields}&limit=50&access_token=${accessToken}`;
    const res = await fetch(url);
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error?.message || "Instagram API error");
    }
    const data = await res.json();
    return data.data || [];
  }

  async function loadPreview() {
    const savedToken = (await supabase.from("site_settings").select("value").eq("key", "instagram_access_token").single()).data?.value;
    const activeToken = token || savedToken;
    if (!activeToken) return alert("Please enter your Instagram Access Token first.");

    setPreviewing(true);
    try {
      const media = await fetchInstagramMedia(activeToken);
      setPreview(media.slice(0, 9));
    } catch (e: any) {
      alert("Error: " + e.message);
    } finally {
      setPreviewing(false);
    }
  }

  async function saveToken() {
    if (!token) return alert("Please enter an access token.");
    await supabase.from("site_settings").upsert({ key: "instagram_access_token", value: token }, { onConflict: "key" });
    alert("✅ Instagram token saved!");
  }

  async function syncPosts() {
    const savedToken = (await supabase.from("site_settings").select("value").eq("key", "instagram_access_token").single()).data?.value;
    const activeToken = token || savedToken;
    if (!activeToken) return alert("Enter Instagram Access Token first.");

    setSyncing("posts");
    const result: SyncResult = { synced: 0, skipped: 0, errors: [] };

    try {
      const media = await fetchInstagramMedia(activeToken);
      const photoPosts = media.filter((m: any) => m.media_type === "IMAGE" || m.media_type === "CAROUSEL_ALBUM");

      for (const item of photoPosts) {
        const caption = item.caption || "";
        let category = "general";
        if (caption.includes("कार्यक्रम") || caption.includes("रैली")) category = "कार्यक्रम";
        else if (caption.includes("सेवा") || caption.includes("मदद")) category = "सेवा";
        else if (caption.includes("अभियान") || caption.includes("बैठक")) category = "अभियान";

        const { error } = await supabase.from("posts").upsert({
          title: caption.split("\n")[0]?.substring(0, 80) || "Instagram Update",
          content: caption,
          category,
          image_url: item.media_url,
          link: item.permalink,
          posted_at: item.timestamp,
          instagram_id: item.id,
        }, { onConflict: "instagram_id" });

        if (error) result.errors.push(error.message);
        else result.synced++;
      }
    } catch (e: any) {
      result.errors.push(e.message);
    }

    setResults(r => ({ ...r, posts: result }));
    setSyncing(null);
  }

  async function syncGallery() {
    const savedToken = (await supabase.from("site_settings").select("value").eq("key", "instagram_access_token").single()).data?.value;
    const activeToken = token || savedToken;
    if (!activeToken) return alert("Enter Instagram Access Token first.");

    setSyncing("gallery");
    const result: SyncResult = { synced: 0, skipped: 0, errors: [] };

    try {
      const media = await fetchInstagramMedia(activeToken);
      const images = media.filter((m: any) => m.media_type === "IMAGE" || m.media_type === "CAROUSEL_ALBUM");

      for (const item of images) {
        const { error } = await supabase.from("gallery").upsert({
          title: item.caption?.split("\n")[0]?.substring(0, 60) || "Gallery Image",
          caption: item.caption || "",
          image_url: item.media_url,
          source: "instagram",
          instagram_id: item.id,
          permalink: item.permalink,
          posted_at: item.timestamp,
        }, { onConflict: "instagram_id" });

        if (error) result.errors.push(error.message);
        else result.synced++;
      }
    } catch (e: any) {
      result.errors.push(e.message);
    }

    setResults(r => ({ ...r, gallery: result }));
    setSyncing(null);
  }

  async function syncReels() {
    const savedToken = (await supabase.from("site_settings").select("value").eq("key", "instagram_access_token").single()).data?.value;
    const activeToken = token || savedToken;
    if (!activeToken) return alert("Enter Instagram Access Token first.");

    setSyncing("reels");
    const result: SyncResult = { synced: 0, skipped: 0, errors: [] };

    try {
      const media = await fetchInstagramMedia(activeToken);
      const videos = media.filter((m: any) => m.media_type === "VIDEO");

      for (const item of videos) {
        const { error } = await supabase.from("reels").upsert({
          title: item.caption?.split("\n")[0]?.substring(0, 80) || "Instagram Reel",
          caption: item.caption || "",
          video_url: item.media_url,
          thumbnail_url: item.thumbnail_url || item.media_url,
          source: "instagram",
          instagram_id: item.id,
          permalink: item.permalink,
          posted_at: item.timestamp,
        }, { onConflict: "instagram_id" });

        if (error) result.errors.push(error.message);
        else result.synced++;
      }
    } catch (e: any) {
      result.errors.push(e.message);
    }

    setResults(r => ({ ...r, reels: result }));
    setSyncing(null);
  }

  const SyncButton = ({ type, label, icon: Icon, onSync }: any) => (
    <div className="bg-zinc-950 rounded-2xl border border-zinc-800 p-6 flex flex-col gap-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 rounded-xl bg-primary/10">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h3 className="font-bold text-white text-lg">{label}</h3>
          <p className="text-zinc-500 text-sm">Auto-import from Instagram</p>
        </div>
      </div>

      {results[type] && (
        <div className={`p-4 rounded-xl text-sm font-medium ${results[type]!.errors.length > 0 ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
          {results[type]!.errors.length === 0
            ? <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> {results[type]!.synced} items synced successfully!</div>
            : <div className="flex items-center gap-2"><XCircle className="w-4 h-4" /> {results[type]!.synced} synced, {results[type]!.errors.length} failed</div>
          }
        </div>
      )}

      <button
        onClick={onSync}
        disabled={syncing !== null}
        className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all disabled:opacity-50"
      >
        {syncing === type ? <Loader2 className="w-5 h-5 animate-spin" /> : <RefreshCw className="w-5 h-5" />}
        {syncing === type ? "Syncing..." : `Sync ${label}`}
      </button>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div>
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
          <Instagram className="w-7 h-7 text-pink-500" /> Instagram Auto-Sync
        </h2>
        <p className="text-zinc-400 font-medium">Automatically import posts, gallery images, and reels from Instagram into your CMS.</p>
      </div>

      {/* Token Setup */}
      <div className="bg-gradient-to-br from-pink-500/10 to-purple-500/10 border border-pink-500/20 rounded-2xl p-6 space-y-4">
        <h3 className="font-bold text-white text-lg">🔑 Instagram Access Token</h3>
        <p className="text-zinc-400 text-sm">Get your long-lived token from <a href="https://developers.facebook.com/tools/explorer/" target="_blank" rel="noreferrer" className="text-primary underline">Meta Graph API Explorer</a>. Required for all sync operations.</p>
        <div className="flex gap-3">
          <input
            type="password"
            value={token}
            onChange={e => setToken(e.target.value)}
            placeholder="Paste Instagram Access Token..."
            className="flex-1 px-4 py-3 bg-zinc-950 border border-zinc-700 rounded-xl text-white focus:outline-none focus:border-primary transition-colors"
          />
          <button onClick={saveToken} className="px-5 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors whitespace-nowrap">
            Save Token
          </button>
        </div>

        <button
          onClick={loadPreview}
          disabled={previewing}
          className="flex items-center gap-2 text-sm font-bold text-zinc-300 hover:text-white transition-colors"
        >
          {previewing ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
          Preview recent Instagram posts
        </button>

        {preview.length > 0 && (
          <div className="grid grid-cols-3 gap-3 mt-4">
            {preview.map((item: any) => (
              <div key={item.id} className="aspect-square rounded-xl overflow-hidden bg-zinc-900 relative">
                {item.media_type === "VIDEO"
                  ? <div className="w-full h-full flex items-center justify-center bg-zinc-800"><Film className="w-8 h-8 text-zinc-500" /></div>
                  : <img src={item.media_url} alt={item.caption?.substring(0, 20)} className="w-full h-full object-cover" />
                }
                <span className="absolute bottom-1 right-1 text-xs px-1.5 py-0.5 rounded-md font-bold bg-black/70 text-white">{item.media_type === "VIDEO" ? "🎬" : "🖼"}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sync Buttons */}
      <div className="flex justify-between items-center mt-8">
        <h3 className="text-xl font-bold text-white">Synchronization Hub</h3>
        <button
          onClick={async () => {
            await syncPosts();
            await syncGallery();
            await syncReels();
          }}
          disabled={syncing !== null}
          className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {syncing !== null ? <Loader2 className="w-5 h-5 animate-spin" /> : <RefreshCw className="w-5 h-5" />}
          Sync All Data
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        <SyncButton type="posts" label="Posts to CMS" icon={FileText} onSync={syncPosts} />
        <SyncButton type="gallery" label="Images to Gallery" icon={Image} onSync={syncGallery} />
        <SyncButton type="reels" label="Reels to Videos" icon={Film} onSync={syncReels} />
      </div>
    </div>
  );
}
