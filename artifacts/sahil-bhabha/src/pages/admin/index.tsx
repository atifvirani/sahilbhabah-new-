import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { SettingsManager } from "@/components/admin/SettingsManager";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { PostManager } from "@/components/admin/PostManager";
import { GalleryManager } from "@/components/admin/GalleryManager";
import { ReelsManager } from "@/components/admin/ReelsManager";
import { InstagramSync } from "@/components/admin/InstagramSync";
import { LogOut } from "lucide-react";

export default function AdminDashboard() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [activeTab, setActiveTab] = useState("settings");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        setRecoveryMode(true);
      }
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    setLoading(false);
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email address first.");
      return;
    }
    setError("");
    setMessage("");
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/SBadmin`,
    });
    if (error) {
      setError(error.message);
    } else {
      setMessage("Password reset email sent! Check your inbox.");
    }
    setLoading(false);
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setError(error.message);
    } else {
      setMessage("Password successfully updated! You are now logged in.");
      setRecoveryMode(false);
    }
    setLoading(false);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white font-bold">Loading CMS...</div>;

  if (!session || recoveryMode) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-4">
        <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl">
          <h1 className="text-3xl font-extrabold text-white text-center mb-8">
            {recoveryMode ? "🔑 Set New Password" : <>CMS <span className="text-primary">Admin</span></>}
          </h1>
          
          <form className="space-y-6">
            {!recoveryMode && (
              <div>
                <label className="block text-sm font-bold text-zinc-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-primary transition-colors"
                  placeholder="test@gmail.com"
                  autoComplete="email"
                />
              </div>
            )}
            
            <div>
              <label className="block text-sm font-bold text-zinc-400 mb-2">
                {recoveryMode ? "New Password" : "Password"}
              </label>
              <input 
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-primary transition-colors"
                placeholder={recoveryMode ? "••••••••" : "test1234"}
                autoComplete="current-password"
              />
            </div>

            {error && <p className="text-red-500 text-sm font-bold bg-red-500/10 p-3 rounded-lg border border-red-500/20">{error}</p>}
            {message && <p className="text-green-500 text-sm font-bold bg-green-500/10 p-3 rounded-lg border border-green-500/20">{message}</p>}

            <div className="flex flex-col gap-4 pt-4">
              {recoveryMode ? (
                <button 
                  onClick={handleUpdatePassword}
                  className="w-full py-3 px-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors"
                >
                  Update Password
                </button>
              ) : (
                <>
                  <button 
                    onClick={handleLogin}
                    className="w-full py-3 px-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    Sign In
                  </button>
                  <button 
                    onClick={handleForgotPassword}
                    type="button"
                    className="w-full py-3 px-4 bg-transparent text-zinc-400 font-bold rounded-xl hover:text-white hover:bg-zinc-800 transition-colors"
                  >
                    Forgot Password?
                  </button>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6 bg-zinc-900/50 p-6 rounded-3xl border border-white/5">
          <div>
            <h1 className="text-4xl font-extrabold mb-2">Content Management System</h1>
            <p className="text-zinc-400 font-medium">Logged in as <span className="text-white">{session.user.email}</span></p>
          </div>
          <button 
            onClick={() => supabase.auth.signOut()} 
            className="flex items-center gap-2 px-6 py-3 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-full font-bold transition-all"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-4 hide-scrollbar">
          {['settings', 'media', 'gallery', 'reels', 'posts', 'sync'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-4 rounded-xl font-bold capitalize whitespace-nowrap transition-all ${
                activeTab === tab 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              {tab === 'sync' ? 'Instagram Sync' : `${tab} Manager`}
            </button>
          ))}
        </div>

        {/* Dynamic Content Views */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 md:p-10 shadow-xl">
          {activeTab === 'settings' && <SettingsManager />}
          {activeTab === 'media' && <MediaUploader />}
          {activeTab === 'gallery' && <GalleryManager />}
          {activeTab === 'reels' && <ReelsManager />}
          {activeTab === 'posts' && <PostManager />}
          {activeTab === 'sync' && <InstagramSync />}
        </div>

      </div>
    </div>
  );
}
