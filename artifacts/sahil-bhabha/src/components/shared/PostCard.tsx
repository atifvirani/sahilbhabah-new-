import type { Post } from "@workspace/api-client-react";
import { formatHindiDate } from "@/lib/utils";
import { PlayCircle, Heart, Tag } from "lucide-react";

interface PostCardProps {
  post: Post;
  onClick: () => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  events: "कार्यक्रम",
  social_work: "सेवा कार्य",
  campaign: "अभियान",
  general: "सामान्य",
};

const CATEGORY_COLORS: Record<string, string> = {
  events: "bg-orange-500",
  social_work: "bg-green-600",
  campaign: "bg-blue-600",
  general: "bg-gray-600",
};

export function PostCard({ post, onClick }: PostCardProps) {
  const categoryLabel = CATEGORY_LABELS[post.category] ?? post.category;
  const categoryColor = CATEGORY_COLORS[post.category] ?? "bg-gray-600";

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full"
    >
      {/* Image + overlay */}
      <div className="relative aspect-square overflow-hidden bg-muted shrink-0">
        <img
          src={post.imageUrl}
          alt="Post thumbnail"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />

        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <p className="text-white text-xs font-medium line-clamp-3 leading-relaxed">
            {post.caption || "साहिल भाभा - बिलासपुर"}
          </p>
        </div>

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className={`${categoryColor} text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md`}>
            {categoryLabel}
          </span>
          {post.mediaType === "video" && (
            <div className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white">
              <PlayCircle className="w-4 h-4" />
            </div>
          )}
        </div>

        {/* Likes badge bottom-right */}
        {post.likes != null && post.likes > 0 && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Heart className="w-3 h-3 fill-red-400 text-red-400" />
            {post.likes.toLocaleString()}
          </div>
        )}
      </div>

      {/* Card footer */}
      <div className="px-4 py-3 border-t border-border/50 flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-primary tracking-wide">
            {formatHindiDate(post.postedAt)}
          </p>
        </div>
        <p className="text-xs text-muted-foreground font-medium line-clamp-2 leading-relaxed">
          {post.caption || "अपडेट"}
        </p>
      </div>
    </div>
  );
}
