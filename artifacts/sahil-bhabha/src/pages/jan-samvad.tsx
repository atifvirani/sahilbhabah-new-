import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateContact } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send, PhoneCall, MapPin, MessageCircle } from "lucide-react";

// Form Validation Schema
const contactSchema = z.object({
  name: z.string().min(2, "कृपया अपना पूरा नाम दर्ज करें"),
  phone: z.string().regex(/^[0-9]{10}$/, "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें"),
  city: z.string().min(2, "कृपया अपने शहर/गाँव का नाम दर्ज करें"),
  message: z.string().optional()
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function JanSamvad() {
  const { toast } = useToast();
  const createContact = useCreateContact();
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = (data: ContactFormData) => {
    createContact.mutate({ data }, {
      onSuccess: () => {
        toast({
          title: "संदेश सफलतापूर्वक भेजा गया!",
          description: "हम जल्द ही आपसे संपर्क करेंगे। धन्यवाद।",
          variant: "default",
        });
        reset();
      },
      onError: () => {
        toast({
          title: "त्रुटि",
          description: "कुछ गलत हो गया। कृपया पुनः प्रयास करें।",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <div className="w-full min-h-[80vh] flex flex-col orange-warm-bg">
      {/* Banner */}
      <div className="relative w-full h-[40vh] min-h-[300px] flex items-center justify-center bg-black overflow-hidden">
        <img 
          src={`${import.meta.env.BASE_URL}images/jan-samvad.png`} 
          alt="Jan Samvad" 
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">जन संवाद</h1>
          <p className="text-xl text-white/90 font-medium">आपकी आवाज़, हमारा संकल्प। हमसे जुड़ें।</p>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 pb-20">
        <div className="orange-warm-section rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-border">
          
          {/* Info Side */}
          <div className="lg:w-2/5 bg-gradient-to-br from-primary to-accent p-10 text-white flex flex-col">
            <h3 className="text-3xl font-extrabold mb-4">संपर्क सूत्र</h3>
            <p className="text-white/90 font-medium mb-10 leading-relaxed">
              अगर आप पार्टी से जुड़ना चाहते हैं या अपनी कोई समस्या/सुझाव साझा करना चाहते हैं, तो कृपया फॉर्म भरें।
            </p>
            
            <div className="space-y-6 mt-auto">
              <a
                href="https://wa.me/919876543210?text=नमस्ते%20साहिल%20जी%2C%20मैं%20आपसे%20जुड़ना%20चाहता%20हूँ।"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm hover:bg-white/20 transition-all group"
              >
                <div className="w-12 h-12 bg-green-500/80 rounded-full flex items-center justify-center shrink-0 group-hover:bg-green-500 transition-colors">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/70 font-bold uppercase tracking-wider">WhatsApp पर संपर्क करें</p>
                  <p className="font-bold text-lg">@sahil_bhabha_bjym</p>
                </div>
              </a>

              <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                  <PhoneCall className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/70 font-bold uppercase tracking-wider">इंस्टाग्राम</p>
                  <a href="https://instagram.com/sahil_bhabha_bjym" target="_blank" rel="noreferrer" className="font-bold text-lg hover:text-white/70 transition-colors">
                    @sahil_bhabha_bjym
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/70 font-bold uppercase tracking-wider">स्थान</p>
                  <p className="font-bold text-lg">बिलासपुर, छत्तीसगढ़</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-10">
            <h3 className="text-2xl font-bold text-foreground mb-8">अपनी जानकारी दर्ज करें</h3>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">पूरा नाम <span className="text-red-500">*</span></label>
                <input 
                  {...register("name")}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none bg-muted/50"
                  placeholder="आपका नाम"
                />
                {errors.name && <p className="text-red-500 text-sm font-semibold">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">मोबाइल नंबर <span className="text-red-500">*</span></label>
                  <input 
                    {...register("phone")}
                    maxLength={10}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none bg-muted/50"
                    placeholder="10 अंकों का नंबर"
                  />
                  {errors.phone && <p className="text-red-500 text-sm font-semibold">{errors.phone.message}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">शहर / गाँव <span className="text-red-500">*</span></label>
                  <input 
                    {...register("city")}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none bg-muted/50"
                    placeholder="स्थान का नाम"
                  />
                  {errors.city && <p className="text-red-500 text-sm font-semibold">{errors.city.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground">संदेश या सुझाव (वैकल्पिक)</label>
                <textarea 
                  {...register("message")}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none bg-muted/50 resize-none"
                  placeholder="आप क्या कहना चाहते हैं..."
                />
              </div>

              <button 
                type="submit"
                disabled={createContact.isPending}
                className="w-full py-4 rounded-xl font-bold text-lg bg-foreground text-white hover:bg-primary transition-all flex items-center justify-center gap-2 shadow-xl shadow-black/10 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {createContact.isPending ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    भेजा जा रहा है...
                  </>
                ) : (
                  <>
                    <Send className="w-6 h-6" />
                    संदेश भेजें
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
