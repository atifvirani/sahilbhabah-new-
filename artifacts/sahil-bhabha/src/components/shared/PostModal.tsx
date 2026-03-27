import { X, Heart, Share2, Instagram, MessageCircle, Facebook, Twitter } from "lucide-react";
import type { Post } from "@workspace/api-client-react";
import { formatHindiDate } from "@/lib/utils";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface PostModalProps {
  post: Post;
  onClose: () => void;
}

export function PostModal({ post, onClose }: PostModalProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes ?? 0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "unset"; };
  }, []);

  const pageUrl = typeof window !== "undefined" ? window.location.origin : "";
  const shareText = encodeURIComponent((post.caption ?? "साहिल भाभा - बिलासपुर").slice(0, 200));
  const shareUrl = encodeURIComponent(`${pageUrl}`);

  const shareLinks = [
    {
      label: "WhatsApp",
      icon: <MessageCircle className="w-4 h-4" />,
      href: `https://wa.me/?text=${shareText}%20${shareUrl}`,
      color: "bg-green-500 hover:bg-green-600",
    },
    {
      label: "Facebook",
      icon: <Facebook className="w-4 h-4" />,
      href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}&quote=${shareText}`,
      color: "bg-blue-600 hover:bg-blue-700",
    },
    {
      label: "Twitter",
      icon: <Twitter className="w-4 h-4" />,
      href: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}&via=BhabhaSahil`,
      color: "bg-sky-500 hover:bg-sky-600",
    },
    {
      label: "Instagram",
      icon: <Instagram className="w-4 h-4" />,
      href: "https://instagram.com/sahil_bhabha_bjym",
      color: "bg-gradient-to-br from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600",
    },
  ];

  const handleLike = () => {
    setLiked(prev => !prev);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-5xl flex flex-col md:flex-row max-h-[90vh]"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/30 hover:bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Media Side */}
        <div className="w-full md:w-3/5 bg-black flex items-center justify-center relative min-h-[40vh] md:min-h-0">
          <img
            src={post.imageUrl}
            alt={post.caption || "Post view"}
            className="w-full h-full object-contain max-h-[60vh] md:max-h-full"
          />
          {post.mediaType === "video" && (
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full">
              वीडियो
            </div>
          )}
        </div>

        {/* Content Side */}
        <div className="w-full md:w-2/5 flex flex-col bg-white h-full max-h-[50vh] md:max-h-none overflow-y-auto">
          {/* Header */}
          <div className="p-6 border-b border-border flex items-center gap-4 shrink-0">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent p-0.5 shrink-0">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                <span className="text-primary font-bold text-sm">SB</span>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-foreground">साहिल भाभा</h3>
              <a
                href="https://instagram.com/sahil_bhabha_bjym"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted-foreground font-medium flex items-center gap-1 hover:text-primary transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                @sahil_bhabha_bjym
              </a>
            </div>
          </div>

          {/* Caption */}
          <div className="p-6 flex-1 overflow-y-auto whitespace-pre-wrap text-foreground/80 font-medium leading-relaxed text-sm">
            {post.caption || "कोई कैप्शन नहीं।"}
          </div>

          {/* Footer / Actions */}
          <div className="p-6 border-t border-border bg-gray-50 shrink-0 space-y-4">
            {/* Like row */}
            <div className="flex items-center justify-between">
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 font-bold transition-colors ${liked ? "text-red-500" : "text-foreground/60 hover:text-red-500"}`}
              >
                <Heart className={`w-5 h-5 transition-transform ${liked ? "fill-red-500 scale-110" : ""}`} />
                <span>{likeCount.toLocaleString()}</span>
              </button>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                {formatHindiDate(post.postedAt)}
              </p>
            </div>

            {/* Share buttons */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                  <Share2 className="w-3.5 h-3.5" /> शेयर करें
                </p>
                {(post as any).link && (
                  <a href={(post as any).link} target="_blank" rel="noreferrer" className="text-xs font-bold text-primary hover:text-primary/80 flex items-center gap-1">
                    <Instagram className="w-3.5 h-3.5" /> मूल पोस्ट देखें
                  </a>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {shareLinks.map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-white text-xs font-bold transition-all hover:-translate-y-0.5 ${link.color}`}
                  >
                    {link.icon}
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
