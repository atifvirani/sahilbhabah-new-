import { Link } from "wouter";
import { Shield, Lock, AlertTriangle, ExternalLink } from "lucide-react";

export default function License() {
  return (
    <div className="w-full orange-warm-bg min-h-screen page-enter">
      {/* Header */}
      <div className="bg-foreground py-20 text-center px-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/20 mb-6">
          <Shield className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">License</h1>
        <p className="text-lg text-white/70 font-medium max-w-xl mx-auto">
          Ownership, usage rights &amp; legal restrictions for this website.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10 pb-24">
        <div className="bg-white/90 backdrop-blur rounded-3xl shadow-2xl border border-border p-8 md:p-14 space-y-12">

          {/* Ownership */}
          <section>
            <h2 className="text-2xl font-extrabold text-foreground mb-6 flex items-center gap-3">
              <Shield className="w-6 h-6 text-primary" />
              Ownership
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-orange-50 border border-primary/20 rounded-2xl p-6">
                <p className="text-xs font-bold text-primary/70 uppercase tracking-widest mb-1">Website Owner</p>
                <p className="text-xl font-extrabold text-foreground">Sahil Bhabha</p>
                <p className="text-sm text-muted-foreground font-medium mt-1">
                  BJYM जिला सोशल मीडिया प्रभारी, बिलासपुर, छत्तीसगढ़
                </p>
              </div>
              <div className="bg-orange-50 border border-primary/20 rounded-2xl p-6">
                <p className="text-xs font-bold text-primary/70 uppercase tracking-widest mb-1">Developer</p>
                <p className="text-xl font-extrabold text-foreground">Mohammed Atif</p>
                <p className="text-sm text-muted-foreground font-medium mt-1 flex items-center gap-1">
                  <a href="tel:+918249439483" className="hover:text-primary transition-colors">
                    +91 8249439483
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* Statement */}
          <section>
            <h2 className="text-2xl font-extrabold text-foreground mb-4 flex items-center gap-3">
              <Lock className="w-6 h-6 text-primary" />
              Proprietary Statement
            </h2>
            <p className="text-muted-foreground font-medium leading-relaxed text-base">
              This website — including its design, source code, content, structure, branding, and all
              associated media — is the exclusive private property of <strong className="text-foreground">Sahil Bhabha</strong> and
              was developed by <strong className="text-foreground">Mohammed Atif</strong>. The website has been created solely for
              the official political and public outreach activities of Sahil Bhabha in Bilaspur, Chhattisgarh, India.
            </p>
          </section>

          {/* Restrictions */}
          <section>
            <h2 className="text-2xl font-extrabold text-foreground mb-6 flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-primary" />
              Restrictions
            </h2>
            <div className="space-y-4">
              {[
                "Copying, cloning, or reproducing any part of this website's design or source code without explicit written permission.",
                "Redistribution of content, images, or media published on this platform without prior authorization.",
                "Using the branding, name, or identity of Sahil Bhabha for any unauthorized purpose.",
                "Reverse-engineering or scraping this website's structure, data, or content in any automated manner.",
                "Commercial use of any assets, text, or code from this website.",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-red-50 border border-red-100">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0 text-xs font-bold">
                    ✕
                  </span>
                  <p className="text-sm font-medium text-foreground/80 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Permissions */}
          <section>
            <h2 className="text-2xl font-extrabold text-foreground mb-6 flex items-center gap-3">
              <ExternalLink className="w-6 h-6 text-primary" />
              Permitted Use
            </h2>
            <div className="space-y-4">
              {[
                "Viewing and sharing the website URL for informational purposes.",
                "Referencing the website in news, media, or political reporting with proper attribution.",
                "Contacting the developer for authorized collaboration.",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-green-50 border border-green-100">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 text-xs font-bold">
                    ✓
                  </span>
                  <p className="text-sm font-medium text-foreground/80 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Footer Note */}
          <div className="border-t border-border/60 pt-8 text-center">
            <p className="text-sm text-muted-foreground font-medium">
              © {new Date().getFullYear()} Sahil Bhabha. All Rights Reserved. &nbsp;·&nbsp; Developed by Mohammed Atif.
            </p>
            <p className="text-xs text-muted-foreground/60 mt-2">
              For permissions or inquiries, contact:{" "}
              <a href="tel:+918249439483" className="text-primary hover:underline">
                +91 8249439483
              </a>
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full bg-primary text-white font-bold text-sm hover:bg-orange-600 transition-colors btn-glow"
            >
              ← Return to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
