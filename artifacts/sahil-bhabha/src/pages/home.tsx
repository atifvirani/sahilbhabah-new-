import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Instagram, Users, Target, Activity } from "lucide-react";
import { useFilteredPosts } from "@/hooks/use-filtered-posts";
import { PostCard } from "@/components/shared/PostCard";
import { EventCard } from "@/components/shared/EventCard";
import { PostModal } from "@/components/shared/PostModal";
import type { Post } from "@workspace/api-client-react";

export default function Home() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  
  // Fetch latest 6 posts for horizontal strip
  const { posts: latestPosts, isLoading } = useFilteredPosts({ limit: 6 });
  
  // Fetch events for featured section
  const { posts: eventPosts } = useFilteredPosts({ category: "events", limit: 3 });

  return (
    <div className="w-full pb-20">
      {/* HERO SECTION */}
      <section className="relative w-full h-[85vh] min-h-[600px] flex items-center bg-foreground overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-sahil.png`} 
            alt="Sahil Bhabha Hero" 
            className="w-full h-full object-cover object-top opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              BJYM जिला सोशल मीडिया प्रभारी, बिलासपुर
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              युवा नेतृत्व,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-400">नई सोच</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 font-medium mb-10 max-w-xl leading-relaxed">
              बिलासपुर के युवाओं की आवाज़। विकास, सुशासन और जन सेवा के संकल्प के साथ एक नए छत्तीसगढ़ के निर्माण की ओर कदम।
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <Link 
                href="/jan-samvad" 
                className="px-8 py-4 rounded-full font-bold text-lg bg-primary text-white shadow-lg shadow-primary/30 hover:bg-accent hover:-translate-y-1 transition-all"
              >
                अभी जुड़ें
              </Link>
              <Link 
                href="/updates" 
                className="px-8 py-4 rounded-full font-bold text-lg bg-white/10 text-white backdrop-blur-md border border-white/20 hover:bg-white/20 hover:-translate-y-1 transition-all"
              >
                अपडेट देखें
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* LIVE UPDATE STRIP */}
      <section className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground flex items-center gap-3">
              ताज़ा अपडेट्स
              <span className="px-3 py-1 bg-red-100 text-red-600 text-xs font-bold rounded-full uppercase tracking-widest flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> Live
              </span>
            </h2>
            <p className="text-muted-foreground font-medium mt-2">सीधे इंस्टाग्राम से जुड़े रहें</p>
          </div>
          <Link href="/updates" className="hidden sm:flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors">
            सभी देखें <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="flex gap-4 overflow-hidden">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-72 sm:w-80 shrink-0 aspect-[4/5] bg-muted animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="flex overflow-x-auto gap-6 pb-8 -mb-8 snap-x snap-mandatory hide-scrollbar">
              {latestPosts.map(post => (
                <div key={post.id} className="snap-start shrink-0 w-72 sm:w-80">
                  <PostCard post={post} onClick={() => setSelectedPost(post)} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FEATURED WORK / EVENTS */}
      {eventPosts.length > 0 && (
        <section className="py-20 bg-muted/50 border-y border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">प्रमुख कार्यक्रम</h2>
              <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-6" />
              <p className="text-muted-foreground font-medium text-lg">
                बिलासपुर में आयोजित विभिन्न सामाजिक और राजनीतिक अभियानों की झलकियाँ।
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {eventPosts.slice(0, 2).map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <EventCard post={post} onClick={() => setSelectedPost(post)} />
                </motion.div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <Link 
                href="/events" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all"
              >
                सभी कार्यक्रम देखें
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ABOUT PREVIEW */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
            <div className="w-full md:w-1/2 relative">
              <div className="relative rounded-[2rem] overflow-hidden aspect-[3/4] shadow-2xl">
                <img 
                  src={`${import.meta.env.BASE_URL}images/about-sahil.png`} 
                  alt="Sahil Bhabha Portrait" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              {/* Decorative stats */}
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-border/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-foreground">10k+</p>
                    <p className="text-sm font-bold text-muted-foreground">युवा समर्थक</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2">
              <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
                साहिल <span className="text-primary">भाभा</span>
              </h2>
              <h3 className="text-xl font-bold text-muted-foreground mb-8">
                जिला सोशल मीडिया प्रभारी, BJYM बिलासपुर
              </h3>
              <p className="text-lg text-foreground/80 font-medium leading-relaxed mb-8">
                सी.एम.डी. पी.जी. कॉलेज और सेंट जेवियर्स हाई स्कूल के पूर्व छात्र, साहिल एक युवा और ऊर्जावान राजनेता हैं। वे 'युवा जोहार' जैसे कार्यक्रमों के माध्यम से बिलासपुर के युवाओं को डिजिटल और ज़मीनी स्तर पर सशक्त बनाने का कार्य कर रहे हैं।
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/about" 
                  className="px-8 py-4 rounded-full font-bold text-center bg-foreground text-white hover:bg-foreground/90 transition-colors"
                >
                  पूरा परिचय पढ़ें
                </Link>
                <a 
                  href="https://instagram.com/sahil_bhabha_bjym" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-8 py-4 rounded-full font-bold text-center border-2 border-border text-foreground hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2"
                >
                  <Instagram className="w-5 h-5" /> इंस्टाग्राम पर जुड़ें
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA JOIN */}
      <section className="relative py-24 bg-gradient-to-br from-primary to-accent overflow-hidden">
        {/* Background abstract shapes */}
        <div className="absolute inset-0 opacity-10">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,0 L100,0 L100,100 L0,100 Z" fill="url(#grid)" />
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
          </svg>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 leading-tight">
            आप भी बदलाव का <br/>हिस्सा बनें
          </h2>
          <p className="text-xl text-white/90 font-medium mb-10 max-w-2xl mx-auto">
            नए छत्तीसगढ़ के निर्माण में युवाओं की भागीदारी सुनिश्चित करने के लिए साहिल भाभा के जन संवाद अभियान से जुड़ें।
          </p>
          <Link 
            href="/jan-samvad" 
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-bold text-xl bg-white text-primary hover:bg-gray-50 hover:scale-105 transition-all shadow-xl shadow-black/10"
          >
            अभी जुड़ें <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>

      <AnimatePresence>
        {selectedPost && (
          <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
