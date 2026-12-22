import { useState, useCallback, useRef } from 'react';
import { Upload, Trash2, Copy, Check, Image as ImageIcon, File as FileIcon, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useMediaLibrary } from '@/lib/hooks';

const MAX_SIZE = 10 * 1024 * 1024; // 10 MB
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml', 'application/pdf', 'text/plain'];

function formatSize(bytes: number) {
  if (!bytes) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AdminMedia() {
  const { data: media, loading, refetch } = useMediaLibrary();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = useCallback(async (files: FileList) => {
    setUploading(true);
    setError('');

    for (const file of Array.from(files)) {
      if (file.size > MAX_SIZE) {
        setError(`${file.name} exceeds the 10 MB limit.`);
        continue;
      }
      if (!ALLOWED_TYPES.includes(file.type)) {
        setError(`${file.name} has an unsupported file type.`);
        continue;
      }

      const ext = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const filePath = `uploads/${fileName}`;

      const { error: upErr } = await supabase.storage.from('media').upload(filePath, file, { cacheControl: '3600' });
      if (upErr) {
        setError(upErr.message);
        continue;
      }

      const { data: urlData } = supabase.storage.from('media').getPublicUrl(filePath);

      await supabase.from('media_library').insert({
        filename: file.name,
        file_path: filePath,
        file_url: urlData.publicUrl,
        file_type: file.type.startsWith('image/') ? 'image' : 'file',
        mime_type: file.type,
        file_size: file.size,
        alt_text: '',
      });
    }

    setUploading(false);
    refetch();
  }, [refetch]);

  const handleDelete = async (id: string, filePath: string) => {
    if (!confirm('Delete this file? It will be removed from storage.')) return;
    const { error: storErr } = await supabase.storage.from('media').remove([filePath]);
    if (storErr) { setError(storErr.message); return; }
    const { error: dbErr } = await supabase.from('media_library').delete().eq('id', id);
    if (dbErr) { setError(dbErr.message); return; }
    refetch();
  };

  const copyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div>
      <h1 className="font-display font-bold text-2xl text-white mb-2">Media Library</h1>
      <p className="text-sm text-slate-400 mb-6">Upload and manage images and files. Copy the URL to use in other content sections.</p>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-error/10 border border-error/20">
          <p className="text-sm text-error">{error}</p>
        </div>
      )}

      {/* Upload zone */}
      <div
        className="glass-strong rounded-2xl p-8 mb-6 border-2 border-dashed border-white/10 hover:border-cyber-violet/40 transition-colors text-center cursor-pointer"
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); }}
        onDrop={(e) => { e.preventDefault(); if (e.dataTransfer.files) handleUpload(e.dataTransfer.files); }}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={ALLOWED_TYPES.join(',')}
          onChange={(e) => { if (e.target.files) handleUpload(e.target.files); }}
          className="hidden"
        />
        {uploading ? (
          <div className="flex flex-col items-center gap-3">
            <Loader2 size={32} className="text-cyber-violet animate-spin" />
            <p className="text-sm text-slate-400">Uploading…</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-xl bg-cyber-violet/10 border border-cyber-violet/20 flex items-center justify-center">
              <Upload size={26} className="text-cyber-violet-bright" />
            </div>
            <p className="text-slate-300">Click to upload or drag and drop</p>
            <p className="text-xs text-slate-500">Images (PNG, JPG, WebP, SVG, GIF) and PDF up to 10 MB</p>
          </div>
        )}
      </div>

      {/* Media grid */}
      {loading ? (
        <div className="text-center text-slate-500 py-12">Loading media…</div>
      ) : media.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-slate-400">No files uploaded yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {media.map((m) => (
            <div key={m.id} className="card group p-3">
              <div className="aspect-square rounded-lg bg-midnight-900/60 border border-white/5 flex items-center justify-center overflow-hidden mb-3">
                {m.file_type === 'image' ? (
                  <img src={m.file_url} alt={m.alt_text || m.filename} className="w-full h-full object-cover" />
                ) : (
                  <FileIcon size={32} className="text-slate-500" />
                )}
              </div>
              <p className="text-xs text-slate-300 truncate mb-1" title={m.filename}>{m.filename}</p>
              <p className="text-xs text-slate-500 font-mono mb-3">{formatSize(m.file_size)}</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => copyUrl(m.id, m.file_url)}
                  className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg bg-midnight-900/60 border border-white/5 text-xs text-slate-400 hover:text-cyber-cyan transition-colors"
                >
                  {copiedId === m.id ? <><Check size={12} /> Copied</> : <><Copy size={12} /> URL</>}
                </button>
                <button
                  onClick={() => handleDelete(m.id, m.file_path)}
                  className="p-1.5 rounded-lg bg-midnight-900/60 border border-white/5 text-slate-400 hover:text-error transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
