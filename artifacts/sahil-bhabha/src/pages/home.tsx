import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Instagram, Users } from "lucide-react";
import { useFilteredPosts } from "@/hooks/use-filtered-posts";
import { useSiteSettings } from "@/hooks/use-site-settings";
import { PostCard } from "@/components/shared/PostCard";
import { EventCard } from "@/components/shared/EventCard";
import { PostModal } from "@/components/shared/PostModal";
import type { Post } from "@workspace/api-client-react";

// ------- TYPEWRITER HOOK --------
const PHRASES = ["युवा नेतृत्व...", "नई सोच...", "बिलासपुर की आवाज़..."];
const TYPING_SPEED = 90;
const DELETE_SPEED = 55;
const PAUSE_MS = 1800;

function useTypewriter() {
  const [displayed, setDisplayed] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const phrase = PHRASES[phraseIdx];
    if (!isDeleting && displayed === phrase) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), PAUSE_MS);
    } else if (isDeleting && displayed === "") {
      setIsDeleting(false);
      setPhraseIdx((i) => (i + 1) % PHRASES.length);
    } else {
      const speed = isDeleting ? DELETE_SPEED : TYPING_SPEED;
      timeoutRef.current = setTimeout(() => {
        setDisplayed(isDeleting ? phrase.slice(0, displayed.length - 1) : phrase.slice(0, displayed.length + 1));
      }, speed);
    }
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayed, isDeleting, phraseIdx]);

  return displayed;
}

// ------- SCROLL REVEAL HOOK --------
function useScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    
    // Quick check to force visible if already in viewport on mount (e.g. after navigating back)
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add("visible");
      }
    });

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { 
        if (e.isIntersecting) e.target.classList.add("visible"); 
      }),
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" }
    );
    
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function Home() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const { settings } = useSiteSettings();
  const { posts: latestPosts, isLoading } = useFilteredPosts({ limit: 12 });
  const { posts: eventPosts } = useFilteredPosts({ category: "events", limit: 3 });
  const typedText = useTypewriter();
  useScrollReveal();

  return (
    <div className="w-full pb-20 page-enter">
      {/* ======= HERO SECTION ======= */}
      <section className="relative w-full min-h-screen flex items-center bg-zinc-950 overflow-hidden pt-20">
        {/* Background Banner */}
        <div className="absolute inset-0 z-0">
          <img
            src={settings.banner_image_url || `${import.meta.env.BASE_URL}images/sahil-bhabha-banner.jpeg`}
            alt="Sahil Bhabha Banner Blurred"
            className="w-full h-full object-cover blur-3xl opacity-40 scale-110"
          />
          <img
            src={settings.banner_image_url || `${import.meta.env.BASE_URL}images/sahil-bhabha-banner.jpeg`}
            alt="Sahil Bhabha Banner"
            className="absolute inset-0 w-full h-full object-contain opacity-50 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row items-center justify-between gap-12 mt-12 lg:mt-0">
          {/* LEFT SIDE TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl w-full lg:w-1/2 z-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              BJYM जिला सोशल मीडिया प्रभारी, बिलासपुर
            </div>

            {/* TYPEWRITER HERO HEADING */}
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 min-h-[1.2em]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                {typedText}
              </span>
              <span className="typewriter-cursor" />
            </h1>

            <p className="text-lg md:text-xl text-white/80 font-medium mb-10 max-w-xl leading-relaxed">
              {settings.hero_subtitle || "बिलासपुर के युवाओं की आवाज़। विकास, सुशासन और जन सेवा के संकल्प के साथ एक नए छत्तीसगढ़ के निर्माण की ओर कदम।"}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/jan-samvad"
                className="btn-glow px-8 py-4 rounded-full font-bold text-lg bg-primary text-white shadow-lg shadow-primary/30 hover:bg-orange-600 transition-all"
              >
                अभी जुड़ें
              </Link>
              <Link
                href="/updates"
                className="btn-glow px-8 py-4 rounded-full font-bold text-lg bg-white/10 text-white backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all"
              >
                अपडेट देखें
              </Link>
            </div>
          </motion.div>

          {/* RIGHT SIDE HERO IMAGE — FLOATING */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full lg:w-1/2 flex justify-center relative mt-16 lg:mt-0"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[450px] md:h-[450px] bg-primary rounded-full blur-3xl opacity-50" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] bg-gradient-to-tr from-primary to-orange-400 rounded-full shadow-2xl overflow-hidden border-4 border-white/10" />
            <img
              src={settings.hero_image_url || `${import.meta.env.BASE_URL}images/sahil-bhabha-hero.png`}
              alt="Sahil Bhabha BJYM Bilaspur"
              className="hero-float relative z-10 w-full max-w-[320px] sm:max-w-[380px] md:max-w-[480px] object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.6)] origin-bottom"
            />
          </motion.div>
        </div>
      </section>

      {/* ======= LIVE UPDATES AUTO-SCROLL CAROUSEL ======= */}
      <section className="py-16 orange-warm-section overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex items-end justify-between reveal">
          <div>
            <h2 className="text-3xl font-bold text-foreground flex items-center gap-3">
              ताज़ा अपडेट्स
              <span className="px-3 py-1 bg-red-100 text-red-600 text-xs font-bold rounded-full uppercase tracking-widest flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-500 live-dot" /> Live
              </span>
            </h2>
            <p className="text-muted-foreground font-medium mt-2">सीधे इंस्टाग्राम से जुड़े रहें</p>
          </div>
          <Link href="/updates" className="hidden sm:flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors btn-glow">
            सभी देखें <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="flex gap-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-72 sm:w-80 shrink-0 aspect-[4/5] bg-muted animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : latestPosts.length > 0 ? (
          /* AUTO-SCROLL: duplicate the array for seamless infinite loop */
          <div className="carousel-viewport">
            <div className="carousel-track">
              {[...latestPosts, ...latestPosts].map((post, i) => (
                <div key={`${post.id}-${i}`} className="w-72 sm:w-80 shrink-0 card-lift">
                  <PostCard post={post} onClick={() => setSelectedPost(post)} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-12">
            अभी कोई अपडेट नहीं। पहले Instagram Sync करें।
          </p>
        )}
      </section>

      {/* ======= FEATURED EVENTS ======= */}
      {eventPosts.length > 0 && (
        <section className="py-20 bg-muted/50 border-y border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 reveal">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">प्रमुख कार्यक्रम</h2>
              <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-6" />
              <p className="text-muted-foreground font-medium text-lg">
                बिलासपुर में आयोजित विभिन्न सामाजिक और राजनीतिक अभियानों की झलकियाँ।
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {eventPosts.slice(0, 2).map((post, i) => (
                <div key={post.id} className={`reveal reveal-delay-${i + 1} card-lift`}>
                  <EventCard post={post} onClick={() => setSelectedPost(post)} />
                </div>
              ))}
            </div>

            <div className="mt-12 text-center reveal reveal-delay-2">
              <Link
                href="/events"
                className="btn-glow inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all"
              >
                सभी कार्यक्रम देखें
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ======= ABOUT PREVIEW ======= */}
      <section className="py-24 orange-warm-section relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
            <div className="w-full md:w-1/2 relative reveal">
              <div className="relative rounded-[2rem] overflow-hidden aspect-[3/4] shadow-2xl">
                <img
                  src={settings.banner_image_url || `${import.meta.env.BASE_URL}images/sahil-bhabha-banner.jpeg`}
                  alt="Sahil Bhabha Portrait"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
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

            <div className="w-full md:w-1/2 reveal reveal-delay-2">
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
                  className="btn-glow px-8 py-4 rounded-full font-bold text-center bg-foreground text-white hover:bg-foreground/90 transition-colors"
                >
                  पूरा परिचय पढ़ें
                </Link>
                <a
                  href={settings.instagram_link || "https://instagram.com/sahil_bhabha_bjym"}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glow px-8 py-4 rounded-full font-bold text-center border-2 border-border text-foreground hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2"
                >
                  <Instagram className="w-5 h-5" /> इंस्टाग्राम पर जुड़ें
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======= CTA JOIN ======= */}
      <section className="relative py-24 bg-gradient-to-br from-primary to-accent overflow-hidden">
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

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center reveal">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 leading-tight">
            आप भी बदलाव का <br />हिस्सा बनें
          </h2>
          <p className="text-xl text-white/90 font-medium mb-10 max-w-2xl mx-auto">
            नए छत्तीसगढ़ के निर्माण में युवाओं की भागीदारी सुनिश्चित करने के लिए साहिल भाभा के जन संवाद अभियान से जुड़ें।
          </p>
          <Link
            href="/jan-samvad"
            className="btn-glow inline-flex items-center gap-3 px-10 py-5 rounded-full font-bold text-xl bg-white text-primary hover:bg-gray-50 hover:scale-105 transition-all shadow-xl shadow-black/10"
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
