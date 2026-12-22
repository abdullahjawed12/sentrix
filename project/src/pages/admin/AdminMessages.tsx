import { useState } from 'react';
import { Mail, Trash2, Check, X, Eye, EyeOff } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useContactMessages } from '@/lib/hooks';
import type { ContactMessage } from '@/lib/types';

export function AdminMessages() {
  const { data: messages, loading, refetch } = useContactMessages();
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [error, setError] = useState('');

  const markRead = async (msg: ContactMessage) => {
    const { error } = await supabase.from('contact_messages').update({ is_read: true }).eq('id', msg.id);
    if (error) { setError(error.message); return; }
    refetch();
    setSelected({ ...msg, is_read: true });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    const { error } = await supabase.from('contact_messages').delete().eq('id', id);
    if (error) { setError(error.message); return; }
    setSelected(null);
    refetch();
  };

  return (
    <div>
      <h1 className="font-display font-bold text-2xl text-white mb-2">Messages</h1>
      <p className="text-sm text-slate-400 mb-6">Contact form submissions from the public site.</p>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-error/10 border border-error/20">
          <p className="text-sm text-error">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="text-center text-slate-500 py-12">Loading messages…</div>
      ) : messages.length === 0 ? (
        <div className="card text-center py-12">
          <Mail size={40} className="text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400">No messages yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* List */}
          <div className={`space-y-2 ${selected ? 'hidden lg:block' : ''}`}>
            {messages.map((m) => (
              <button
                key={m.id}
                onClick={() => { setSelected(m); if (!m.is_read) markRead(m); }}
                className={`w-full text-left card p-4 transition-all ${selected?.id === m.id ? 'border-cyber-violet/30' : ''} ${!m.is_read ? 'border-cyber-cyan/20' : ''}`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-display text-white text-sm">{m.name}</span>
                  {!m.is_read && <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse flex-shrink-0" />}
                </div>
                <p className="text-xs text-slate-400 truncate">{m.subject}</p>
                <p className="text-xs text-slate-500 font-mono mt-1">{new Date(m.created_at).toLocaleDateString()}</p>
              </button>
            ))}
          </div>

          {/* Detail */}
          {selected && (
            <div className="lg:col-span-2 glass-strong rounded-2xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="font-display text-lg text-white">{selected.subject}</h2>
                  <p className="text-sm text-slate-400 mt-1">From <span className="text-cyber-cyan">{selected.name}</span> · {selected.email}</p>
                  <p className="text-xs text-slate-500 font-mono mt-1">{new Date(selected.created_at).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => setSelected(null)} className="lg:hidden p-2 text-slate-400 hover:text-white">
                    <X size={20} />
                  </button>
                  <button onClick={() => handleDelete(selected.id)} className="p-2 text-slate-400 hover:text-error transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="pt-4 border-t border-white/5">
                <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-3">
                <a href={`mailto:${selected.email}`} className="btn-primary">
                  <Mail size={16} /> Reply via Email
                </a>
                <span className={`text-xs font-mono px-2 py-1 rounded-full ${selected.is_read ? 'bg-slate-500/15 text-slate-400' : 'bg-cyber-cyan/15 text-cyber-cyan'}`}>
                  {selected.is_read ? 'Read' : 'New'}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
