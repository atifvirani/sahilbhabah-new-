import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFilteredPosts } from "@/hooks/use-filtered-posts";
import { EventCard } from "@/components/shared/EventCard";
import { PostModal } from "@/components/shared/PostModal";
import { EmptyState } from "@/components/shared/EmptyState";
import type { Post } from "@workspace/api-client-react";

export default function Events() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  
  // Only fetch events
  const { posts, isLoading } = useFilteredPosts({ category: "events" });

  return (
    <div className="min-h-screen orange-warm-bg">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 page-enter">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">कार्यक्रम</h1>
        <div className="w-20 h-1.5 bg-primary rounded-full mb-6" />
        <p className="text-lg text-muted-foreground font-medium">
          युवा जोहार और अन्य प्रमुख आयोजनों की सूची।
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-64 bg-muted animate-pulse rounded-2xl w-full" />
          ))}
        </div>
      ) : posts.length > 0 ? (
        <div className="space-y-8">
          <AnimatePresence>
            {posts.map((post, i) => (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                key={post.id}
                className="card-lift"
              >
                <EventCard post={post} onClick={() => setSelectedPost(post)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <EmptyState message="कोई आगामी कार्यक्रम नहीं है" />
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
