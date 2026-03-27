import { FileX } from "lucide-react";

export function EmptyState({ message = "कोई जानकारी नहीं मिली" }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
        <FileX className="w-10 h-10 text-muted-foreground/50" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-2">{message}</h3>
      <p className="text-muted-foreground font-medium max-w-sm">
        वर्तमान में यहाँ दिखाने के लिए कोई सामग्री उपलब्ध नहीं है। कृपया बाद में पुनः प्रयास करें।
      </p>
    </div>
  );
}
