import { useState, useEffect } from "react";
import {
  Plus, Pencil, Trash2, LogOut, Shield, CheckCircle,
  AlertCircle, Loader2, ExternalLink, Copy, Check,
} from "lucide-react";
import { Game, getGames, addGame, updateGame, deleteGame, isSupabaseConfigured } from "@/lib/supabase";

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "pixelpc2024";

const SQL_SETUP = `-- Run this in your Supabase SQL Editor (Dashboard → SQL Editor → New query)

CREATE TABLE IF NOT EXISTS games (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  image_url TEXT NOT NULL,
  size TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Allow public read + write (admin panel handles access via password)
ALTER TABLE games ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read" ON games FOR SELECT USING (true);
CREATE POLICY "Public write" ON games FOR ALL USING (true);`;

const EMPTY_FORM = { id: "", name: "", image_url: "", size: "" };

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"games" | "setup">(isSupabaseConfigured ? "games" : "setup");

  const flash = (msg: string, type: "success" | "error") => {
    if (type === "success") { setSuccess(msg); setTimeout(() => setSuccess(null), 3000); }
    else { setError(msg); setTimeout(() => setError(null), 4000); }
  };

  const loadGames = async () => {
    if (!isSupabaseConfigured) return;
    setLoading(true);
    try { setGames(await getGames()); } catch { flash("Failed to load games", "error"); }
    finally { setLoading(false); }
  };

  useEffect(() => { if (authed && isSupabaseConfigured) loadGames(); }, [authed]);

  const handleLogin = () => {
    if (passwordInput === ADMIN_PASSWORD) {
      setAuthed(true); setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  const handleSave = async () => {
    if (!form.id.trim() || !form.name.trim() || !form.image_url.trim() || !form.size.trim()) {
      flash("All fields are required", "error"); return;
    }
    setSaving(true);
    try {
      if (editingId) {
        await updateGame(editingId, { name: form.name, image_url: form.image_url, size: form.size });
        flash("Game updated!", "success");
      } else {
        await addGame({ id: form.id, name: form.name, image_url: form.image_url, size: form.size });
        flash("Game added!", "success");
      }
      setForm(EMPTY_FORM); setShowForm(false); setEditingId(null);
      await loadGames();
    } catch (e: any) {
      flash(e.message || "Failed to save game", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (game: Game) => {
    setForm({ id: game.id, name: game.name, image_url: game.image_url, size: game.size });
    setEditingId(game.id); setShowForm(true);
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await deleteGame(id);
      flash("Game deleted", "success");
      await loadGames();
    } catch { flash("Failed to delete", "error"); }
  };

  const copySQL = () => {
    navigator.clipboard.writeText(SQL_SETUP);
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-full max-w-sm">
          <div className="bg-card border border-border rounded-2xl p-8 space-y-6">
            <div className="text-center">
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-7 h-7 text-primary" />
              </div>
              <h1 className="text-2xl font-black text-foreground">Admin Panel</h1>
              <p className="text-sm text-foreground/50 mt-1">Pixel PC — Game Management</p>
            </div>
            <div className="space-y-3">
              <input
                type="password"
                placeholder="Admin password"
                value={passwordInput}
                onChange={(e) => { setPasswordInput(e.target.value); setPasswordError(false); }}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className={`w-full px-4 py-3 bg-muted border rounded-xl text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${passwordError ? "border-destructive" : "border-border"}`}
              />
              {passwordError && <p className="text-xs text-destructive">Incorrect password</p>}
              <button
                onClick={handleLogin}
                className="w-full py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl transition-all"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="h-16" />

      {/* Top bar */}
      <div className="border-b border-border bg-card/50 sticky top-16 z-40">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-black text-foreground">Admin Panel</span>
            <div className="flex gap-1">
              {(["games", "setup"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors ${activeTab === tab ? "bg-primary text-primary-foreground" : "text-foreground/60 hover:text-foreground"}`}
                >
                  {tab === "games" ? "Manage Games" : "Supabase Setup"}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => setAuthed(false)}
            className="flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Notifications */}
        {success && (
          <div className="mb-4 flex items-center gap-2 px-4 py-3 bg-green-500/15 border border-green-500/30 rounded-xl text-green-400 text-sm">
            <CheckCircle className="w-4 h-4 flex-shrink-0" />
            {success}
          </div>
        )}
        {error && (
          <div className="mb-4 flex items-center gap-2 px-4 py-3 bg-destructive/15 border border-destructive/30 rounded-xl text-destructive text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {error}
          </div>
        )}

        {/* SETUP TAB */}
        {activeTab === "setup" && (
          <div className="max-w-2xl space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-1">Supabase Database Setup</h2>
              <p className="text-foreground/60 text-sm">Follow these steps once to connect your free database.</p>
            </div>

            {isSupabaseConfigured ? (
              <div className="flex items-center gap-2 px-4 py-3 bg-green-500/15 border border-green-500/30 rounded-xl text-green-400 text-sm">
                <CheckCircle className="w-4 h-4" />
                Supabase is connected and ready!
              </div>
            ) : (
              <div className="flex items-center gap-2 px-4 py-3 bg-yellow-500/15 border border-yellow-500/30 rounded-xl text-yellow-400 text-sm">
                <AlertCircle className="w-4 h-4" />
                Supabase is not configured yet — games will fall back to sample data
              </div>
            )}

            {[
              {
                step: "1",
                title: "Create a free Supabase account",
                content: (
                  <a href="https://supabase.com" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:underline font-medium">
                    Go to supabase.com and sign up for free <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ),
              },
              {
                step: "2",
                title: "Create a new project",
                content: <p className="text-sm text-foreground/60">Click "New Project", choose a name (e.g. <code className="bg-muted px-1 rounded">pixelpc</code>), set a database password, and wait ~2 minutes for it to start.</p>,
              },
              {
                step: "3",
                title: "Run the database setup SQL",
                content: (
                  <div>
                    <p className="text-sm text-foreground/60 mb-3">In your Supabase dashboard → <strong>SQL Editor</strong> → <strong>New query</strong>, paste and run this:</p>
                    <div className="relative">
                      <pre className="bg-muted rounded-lg p-4 text-xs text-foreground/80 overflow-x-auto whitespace-pre-wrap">{SQL_SETUP}</pre>
                      <button
                        onClick={copySQL}
                        className="absolute top-2 right-2 p-1.5 bg-card border border-border rounded-lg hover:bg-muted transition-colors"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                ),
              },
              {
                step: "4",
                title: "Get your API keys",
                content: <p className="text-sm text-foreground/60">Go to <strong>Project Settings → API</strong>. Copy your <strong>Project URL</strong> and <strong>anon / public key</strong>.</p>,
              },
              {
                step: "5",
                title: "Add keys to Replit Secrets",
                content: (
                  <div className="text-sm text-foreground/60 space-y-2">
                    <p>In Replit, open the <strong>Secrets</strong> tab (lock icon) and add:</p>
                    <ul className="space-y-1 font-mono text-xs bg-muted rounded-lg p-3">
                      <li><span className="text-primary">VITE_SUPABASE_URL</span> = your Project URL</li>
                      <li><span className="text-primary">VITE_SUPABASE_ANON_KEY</span> = your anon key</li>
                      <li><span className="text-primary">VITE_RAWG_API_KEY</span> = your RAWG key</li>
                      <li><span className="text-primary">VITE_ADMIN_PASSWORD</span> = your admin password</li>
                    </ul>
                    <p>Then restart the app.</p>
                  </div>
                ),
              },
            ].map(({ step, title, content }) => (
              <div key={step} className="bg-card border border-border rounded-xl p-5">
                <div className="flex gap-4">
                  <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-black text-primary">{step}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold mb-2">{title}</h3>
                    {content}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* GAMES TAB */}
        {activeTab === "games" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Games</h2>
                <p className="text-foreground/50 text-sm">{isSupabaseConfigured ? `${games.length} game${games.length !== 1 ? "s" : ""} in database` : "Supabase not configured — go to Setup tab"}</p>
              </div>
              {isSupabaseConfigured && !showForm && (
                <button
                  onClick={() => { setForm(EMPTY_FORM); setEditingId(null); setShowForm(true); }}
                  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl transition-all text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Game
                </button>
              )}
            </div>

            {!isSupabaseConfigured && (
              <div className="bg-card border border-border rounded-xl p-8 text-center space-y-3">
                <AlertCircle className="w-10 h-10 text-yellow-400 mx-auto" />
                <p className="text-foreground/60">Database not connected yet.</p>
                <button onClick={() => setActiveTab("setup")} className="text-primary hover:underline text-sm font-medium">
                  Go to Setup Guide →
                </button>
              </div>
            )}

            {/* Add / Edit Form */}
            {showForm && isSupabaseConfigured && (
              <div className="bg-card border border-primary/30 rounded-xl p-6 space-y-4">
                <h3 className="font-bold text-lg">{editingId ? "Edit Game" : "Add New Game"}</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">
                      Game ID (slug) {editingId && <span className="text-foreground/40">— cannot change</span>}
                    </label>
                    <input
                      value={form.id}
                      onChange={(e) => setForm({ ...form, id: e.target.value.toLowerCase().replace(/\s+/g, "-") })}
                      disabled={!!editingId}
                      placeholder="e.g. red-dead-redemption-2"
                      className="w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
                    />
                    <p className="text-[10px] text-foreground/40 mt-1">Used in URL and to find game details. Use hyphens, no spaces.</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Game Name</label>
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Red Dead Redemption 2"
                      className="w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Image URL</label>
                    <input
                      value={form.image_url}
                      onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                      placeholder="https://..."
                      className="w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                    <p className="text-[10px] text-foreground/40 mt-1">Direct link to the game cover image.</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Size</label>
                    <input
                      value={form.size}
                      onChange={(e) => setForm({ ...form, size: e.target.value })}
                      placeholder="e.g. 120GB"
                      className="w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                {form.image_url && (
                  <div>
                    <p className="text-xs text-foreground/60 mb-1">Image preview:</p>
                    <img src={form.image_url} alt="preview" className="w-32 h-20 object-cover rounded-lg border border-border" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  </div>
                )}

                <div className="flex gap-3">
                  <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground font-bold rounded-xl text-sm transition-all">
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                    {saving ? "Saving..." : editingId ? "Save Changes" : "Add Game"}
                  </button>
                  <button onClick={() => { setShowForm(false); setEditingId(null); setForm(EMPTY_FORM); }} className="px-5 py-2.5 bg-muted border border-border hover:border-foreground/30 text-foreground font-medium rounded-xl text-sm transition-colors">
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Games Table */}
            {isSupabaseConfigured && (
              loading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
              ) : games.length === 0 ? (
                <div className="bg-card border border-border rounded-xl p-12 text-center text-foreground/50">
                  No games yet. Click "Add Game" to get started.
                </div>
              ) : (
                <div className="bg-card border border-border rounded-xl overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="px-4 py-3 text-left text-xs font-bold text-foreground/50 uppercase tracking-wider">Image</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-foreground/50 uppercase tracking-wider">Name</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-foreground/50 uppercase tracking-wider hidden md:table-cell">ID</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-foreground/50 uppercase tracking-wider">Size</th>
                        <th className="px-4 py-3 text-right text-xs font-bold text-foreground/50 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {games.map((game) => (
                        <tr key={game.id} className="hover:bg-muted/30 transition-colors">
                          <td className="px-4 py-3">
                            <img src={game.image_url} alt={game.name} className="w-16 h-10 object-cover rounded-lg border border-border" onError={(e) => { (e.target as HTMLImageElement).src = ""; }} />
                          </td>
                          <td className="px-4 py-3 font-medium text-sm">{game.name}</td>
                          <td className="px-4 py-3 text-xs text-foreground/50 font-mono hidden md:table-cell">{game.id}</td>
                          <td className="px-4 py-3 text-sm text-secondary font-bold">{game.size}</td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2 justify-end">
                              <button onClick={() => handleEdit(game)} className="p-1.5 hover:bg-primary/20 text-primary rounded-lg transition-colors" aria-label="Edit">
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button onClick={() => handleDelete(game.id, game.name)} className="p-1.5 hover:bg-destructive/20 text-destructive rounded-lg transition-colors" aria-label="Delete">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
