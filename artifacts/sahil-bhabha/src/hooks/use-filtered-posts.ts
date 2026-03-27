import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useMemo } from "react";
import type { Post } from "@workspace/api-client-react";

/** Map a Hindi or transliterated category to a canonical slug */
function mapCategory(raw: string | null | undefined): string {
  if (!raw) return "general";
  const c = raw.toLowerCase().trim();
  if (c === "कार्यक्रम" || c === "events") return "events";
  if (c === "सेवा" || c === "social_work") return "social_work";
  if (c === "अभियान" || c === "campaign") return "campaign";
  return c || "general";
}

/** Safely extract a display caption — never returns undefined */
function safeCaption(caption?: string | null, content?: string | null, title?: string | null): string {
  return caption?.trim() || content?.trim() || title?.trim() || "";
}

/** Safely extract an image URL. Reels may have a thumbnail, fallback to a placeholder */
function safeImageUrl(primary?: string | null, fallback?: string | null): string {
  if (primary && (primary.startsWith("http") || primary.startsWith("/"))) return primary;
  if (fallback && (fallback.startsWith("http") || fallback.startsWith("/"))) return fallback;
  return "/images/sahil-bhabha-banner.jpeg"; // site-level fallback
}

export type UIDisplayPost = Post & { link?: string };

export function useFilteredPosts(
  options?: { category?: "all" | "events" | "social_work" | "campaign" | "photos" | "videos" | string; limit?: number }
) {
  const { data: dbPosts, isLoading, error } = useQuery({
    queryKey: ["supabase-all-content"],
    queryFn: async (): Promise<UIDisplayPost[]> => {
      // Fetch all three tables in parallel
      const [postsRes, galleryRes, reelsRes] = await Promise.all([
        supabase.from("posts").select("*").order("posted_at", { ascending: false }),
        supabase.from("gallery").select("*").order("posted_at", { ascending: false }),
        supabase.from("reels").select("*").order("posted_at", { ascending: false }),
      ]);

      // Surface errors clearly
      if (postsRes.error) throw new Error(`Posts: ${postsRes.error.message}`);
      if (galleryRes.error) throw new Error(`Gallery: ${galleryRes.error.message}`);
      if (reelsRes.error) throw new Error(`Reels: ${reelsRes.error.message}`);

      const mappedPosts: UIDisplayPost[] = (postsRes.data ?? []).map((p: any) => ({
        id:        String(p.id),
        title:     p.title ?? "",
        content:   p.content ?? "",
        caption:   safeCaption(p.content, p.title),
        category:  mapCategory(p.category),
        imageUrl:  safeImageUrl(p.image_url),
        mediaType: "photo" as const,
        postedAt:  p.posted_at ?? p.created_at ?? new Date().toISOString(),
        createdAt: p.created_at ?? p.posted_at ?? new Date().toISOString(),
        link:      p.link ?? null,
      }));

      const mappedGallery: UIDisplayPost[] = (galleryRes.data ?? []).map((p: any) => ({
        id:        String(p.id),
        title:     p.title ?? "",
        content:   p.caption ?? "",
        caption:   safeCaption(p.caption, p.title),
        category:  mapCategory(p.category) || "general",
        imageUrl:  safeImageUrl(p.image_url, p.thumbnail_url),
        mediaType: "photo" as const,
        postedAt:  p.posted_at ?? p.created_at ?? new Date().toISOString(),
        createdAt: p.created_at ?? p.posted_at ?? new Date().toISOString(),
        link:      p.permalink ?? null,
      }));

      const mappedReels: UIDisplayPost[] = (reelsRes.data ?? []).map((p: any) => ({
        id:        String(p.id),
        title:     p.title ?? "",
        content:   p.caption ?? "",
        caption:   safeCaption(p.caption, p.title),
        category:  mapCategory(p.category) || "general",
        imageUrl:  safeImageUrl(p.thumbnail_url, p.video_url),
        mediaType: "video" as const,
        postedAt:  p.posted_at ?? p.created_at ?? new Date().toISOString(),
        createdAt: p.created_at ?? p.posted_at ?? new Date().toISOString(),
        link:      p.permalink ?? null,
      }));

      return [...mappedPosts, ...mappedGallery, ...mappedReels];
    },
    // staleTime set globally in App.tsx QueryClient
  });

  const filteredPosts = useMemo(() => {
    const base: UIDisplayPost[] = Array.isArray(dbPosts) ? [...dbPosts] : [];

    // Always sort newest first
    base.sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());

    const cat = options?.category;
    let result = base;

    if (cat === "photos") {
      result = base.filter((p) => p.mediaType === "photo");
    } else if (cat === "videos") {
      result = base.filter((p) => p.mediaType === "video");
    } else if (cat && cat !== "all") {
      result = base.filter((p) => p.category === cat);
    }

    return options?.limit ? result.slice(0, options.limit) : result;
  }, [dbPosts, options?.category, options?.limit]);

  return { posts: filteredPosts, isLoading, error };
}
