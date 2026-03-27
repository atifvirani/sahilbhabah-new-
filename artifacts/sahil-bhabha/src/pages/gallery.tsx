import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFilteredPosts } from "@/hooks/use-filtered-posts";
import { PostModal } from "@/components/shared/PostModal";
import { EmptyState } from "@/components/shared/EmptyState";
import type { Post, GetPostsCategory } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";
import { PlayCircle, ZoomIn } from "lucide-react";

const FILTERS: { id: GetPostsCategory; label: string }[] = [
  { id: "all", label: "सभी" },
  { id: "events", label: "कार्यक्रम" },
  { id: "social_work", label: "सेवा" },
  { id: "campaign", label: "अभियान" },
];

const ASPECT_CYCLE = ["aspect-[3/4]", "aspect-[4/3]", "aspect-square", "aspect-[3/4]", "aspect-[16/9]", "aspect-square"];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<GetPostsCategory>("all");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const { posts, isLoading } = useFilteredPosts({ category: activeFilter });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">गैलरी</h1>
        <div className="w-20 h-1.5 bg-primary rounded-full mx-auto mb-8" />

        <div className="flex flex-wrap items-center justify-center gap-3">
          {FILTERS.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={cn(
                "px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-200",
                activeFilter === filter.id
                  ? "bg-primary text-white shadow-lg shadow-primary/30 scale-105"
                  : "bg-white border-2 border-border text-muted-foreground hover:border-primary hover:text-primary"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className={`bg-muted animate-pulse rounded-2xl w-full break-inside-avoid ${ASPECT_CYCLE[i % ASPECT_CYCLE.length]}`}
            />
          ))}
        </div>
      ) : posts.length > 0 ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          <AnimatePresence>
            {posts.map((post, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
                key={post.id}
                className="break-inside-avoid relative group rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
                onClick={() => setSelectedPost(post)}
              >
                <div className={`w-full ${ASPECT_CYCLE[i % ASPECT_CYCLE.length]} overflow-hidden`}>
                  <img
                    src={post.imageUrl}
                    alt={post.caption || "Gallery item"}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                  <div className="flex justify-between items-start">
                    {post.mediaType === "video" && (
                      <PlayCircle className="w-8 h-8 text-white drop-shadow-lg" />
                    )}
                    <div className="ml-auto bg-white/20 backdrop-blur-sm p-2 rounded-full">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div>
                    <p className="text-white font-semibold line-clamp-2 text-sm leading-relaxed drop-shadow">
                      {post.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <EmptyState message="इस श्रेणी में कोई तस्वीरें नहीं हैं" />
      )}

      <AnimatePresence>
        {selectedPost && (
          <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
