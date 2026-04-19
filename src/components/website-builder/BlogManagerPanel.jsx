import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, X, Edit, Trash2, FileText, Sparkles } from 'lucide-react';
import AIBlogWriter from './AIBlogWriter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function BlogManagerPanel({ websiteId }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState(null); // null | {} | existing post
  const [saving, setSaving] = useState(false);
  const [showAIWriter, setShowAIWriter] = useState(false);

  const load = async () => {
    const data = await base44.entities.BlogPost.filter({ website_id: websiteId }, '-created_date', 50);
    setPosts(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, [websiteId]);

  const openNew = () => setEditingPost({
    title: '', excerpt: '', content: '', category: '', cover_image: '',
    author_name: '', status: 'published', website_id: websiteId,
  });

  const save = async () => {
    setSaving(true);
    if (editingPost.id) {
      await base44.entities.BlogPost.update(editingPost.id, editingPost);
    } else {
      await base44.entities.BlogPost.create({ ...editingPost, published_date: new Date().toISOString().split('T')[0] });
    }
    setSaving(false);
    setEditingPost(null);
    load();
  };

  const deletePost = async (id) => {
    await base44.entities.BlogPost.delete(id);
    load();
  };

  if (editingPost) {
    return (
      <div className="flex flex-col h-full" dir="rtl">
        <div className="flex items-center justify-between px-3 py-2.5 border-b border-gray-800 shrink-0">
          <span className="text-xs font-bold text-white">{editingPost.id ? 'עריכת פוסט' : 'פוסט חדש'}</span>
          <button onClick={() => setEditingPost(null)} className="text-gray-500 hover:text-gray-300">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {[
            { key: 'title', label: 'כותרת *', type: 'input' },
            { key: 'excerpt', label: 'תקציר', type: 'textarea' },
            { key: 'cover_image', label: 'תמונת כריכה (URL)', type: 'input' },
            { key: 'category', label: 'קטגוריה', type: 'input' },
            { key: 'author_name', label: 'שם כותב', type: 'input' },
            { key: 'content', label: 'תוכן', type: 'textarea', rows: 6 },
          ].map(f => (
            <div key={f.key}>
              <Label className="text-xs text-gray-400 mb-1 block">{f.label}</Label>
              {f.type === 'textarea' ? (
                <Textarea
                  value={editingPost[f.key] || ''}
                  onChange={e => setEditingPost(p => ({ ...p, [f.key]: e.target.value }))}
                  className="text-xs resize-none bg-gray-800 border-gray-700 text-white placeholder:text-gray-600"
                  rows={f.rows || 3}
                />
              ) : (
                <Input
                  value={editingPost[f.key] || ''}
                  onChange={e => setEditingPost(p => ({ ...p, [f.key]: e.target.value }))}
                  className="h-8 text-xs bg-gray-800 border-gray-700 text-white placeholder:text-gray-600"
                />
              )}
            </div>
          ))}
          <div>
            <Label className="text-xs text-gray-400 mb-1 block">סטטוס</Label>
            <div className="flex gap-2">
              {['published', 'draft'].map(s => (
                <button
                  key={s}
                  onClick={() => setEditingPost(p => ({ ...p, status: s }))}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    editingPost.status === s
                      ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300'
                      : 'border-gray-700 text-gray-500 hover:border-gray-500'
                  }`}
                >
                  {s === 'published' ? '✓ פורסם' : '○ טיוטה'}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="px-3 py-2.5 border-t border-gray-800 shrink-0 flex gap-2">
          <Button onClick={save} disabled={saving || !editingPost.title} size="sm" className="flex-1 h-7 text-xs" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            {saving ? 'שומר...' : 'שמור פוסט'}
          </Button>
          <Button onClick={() => setEditingPost(null)} variant="outline" size="sm" className="h-7 text-xs border-gray-700 text-gray-400">
            ביטול
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" dir="rtl">
      {showAIWriter && (
        <AIBlogWriter
          websiteId={websiteId}
          onPostCreated={load}
          onClose={() => setShowAIWriter(false)}
        />
      )}
      <div className="px-3 pt-3 pb-2 shrink-0 space-y-1.5">
        <Button onClick={() => setShowAIWriter(true)} size="sm" className="w-full gap-1.5 text-xs h-8" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
          <Sparkles className="w-3.5 h-3.5" />
          כתוב עם AI
        </Button>
        <Button onClick={openNew} size="sm" variant="outline" className="w-full gap-1.5 text-xs h-8 border-gray-700 text-gray-400 hover:text-white">
          <Plus className="w-3.5 h-3.5" />
          פוסט ידני
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-1.5">
        {loading ? (
          <div className="text-center py-6 text-gray-600 text-xs">טוען...</div>
        ) : posts.length === 0 ? (
          <div className="text-center py-8 text-gray-600 text-xs border border-dashed border-gray-800 rounded-xl mt-2">
            <FileText className="w-8 h-8 mx-auto mb-2 opacity-30" />
            אין פוסטים עדיין
          </div>
        ) : posts.map(post => (
          <div key={post.id} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-2.5 group">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-white truncate">{post.title}</div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  {post.category && <span className="text-[10px] text-indigo-400">{post.category}</span>}
                  <span className={`text-[10px] font-medium ${post.status === 'published' ? 'text-emerald-400' : 'text-gray-500'}`}>
                    {post.status === 'published' ? '● פורסם' : '○ טיוטה'}
                  </span>
                </div>
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setEditingPost({ ...post })} className="p-1 text-gray-400 hover:text-blue-400 transition-colors">
                  <Edit className="w-3 h-3" />
                </button>
                <button onClick={() => deletePost(post.id)} className="p-1 text-gray-400 hover:text-red-400 transition-colors">
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}