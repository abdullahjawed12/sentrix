import { type ReactNode, useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2, X, Check, Eye, EyeOff, ArrowUp, ArrowDown } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export interface FieldDef {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'select' | 'boolean' | 'json-list' | 'icon-picker' | 'media-url';
  options?: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
  full?: boolean;
}

export interface CMSManagerProps {
  table: string;
  label: string;
  fields: FieldDef[];
  displayFields: { key: string; label: string }[];
  iconLabel?: boolean;
}

interface RowData {
  id: string;
  [key: string]: unknown;
}

export function CMSManager({ table, label, fields, displayFields, iconLabel }: CMSManagerProps) {
  const [rows, setRows] = useState<RowData[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<RowData | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from(table).select('*').order('sort_order', { ascending: true });
    if (error) setError(error.message);
    else setRows((data ?? []) as RowData[]);
    setLoading(false);
  }, [table]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSave = async (formData: Record<string, unknown>) => {
    setSaving(true);
    setError('');

    const { id, ...rest } = formData;
    if (editing) {
      const { error } = await supabase.from(table).update(rest).eq('id', editing.id);
      if (error) { setError(error.message); setSaving(false); return; }
    } else {
      const { error } = await supabase.from(table).insert(rest);
      if (error) { setError(error.message); setSaving(false); return; }
    }

    setSaving(false);
    setEditing(null);
    setCreating(false);
    fetchData();
  };

  const handleDelete = async (id: string) => {
    if (!confirm(`Delete this ${label.toLowerCase()}? This cannot be undone.`)) return;
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) { setError(error.message); return; }
    fetchData();
  };

  const handleTogglePublish = async (row: RowData) => {
    const { error } = await supabase.from(table).update({ published: !row.published }).eq('id', row.id);
    if (error) { setError(error.message); return; }
    fetchData();
  };

  const handleReorder = async (row: RowData, direction: 'up' | 'down') => {
    const idx = rows.findIndex((r) => r.id === row.id);
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= rows.length) return;
    const swapRow = rows[swapIdx];

    await supabase.from(table).update({ sort_order: swapRow.sort_order }).eq('id', row.id);
    await supabase.from(table).update({ sort_order: row.sort_order }).eq('id', swapRow.id);
    fetchData();
  };

  const filtered = search
    ? rows.filter((r) => displayFields.some((f) => String(r[f.key] ?? '').toLowerCase().includes(search.toLowerCase())))
    : rows;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">{label}</h1>
          <p className="text-sm text-slate-400 mt-1">Manage {label.toLowerCase()} displayed on the public site.</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field max-w-[200px]"
          />
          <button onClick={() => { setCreating(true); setEditing(null); }} className="btn-primary">
            <Plus size={18} /> Add
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-error/10 border border-error/20">
          <p className="text-sm text-error">{error}</p>
        </div>
      )}

      {(editing || creating) && (
        <EditForm
          fields={fields}
          initial={editing ?? { id: '' }}
          isEdit={!!editing}
          label={label}
          saving={saving}
          error={error}
          onSave={handleSave}
          onCancel={() => { setEditing(null); setCreating(false); setError(''); }}
        />
      )}

      {loading ? (
        <div className="text-center text-slate-500 py-12">Loading…</div>
      ) : filtered.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-slate-400">No {label.toLowerCase()} yet. Click "Add" to create one.</p>
        </div>
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-4 py-3 text-xs font-mono text-slate-500 uppercase tracking-wider w-16">Order</th>
                {displayFields.map((f) => (
                  <th key={f.key} className="text-left px-4 py-3 text-xs font-mono text-slate-500 uppercase tracking-wider">{f.label}</th>
                ))}
                <th className="text-left px-4 py-3 text-xs font-mono text-slate-500 uppercase tracking-wider">Status</th>
                <th className="text-right px-4 py-3 text-xs font-mono text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, idx) => (
                <tr key={row.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleReorder(row, 'up')} disabled={idx === 0} className="text-slate-500 hover:text-white disabled:opacity-30 p-1">
                        <ArrowUp size={14} />
                      </button>
                      <button onClick={() => handleReorder(row, 'down')} disabled={idx === filtered.length - 1} className="text-slate-500 hover:text-white disabled:opacity-30 p-1">
                        <ArrowDown size={14} />
                      </button>
                    </div>
                  </td>
                  {displayFields.map((f) => (
                    <td key={f.key} className="px-4 py-3 text-slate-300 max-w-xs truncate">
                      {iconLabel && f.key === 'icon' ? (
                        <span className="font-mono text-xs text-cyber-violet">{String(row[f.key] ?? '')}</span>
                      ) : f.key === 'published' ? (
                        row[f.key] ? <Check size={16} className="text-success" /> : <X size={16} className="text-slate-600" />
                      ) : (
                        String(row[f.key] ?? '—')
                      )}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleTogglePublish(row)}
                      className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono transition-colors ${
                        row.published ? 'bg-success/15 text-success' : 'bg-slate-500/15 text-slate-400'
                      }`}
                    >
                      {row.published ? <Eye size={12} /> : <EyeOff size={12} />}
                      {row.published ? 'Published' : 'Draft'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => { setEditing(row); setCreating(false); }} className="p-2 text-slate-400 hover:text-cyber-cyan transition-colors">
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => handleDelete(row.id)} className="p-2 text-slate-400 hover:text-error transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function EditForm({
  fields,
  initial,
  isEdit,
  label,
  saving,
  error,
  onSave,
  onCancel,
}: {
  fields: FieldDef[];
  initial: RowData;
  isEdit: boolean;
  label: string;
  saving: boolean;
  error: string;
  onSave: (data: Record<string, unknown>) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<Record<string, unknown>>(() => {
    const init: Record<string, unknown> = {};
    for (const f of fields) {
      init[f.key] = initial[f.key] ?? (f.type === 'boolean' ? true : f.type === 'json-list' ? [] : f.type === 'number' ? 0 : '');
    }
    init.id = initial.id;
    return init;
  });

  const set = (key: string, value: unknown) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="glass-strong rounded-2xl p-6 mb-6 border-cyber-violet/20">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display text-lg text-white">{isEdit ? `Edit ${label}` : `New ${label}`}</h2>
        <button onClick={onCancel} className="text-slate-400 hover:text-white p-2"><X size={20} /></button>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-error/10 border border-error/20">
          <p className="text-sm text-error">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((f) => (
          <div key={f.key} className={f.full ? 'sm:col-span-2' : ''}>
            <label className="block text-sm text-slate-300 mb-2">
              {f.label} {f.required && <span className="text-error">*</span>}
            </label>
            {f.type === 'text' && (
              <input
                type="text"
                value={String(form[f.key] ?? '')}
                onChange={(e) => set(f.key, e.target.value)}
                placeholder={f.placeholder}
                className="input-field"
              />
            )}
            {f.type === 'number' && (
              <input
                type="number"
                value={Number(form[f.key] ?? 0)}
                onChange={(e) => set(f.key, parseInt(e.target.value) || 0)}
                className="input-field"
              />
            )}
            {f.type === 'textarea' && (
              <textarea
                rows={4}
                value={String(form[f.key] ?? '')}
                onChange={(e) => set(f.key, e.target.value)}
                placeholder={f.placeholder}
                className="input-field resize-none"
              />
            )}
            {f.type === 'select' && (
              <select
                value={String(form[f.key] ?? '')}
                onChange={(e) => set(f.key, e.target.value)}
                className="input-field"
              >
                {f.options?.map((o) => (
                  <option key={o.value} value={o.value} className="bg-midnight-800">{o.label}</option>
                ))}
              </select>
            )}
            {f.type === 'boolean' && (
              <button
                type="button"
                onClick={() => set(f.key, !form[f.key])}
                className={`relative w-14 h-7 rounded-full transition-colors ${form[f.key] ? 'bg-cyber-violet' : 'bg-slate-700'}`}
              >
                <span className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white transition-transform ${form[f.key] ? 'translate-x-7' : ''}`} />
              </button>
            )}
            {f.type === 'icon-picker' && (
              <input
                type="text"
                value={String(form[f.key] ?? '')}
                onChange={(e) => set(f.key, e.target.value)}
                placeholder="Lucide icon name (e.g. Shield)"
                className="input-field font-mono text-sm"
              />
            )}
            {f.type === 'media-url' && (
              <input
                type="text"
                value={String(form[f.key] ?? '')}
                onChange={(e) => set(f.key, e.target.value)}
                placeholder="Image URL or select from media library"
                className="input-field"
              />
            )}
            {f.type === 'json-list' && (
              <JsonListEditor
                value={form[f.key] as string[]}
                onChange={(v) => set(f.key, v)}
                placeholder={f.placeholder ?? 'Add item…'}
              />
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 mt-6 pt-5 border-t border-white/5">
        <button onClick={() => onSave(form)} disabled={saving} className="btn-primary disabled:opacity-60">
          {saving ? 'Saving…' : <><Check size={18} /> Save</>}
        </button>
        <button onClick={onCancel} className="btn-ghost">Cancel</button>
      </div>
    </div>
  );
}

function JsonListEditor({ value, onChange, placeholder }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
  const [input, setInput] = useState('');
  const items = Array.isArray(value) ? value : [];

  const add = () => {
    if (!input.trim()) return;
    onChange([...items, input.trim()]);
    setInput('');
  };

  return (
    <div>
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } }}
          placeholder={placeholder}
          className="input-field"
        />
        <button type="button" onClick={add} className="btn-ghost px-3"><Plus size={16} /></button>
      </div>
      {items.length > 0 && (
        <ul className="space-y-1.5">
          {items.map((item, i) => (
            <li key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-midnight-900/60 border border-white/5">
              <span className="text-sm text-slate-300 flex-1">{item}</span>
              <button type="button" onClick={() => onChange(items.filter((_, idx) => idx !== i))} className="text-slate-500 hover:text-error p-1">
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
