import { Instagram, GraduationCap, MapPin, Award } from "lucide-react";

export default function About() {
  return (
    <div className="w-full orange-warm-bg">
      {/* Header Banner */}
      <div className="bg-foreground py-20 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">परिचय</h1>
        <p className="text-xl text-white/70 font-medium max-w-2xl mx-auto">
          युवा जोश और विकास की नई सोच के साथ समाज के हर वर्ग को सशक्त बनाने की पहल।
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10 pb-20">
        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-12 border border-border">
          <div className="flex flex-col md:flex-row gap-12">
            {/* Image Col */}
            <div className="w-full md:w-2/5 shrink-0">
              <div className="rounded-2xl overflow-hidden shadow-lg sticky top-28">
                <img 
                  src={`${import.meta.env.BASE_URL}images/sahil-bhabha-banner.jpeg`} 
                  alt="Sahil Bhabha with BJP Leadership" 
                  className="w-full aspect-[3/4] object-cover"
                />
                <div className="bg-gradient-to-r from-primary to-accent p-4 text-center text-white font-bold text-lg">
                  साहिल भाभा
                </div>
              </div>
            </div>

            {/* Content Col */}
            <div className="w-full md:w-3/5">
              <h2 className="text-3xl font-extrabold text-foreground mb-2">साहिल भाभा</h2>
              <p className="text-xl text-primary font-bold mb-8">
                BJYM जिला सोशल मीडिया प्रभारी, बिलासपुर
              </p>

              <div className="space-y-8">
                <section>
                  <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-foreground">
                    <Award className="w-6 h-6 text-primary" />
                    राजनीतिक सफर
                  </h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">
                    साहिल भाभा भारतीय जनता युवा मोर्चा (BJYM) के एक सक्रिय और ऊर्जावान नेता हैं। वर्तमान में वे बिलासपुर के जिला सोशल मीडिया प्रभारी और विधानसभा संयोजक (Assembly Coordinator for BJP) के रूप में कार्य कर रहे हैं। वे वरिष्ठ भाजपा नेता श्री अमर अग्रवाल जी (Shri Amar Agarwal) के मार्गदर्शन में क्षेत्र के विकास के लिए समर्पित हैं।
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-foreground">
                    <MapPin className="w-6 h-6 text-primary" />
                    सामाजिक पहल
                  </h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">
                    "युवा जोहार" जैसे अभियानों के माध्यम से साहिल ने क्षेत्र के युवाओं को संगठित किया है। वे डिजिटल एक्टिविज़्म का उपयोग करते हुए 'सुशासन' के संदेश को जन-जन तक पहुँचा रहे हैं। इसके साथ ही गरीब और असहाय बच्चों की शिक्षा (School supply distributions) और स्थानीय खेलों (Local sports support) के लिए भी वे निरंतर प्रयास कर रहे हैं।
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-foreground">
                    <GraduationCap className="w-6 h-6 text-primary" />
                    शिक्षा
                  </h3>
                  <ul className="space-y-3 font-medium text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                      <div>
                        <strong className="text-foreground block">C.M.D. P.G. College</strong>
                        बिलासपुर (उच्च शिक्षा)
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                      <div>
                        <strong className="text-foreground block">St. Xavier's High School</strong>
                        बिलासपुर (स्कूली शिक्षा)
                      </div>
                    </li>
                  </ul>
                </section>

                <div className="pt-6 border-t border-border">
                  <a 
                    href="https://instagram.com/sahil_bhabha_bjym" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white rounded-full font-bold shadow-lg hover:scale-105 transition-transform"
                  >
                    <Instagram className="w-5 h-5" />
                    इंस्टाग्राम पर फॉलो करें
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
