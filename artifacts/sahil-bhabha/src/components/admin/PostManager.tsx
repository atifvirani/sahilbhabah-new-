import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Trash2, Edit2, Save, X } from "lucide-react";

type Post = {
  id?: string;
  title: string;
  content: string;
  category: string;
  image_url: string;
  link: string;
};

export function PostManager() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Post>({ title: '', content: '', category: 'कार्यक्रम', image_url: '', link: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    setLoading(true);
    const { data, error } = await supabase.from('posts').select('*').order('posted_at', { ascending: false });
    if (!error && data) setPosts(data);
    setLoading(false);
  }

  async function savePost() {
    if (!formData.title) return alert("Title is required");

    if (editingId && editingId !== 'new') {
      await supabase.from('posts').update(formData).eq('id', editingId);
    } else {
      await supabase.from('posts').insert([formData]);
    }
    
    setEditingId(null);
    setFormData({ title: '', content: '', category: 'कार्यक्रम', image_url: '', link: '' });
    fetchPosts();
  }

  async function deletePost(id: string) {
    if (!confirm("Delete this post permanently?")) return;
    await supabase.from('posts').delete().eq('id', id);
    fetchPosts();
  }

  function startEdit(post: Post) {
    setEditingId(post.id!);
    setFormData(post);
  }

  function startNew() {
    setEditingId('new');
    setFormData({ title: '', content: '', category: 'कार्यक्रम', image_url: '', link: '' });
  }

  if (loading && posts.length === 0) return <div className="text-zinc-500 font-bold">Loading Posts...</div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Post Management</h2>
          <p className="text-zinc-400 font-medium">Create or edit events, updates and gallery highlights directly.</p>
        </div>
        {!editingId && (
          <button 
            onClick={startNew}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-5 h-5" /> Add New Post
          </button>
        )}
      </div>

      {editingId && (
        <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-white">{editingId === 'new' ? 'Create New Post' : 'Edit Post'}</h3>
            <button onClick={() => setEditingId(null)} className="text-zinc-500 hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              type="text" placeholder="Post Title *" 
              value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl focus:border-primary text-white"
            />
            <select 
              value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl focus:border-primary text-white"
            >
              <option value="कार्यक्रम">कार्यक्रम (Event)</option>
              <option value="सेवा">सेवा (Service)</option>
              <option value="अभियान">अभियान (Campaign)</option>
            </select>
            <input 
              type="text" placeholder="Image URL (paste from Media Library)" 
              value={formData.image_url} onChange={e => setFormData({...formData, image_url: e.target.value})}
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl focus:border-primary text-white md:col-span-2"
            />
            <textarea 
              placeholder="Post Content (Optional)" 
              value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})}
              className="w-full h-32 px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl focus:border-primary text-white md:col-span-2 resize-none"
            />
            <input 
              type="text" placeholder="External Link (Optional)" 
              value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})}
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl focus:border-primary text-white md:col-span-2"
            />
          </div>

          <div className="pt-4 flex justify-end gap-4">
            <button onClick={() => setEditingId(null)} className="px-6 py-2 text-zinc-400 hover:text-white font-bold transition-colors">Cancel</button>
            <button onClick={savePost} className="px-8 py-2 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors flex items-center gap-2">
              <Save className="w-5 h-5" /> Save Post
            </button>
          </div>
        </div>
      )}

      {/* List of Posts */}
      {!editingId && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {posts.map(post => (
            <div key={post.id} className="bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden flex flex-col">
              {post.image_url && <img src={post.image_url} alt={post.title} className="w-full h-48 object-cover bg-zinc-900" />}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-lg font-bold text-white line-clamp-2">{post.title}</h3>
                  <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full whitespace-nowrap">{post.category}</span>
                </div>
                <p className="text-zinc-400 text-sm line-clamp-3 mb-6 flex-1">{post.content}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
                  <button onClick={() => startEdit(post)} className="flex-1 py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg flex items-center justify-center gap-2 font-bold transition-colors">
                    <Edit2 className="w-4 h-4" /> Edit
                  </button>
                  <button onClick={() => deletePost(post.id!)} className="py-2 px-4 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {posts.length === 0 && (
            <div className="col-span-2 text-center py-12 text-zinc-500 font-bold border-2 border-dashed border-zinc-800 rounded-2xl">
              No posts found. Start by creating your first update!
            </div>
          )}
        </div>
      )}
    </div>
  );
}
