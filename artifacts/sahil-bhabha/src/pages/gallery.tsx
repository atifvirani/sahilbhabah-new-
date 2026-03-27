import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFilteredPosts } from "@/hooks/use-filtered-posts";
import { PostModal } from "@/components/shared/PostModal";
import { EmptyState } from "@/components/shared/EmptyState";
import type { Post, GetPostsCategory } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";
import { PlayCircle } from "lucide-react";

const FILTERS: { id: GetPostsCategory; label: string }[] = [
  { id: "all", label: "सभी" },
  { id: "events", label: "कार्यक्रम" },
  { id: "social_work", label: "सेवा" },
  { id: "campaign", label: "अभियान" },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<GetPostsCategory>("all");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  
  const { posts, isLoading } = useFilteredPosts({ category: activeFilter });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">गैलरी</h1>
        <div className="w-20 h-1.5 bg-primary rounded-full mx-auto mb-8" />
        
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {FILTERS.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={cn(
                "px-6 py-2.5 rounded-full font-bold text-sm transition-all",
                activeFilter === filter.id
                  ? "bg-foreground text-white shadow-lg"
                  : "bg-white border-2 border-border text-muted-foreground hover:border-primary hover:text-primary"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`bg-muted animate-pulse rounded-2xl w-full ${i%2===0 ? 'h-64' : 'h-96'} break-inside-avoid`} />
          ))}
        </div>
      ) : posts.length > 0 ? (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence>
            {posts.map((post, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={post.id}
                className="break-inside-avoid relative group rounded-2xl overflow-hidden cursor-pointer"
                onClick={() => setSelectedPost(post)}
              >
                <img 
                  src={post.imageUrl} 
                  alt={post.caption || "Gallery item"} 
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  {post.mediaType === "video" && (
                    <PlayCircle className="w-10 h-10 text-white mb-auto" />
                  )}
                  <p className="text-white font-medium line-clamp-2 text-sm">
                    {post.caption}
                  </p>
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
