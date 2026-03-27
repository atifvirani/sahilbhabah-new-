import type { Post } from "@workspace/api-client-react";
import { formatHindiDate } from "@/lib/utils";
import { PlayCircle, Image as ImageIcon } from "lucide-react";

interface PostCardProps {
  post: Post;
  onClick: () => void;
}

export function PostCard({ post, onClick }: PostCardProps) {
  return (
    <div 
      onClick={onClick}
      className="group cursor-pointer bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
    >
      <div className="relative aspect-square overflow-hidden bg-muted shrink-0">
        <img 
          src={post.imageUrl} 
          alt="Post thumbnail" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white">
          {post.mediaType === "video" ? <PlayCircle className="w-5 h-5" /> : <ImageIcon className="w-5 h-5" />}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs font-bold text-primary mb-2 tracking-wide">
          {formatHindiDate(post.postedAt)}
        </p>
        <p className="text-foreground font-medium line-clamp-3 text-sm flex-1 leading-relaxed">
          {post.caption || "सोशल मीडिया अपडेट..."}
        </p>
      </div>
    </div>
  );
}
