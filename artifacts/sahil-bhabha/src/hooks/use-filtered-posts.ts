import { useGetPosts } from "@workspace/api-client-react";
import type { Post } from "@workspace/api-client-react";
import { useMemo } from "react";

// Local hook wrapper to handle client-side categorization nuances if needed
export function useFilteredPosts(
  options?: { category?: "all" | "events" | "social_work" | "campaign" | "photos" | "videos", limit?: number }
) {
  const { data: posts, isLoading, error } = useGetPosts({
    category: options?.category === "all" ? undefined : options?.category,
    limit: options?.limit
  });

  const filteredPosts = useMemo(() => {
    if (!posts) return [];
    let result = [...posts];

    // Optional client-side filtering for photos/videos if API doesn't fully support it yet
    if (options?.category === "photos") {
      result = result.filter(p => p.mediaType === "photo");
    } else if (options?.category === "videos") {
      result = result.filter(p => p.mediaType === "video");
    }

    return result;
  }, [posts, options?.category]);

  return { posts: filteredPosts, isLoading, error };
}
