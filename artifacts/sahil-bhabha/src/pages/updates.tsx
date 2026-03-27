import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFilteredPosts } from "@/hooks/use-filtered-posts";
import { PostCard } from "@/components/shared/PostCard";
import { PostModal } from "@/components/shared/PostModal";
import { EmptyState } from "@/components/shared/EmptyState";
import type { Post, GetPostsCategory } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";

const FILTERS: { id: GetPostsCategory; label: string }[] = [
  { id: "all", label: "सभी" },
  { id: "photos", label: "फ़ोटो" },
  { id: "videos", label: "वीडियो" },
  { id: "campaign", label: "अभियान" },
  { id: "events", label: "कार्यक्रम" },
];

export default function Updates() {
  const [activeFilter, setActiveFilter] = useState<GetPostsCategory>("all");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  
  const { posts, isLoading } = useFilteredPosts({ category: activeFilter });

  return (
    <div className="min-h-screen orange-warm-bg">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 page-enter">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">ताज़ा अपडेट्स</h1>
        <div className="w-20 h-1.5 bg-primary rounded-full mb-8" />
        
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-3">
          {FILTERS.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={cn(
                "btn-glow px-5 py-2 rounded-full font-bold text-sm transition-all",
                activeFilter === filter.id
                  ? "bg-primary text-white shadow-md shadow-primary/30"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-[4/5] bg-muted animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : posts.length > 0 ? (
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {posts.map(post => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={post.id}
                className="card-lift"
              >
                <PostCard post={post} onClick={() => setSelectedPost(post)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <EmptyState message="कोई अपडेट्स नहीं मिले" />
      )}

      <AnimatePresence>
        {selectedPost && (
          <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
        )}
      </AnimatePresence>
    </div>
    </div>
  );
}
