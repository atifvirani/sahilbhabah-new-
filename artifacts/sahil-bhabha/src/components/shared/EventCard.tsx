import type { Post } from "@workspace/api-client-react";
import { formatHindiDate } from "@/lib/utils";
import { Calendar, MapPin } from "lucide-react";

interface EventCardProps {
  post: Post;
  onClick: () => void;
}

export function EventCard({ post, onClick }: EventCardProps) {
  // Extracting a pseudo-title from the caption (first line)
  const title = post.caption ? post.caption.split('\n')[0] : "आगामी कार्यक्रम";
  const desc = post.caption ? post.caption.split('\n').slice(1).join(' ') : "";

  return (
    <div 
      onClick={onClick}
      className="group cursor-pointer bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 flex flex-col sm:flex-row h-full"
    >
      <div className="sm:w-2/5 relative overflow-hidden bg-muted aspect-[4/3] sm:aspect-auto">
        <img 
          src={post.imageUrl} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent sm:hidden" />
      </div>
      
      <div className="p-6 sm:w-3/5 flex flex-col justify-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold w-fit mb-4">
          <Calendar className="w-3.5 h-3.5" />
          {formatHindiDate(post.postedAt)}
        </div>
        
        <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2 leading-tight">
          {title}
        </h3>
        
        <p className="text-muted-foreground text-sm font-medium line-clamp-2 mb-6">
          {desc || "कार्यक्रम की अधिक जानकारी के लिए क्लिक करें।"}
        </p>

        <div className="mt-auto flex items-center text-sm font-bold text-primary group-hover:text-accent transition-colors gap-2">
          पूरी जानकारी देखें
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </div>
  );
}
