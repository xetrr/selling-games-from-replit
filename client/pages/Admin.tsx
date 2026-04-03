import { useState, useEffect } from "react";
import {
  Plus, Pencil, Trash2, LogOut, Shield, CheckCircle,
  AlertCircle, Loader2, ExternalLink, Copy, Check,
  HardDrive as HardDriveIcon,
} from "lucide-react";
import {
  Game, getGames, addGame, updateGame, deleteGame,
  HardDrive, getHardDrives, addHardDrive, updateHardDrive, deleteHardDrive,
  isSupabaseConfigured,
} from "@/lib/supabase";

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "pixelpc2024";

const SQL_SETUP = `-- Run this in your Supabase SQL Editor (Dashboard → SQL Editor → New query)

-- Games table
CREATE TABLE IF NOT EXISTS games (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  image_url TEXT NOT NULL,
  size TEXT NOT NULL,
  source TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE games ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read" ON games FOR SELECT USING (true);
CREATE POLICY "Public write" ON games FOR ALL USING (true);

-- Hard Drives table
CREATE TABLE IF NOT EXISTS hard_drives (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  image_url TEXT NOT NULL,
  capacity TEXT NOT NULL,
  type TEXT NOT NULL,
  speed TEXT NOT NULL,
  price TEXT NOT NULL,
  description TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE hard_drives ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read hd" ON hard_drives FOR SELECT USING (true);
CREATE POLICY "Public write hd" ON hard_drives FOR ALL USING (true);`;

const EMPTY_GAME_FORM = { id: "", name: "", image_url: "", size: "", source: "" };
const EMPTY_HD_FORM = { id: "", name: "", image_url: "", capacity: "", type: "HDD", speed: "", price: "", description: "" };

type AdminTab = "games" | "hard_drives" | "setup";

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>(isSupabaseConfigured ? "games" : "setup");

  // Shared
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Games state
  const [games, setGames] = useState<Game[]>([]);
  const [gamesLoading, setGamesLoading] = useState(false);
  const [gameForm, setGameForm] = useState(EMPTY_GAME_FORM);
  const [editingGameId, setEditingGameId] = useState<string | null>(null);
  const [showGameForm, setShowGameForm] = useState(false);
  const [gameSaving, setGameSaving] = useState(false);

  // Hard drives state
  const [drives, setDrives] = useState<HardDrive[]>([]);
  const [drivesLoading, setDrivesLoading] = useState(false);
  const [driveForm, setDriveForm] = useState(EMPTY_HD_FORM);
  const [editingDriveId, setEditingDriveId] = useState<string | null>(null);
  const [showDriveForm, setShowDriveForm] = useState(false);
  const [driveSaving, setDriveSaving] = useState(false);

  const flash = (msg: string, type: "success" | "error") => {
    if (type === "success") { setSuccess(msg); setTimeout(() => setSuccess(null), 3000); }
    else { setError(msg); setTimeout(() => setError(null), 4000); }
  };

  const loadGames = async () => {
    if (!isSupabaseConfigured) return;
    setGamesLoading(true);
    try { setGames(await getGames()); } catch { flash("Failed to load games", "error"); }
    finally { setGamesLoading(false); }
  };

  const loadDrives = async () => {
    if (!isSupabaseConfigured) return;
    setDrivesLoading(true);
    try { setDrives(await getHardDrives()); } catch { flash("Failed to load hard drives", "error"); }
    finally { setDrivesLoading(false); }
  };

  useEffect(() => {
    if (authed && isSupabaseConfigured) {
      loadGames();
      loadDrives();
    }
  }, [authed]);

  const handleLogin = () => {
    if (passwordInput === ADMIN_PASSWORD) {
      setAuthed(true); setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  // Game CRUD
  const handleGameSave = async () => {
    if (!gameForm.id.trim() || !gameForm.name.trim() || !gameForm.image_url.trim() || !gameForm.size.trim()) {
      flash("ID, name, image URL, and size are required", "error"); return;
    }
    setGameSaving(true);
    try {
      if (editingGameId) {
        await updateGame(editingGameId, { name: gameForm.name, image_url: gameForm.image_url, size: gameForm.size, source: gameForm.source });
        flash("Game updated!", "success");
      } else {
        await addGame({ id: gameForm.id, name: gameForm.name, image_url: gameForm.image_url, size: gameForm.size, source: gameForm.source });
        flash("Game added!", "success");
      }
      setGameForm(EMPTY_GAME_FORM); setShowGameForm(false); setEditingGameId(null);
      await loadGames();
    } catch (e: any) {
      flash(e.message || "Failed to save game", "error");
    } finally {
      setGameSaving(false);
    }
  };

  const handleGameEdit = (game: Game) => {
    setGameForm({ id: game.id, name: game.name, image_url: game.image_url, size: game.size, source: game.source || "" });
    setEditingGameId(game.id); setShowGameForm(true);
  };

  const handleGameDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try { await deleteGame(id); flash("Game deleted", "success"); await loadGames(); }
    catch { flash("Failed to delete", "error"); }
  };

  // Hard drive CRUD
  const handleDriveSave = async () => {
    if (!driveForm.id.trim() || !driveForm.name.trim() || !driveForm.capacity.trim() || !driveForm.type.trim() || !driveForm.speed.trim() || !driveForm.price.trim()) {
      flash("All required fields must be filled", "error"); return;
    }
    setDriveSaving(true);
    try {
      if (editingDriveId) {
        await updateHardDrive(editingDriveId, { name: driveForm.name, image_url: driveForm.image_url, capacity: driveForm.capacity, type: driveForm.type, speed: driveForm.speed, price: driveForm.price, description: driveForm.description });
        flash("Hard drive updated!", "success");
      } else {
        await addHardDrive({ id: driveForm.id, name: driveForm.name, image_url: driveForm.image_url, capacity: driveForm.capacity, type: driveForm.type, speed: driveForm.speed, price: driveForm.price, description: driveForm.description });
        flash("Hard drive added!", "success");
      }
      setDriveForm(EMPTY_HD_FORM); setShowDriveForm(false); setEditingDriveId(null);
      await loadDrives();
    } catch (e: any) {
      flash(e.message || "Failed to save hard drive", "error");
    } finally {
      setDriveSaving(false);
    }
  };

  const handleDriveEdit = (drive: HardDrive) => {
    setDriveForm({ id: drive.id, name: drive.name, image_url: drive.image_url, capacity: drive.capacity, type: drive.type, speed: drive.speed, price: drive.price, description: drive.description || "" });
    setEditingDriveId(drive.id); setShowDriveForm(true);
  };

  const handleDriveDelete = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try { await deleteHardDrive(id); flash("Hard drive deleted", "success"); await loadDrives(); }
    catch { flash("Failed to delete", "error"); }
  };

  const copySQL = () => {
    navigator.clipboard.writeText(SQL_SETUP);
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  const inp = "w-full px-3 py-2.5 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:ring-1 focus:ring-primary";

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
              <p className="text-sm text-foreground/50 mt-1">Pixel PC — Management</p>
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

      <div className="border-b border-border bg-card/50 sticky top-16 z-40">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-black text-foreground">Admin Panel</span>
            <div className="flex gap-1">
              {([
                { key: "games", label: "Games" },
                { key: "hard_drives", label: "Hard Drives" },
                { key: "setup", label: "DB Setup" },
              ] as const).map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${activeTab === key ? "bg-primary text-primary-foreground" : "text-foreground/60 hover:text-foreground"}`}
                >
                  {label}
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
        {success && (
          <div className="mb-4 flex items-center gap-2 px-4 py-3 bg-green-500/15 border border-green-500/30 rounded-xl text-green-400 text-sm">
            <CheckCircle className="w-4 h-4 flex-shrink-0" />{success}
          </div>
        )}
        {error && (
          <div className="mb-4 flex items-center gap-2 px-4 py-3 bg-destructive/15 border border-destructive/30 rounded-xl text-destructive text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />{error}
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
                Supabase is not configured yet — data falls back to samples
              </div>
            )}

            {[
              {
                step: "1", title: "Create a free Supabase account",
                content: (
                  <a href="https://supabase.com" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:underline font-medium">
                    Go to supabase.com and sign up for free <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ),
              },
              {
                step: "2", title: "Create a new project",
                content: <p className="text-sm text-foreground/60">Click "New Project", choose a name (e.g. <code className="bg-muted px-1 rounded">pixelpc</code>), set a database password, and wait ~2 minutes.</p>,
              },
              {
                step: "3", title: "Run the database setup SQL",
                content: (
                  <div>
                    <p className="text-sm text-foreground/60 mb-3">In Supabase dashboard → <strong>SQL Editor</strong> → <strong>New query</strong>, paste and run:</p>
                    <div className="relative">
                      <pre className="bg-muted rounded-lg p-4 text-xs text-foreground/80 overflow-x-auto whitespace-pre-wrap">{SQL_SETUP}</pre>
                      <button onClick={copySQL} className="absolute top-2 right-2 p-1.5 bg-card border border-border rounded-lg hover:bg-muted transition-colors">
                        {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                ),
              },
              {
                step: "4", title: "Get your API keys",
                content: <p className="text-sm text-foreground/60">Go to <strong>Project Settings → API</strong>. Copy your <strong>Project URL</strong> and <strong>anon / public key</strong>.</p>,
              },
              {
                step: "5", title: "Add keys to Replit Secrets",
                content: (
                  <div className="text-sm text-foreground/60 space-y-2">
                    <p>In Replit, open the <strong>Secrets</strong> tab (lock icon) and add:</p>
                    <ul className="space-y-1 font-mono text-xs bg-muted rounded-lg p-3">
                      <li><span className="text-primary">VITE_SUPABASE_URL</span> = your Project URL</li>
                      <li><span className="text-primary">VITE_SUPABASE_ANON_KEY</span> = your anon key</li>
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
                <p className="text-foreground/50 text-sm">{isSupabaseConfigured ? `${games.length} game${games.length !== 1 ? "s" : ""} in database` : "Supabase not configured"}</p>
              </div>
              {isSupabaseConfigured && !showGameForm && (
                <button
                  onClick={() => { setGameForm(EMPTY_GAME_FORM); setEditingGameId(null); setShowGameForm(true); }}
                  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl transition-all text-sm"
                >
                  <Plus className="w-4 h-4" />Add Game
                </button>
              )}
            </div>

            {!isSupabaseConfigured && (
              <div className="bg-card border border-border rounded-xl p-8 text-center space-y-3">
                <AlertCircle className="w-10 h-10 text-yellow-400 mx-auto" />
                <p className="text-foreground/60">Database not connected.</p>
                <button onClick={() => setActiveTab("setup")} className="text-primary hover:underline text-sm font-medium">Go to Setup Guide →</button>
              </div>
            )}

            {showGameForm && isSupabaseConfigured && (
              <div className="bg-card border border-primary/30 rounded-xl p-6 space-y-4">
                <h3 className="font-bold text-lg">{editingGameId ? "Edit Game" : "Add New Game"}</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">
                      Game ID (slug) {editingGameId && <span className="text-foreground/40">— cannot change</span>}
                    </label>
                    <input
                      value={gameForm.id}
                      onChange={(e) => setGameForm({ ...gameForm, id: e.target.value.toLowerCase().replace(/\s+/g, "-") })}
                      disabled={!!editingGameId}
                      placeholder="e.g. red-dead-redemption-2"
                      className={inp + " disabled:opacity-50"}
                    />
                    <p className="text-[10px] text-foreground/40 mt-1">Use hyphens, no spaces.</p>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Game Name</label>
                    <input value={gameForm.name} onChange={(e) => setGameForm({ ...gameForm, name: e.target.value })} placeholder="e.g. Red Dead Redemption 2" className={inp} />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Image URL</label>
                    <input value={gameForm.image_url} onChange={(e) => setGameForm({ ...gameForm, image_url: e.target.value })} placeholder="https://..." className={inp} />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Size</label>
                    <input value={gameForm.size} onChange={(e) => setGameForm({ ...gameForm, size: e.target.value })} placeholder="e.g. 120GB" className={inp} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Source</label>
                    <input value={gameForm.source} onChange={(e) => setGameForm({ ...gameForm, source: e.target.value })} placeholder="e.g. FitGirl, DODI, or https://..." className={inp} />
                    <p className="text-[10px] text-foreground/40 mt-1">The repack source or download link.</p>
                  </div>
                </div>

                {gameForm.image_url && (
                  <div>
                    <p className="text-xs text-foreground/60 mb-1">Preview:</p>
                    <img src={gameForm.image_url} alt="preview" className="w-32 h-20 object-cover rounded-lg border border-border" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  </div>
                )}

                <div className="flex gap-3">
                  <button onClick={handleGameSave} disabled={gameSaving} className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground font-bold rounded-xl text-sm transition-all">
                    {gameSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                    {gameSaving ? "Saving..." : editingGameId ? "Save Changes" : "Add Game"}
                  </button>
                  <button onClick={() => { setShowGameForm(false); setEditingGameId(null); setGameForm(EMPTY_GAME_FORM); }} className="px-5 py-2.5 bg-muted border border-border hover:border-foreground/30 text-foreground font-medium rounded-xl text-sm transition-colors">
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {isSupabaseConfigured && (
              gamesLoading ? (
                <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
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
                        <th className="px-4 py-3 text-left text-xs font-bold text-foreground/50 uppercase tracking-wider hidden md:table-cell">Size</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-foreground/50 uppercase tracking-wider hidden lg:table-cell">Source</th>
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
                          <td className="px-4 py-3 text-sm text-secondary font-bold hidden md:table-cell">{game.size}</td>
                          <td className="px-4 py-3 text-xs text-foreground/50 hidden lg:table-cell">{game.source || "—"}</td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2 justify-end">
                              <button onClick={() => handleGameEdit(game)} className="p-1.5 hover:bg-primary/20 text-primary rounded-lg transition-colors"><Pencil className="w-4 h-4" /></button>
                              <button onClick={() => handleGameDelete(game.id, game.name)} className="p-1.5 hover:bg-destructive/20 text-destructive rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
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

        {/* HARD DRIVES TAB */}
        {activeTab === "hard_drives" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Hard Drives</h2>
                <p className="text-foreground/50 text-sm">{isSupabaseConfigured ? `${drives.length} product${drives.length !== 1 ? "s" : ""} in database` : "Supabase not configured"}</p>
              </div>
              {isSupabaseConfigured && !showDriveForm && (
                <button
                  onClick={() => { setDriveForm(EMPTY_HD_FORM); setEditingDriveId(null); setShowDriveForm(true); }}
                  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl transition-all text-sm"
                >
                  <Plus className="w-4 h-4" />Add Hard Drive
                </button>
              )}
            </div>

            {!isSupabaseConfigured && (
              <div className="bg-card border border-border rounded-xl p-8 text-center space-y-3">
                <AlertCircle className="w-10 h-10 text-yellow-400 mx-auto" />
                <p className="text-foreground/60">Database not connected.</p>
                <button onClick={() => setActiveTab("setup")} className="text-primary hover:underline text-sm font-medium">Go to Setup Guide →</button>
              </div>
            )}

            {showDriveForm && isSupabaseConfigured && (
              <div className="bg-card border border-primary/30 rounded-xl p-6 space-y-4">
                <h3 className="font-bold text-lg">{editingDriveId ? "Edit Hard Drive" : "Add New Hard Drive"}</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">
                      ID (slug) {editingDriveId && <span className="text-foreground/40">— cannot change</span>}
                    </label>
                    <input
                      value={driveForm.id}
                      onChange={(e) => setDriveForm({ ...driveForm, id: e.target.value.toLowerCase().replace(/\s+/g, "-") })}
                      disabled={!!editingDriveId}
                      placeholder="e.g. wd-blue-1tb"
                      className={inp + " disabled:opacity-50"}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Product Name</label>
                    <input value={driveForm.name} onChange={(e) => setDriveForm({ ...driveForm, name: e.target.value })} placeholder="e.g. WD Blue 1TB" className={inp} />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Image URL</label>
                    <input value={driveForm.image_url} onChange={(e) => setDriveForm({ ...driveForm, image_url: e.target.value })} placeholder="https://..." className={inp} />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Capacity</label>
                    <input value={driveForm.capacity} onChange={(e) => setDriveForm({ ...driveForm, capacity: e.target.value })} placeholder="e.g. 1TB, 2TB, 500GB" className={inp} />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Type</label>
                    <select value={driveForm.type} onChange={(e) => setDriveForm({ ...driveForm, type: e.target.value })} className={inp}>
                      <option value="HDD">HDD</option>
                      <option value="SATA SSD">SATA SSD</option>
                      <option value="NVMe SSD">NVMe SSD</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Speed</label>
                    <input value={driveForm.speed} onChange={(e) => setDriveForm({ ...driveForm, speed: e.target.value })} placeholder="e.g. 7200 RPM / 550 MB/s" className={inp} />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Price</label>
                    <input value={driveForm.price} onChange={(e) => setDriveForm({ ...driveForm, price: e.target.value })} placeholder="e.g. 350 EGP" className={inp} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-foreground/60 uppercase tracking-wider mb-1 block">Description</label>
                    <textarea value={driveForm.description} onChange={(e) => setDriveForm({ ...driveForm, description: e.target.value })} placeholder="Short product description..." rows={2} className={inp + " resize-none"} />
                  </div>
                </div>

                {driveForm.image_url && (
                  <div>
                    <p className="text-xs text-foreground/60 mb-1">Preview:</p>
                    <img src={driveForm.image_url} alt="preview" className="w-32 h-20 object-cover rounded-lg border border-border" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  </div>
                )}

                <div className="flex gap-3">
                  <button onClick={handleDriveSave} disabled={driveSaving} className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground font-bold rounded-xl text-sm transition-all">
                    {driveSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                    {driveSaving ? "Saving..." : editingDriveId ? "Save Changes" : "Add Hard Drive"}
                  </button>
                  <button onClick={() => { setShowDriveForm(false); setEditingDriveId(null); setDriveForm(EMPTY_HD_FORM); }} className="px-5 py-2.5 bg-muted border border-border hover:border-foreground/30 text-foreground font-medium rounded-xl text-sm transition-colors">
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {isSupabaseConfigured && (
              drivesLoading ? (
                <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
              ) : drives.length === 0 ? (
                <div className="bg-card border border-border rounded-xl p-12 text-center text-foreground/50">
                  No hard drives yet. Click "Add Hard Drive" to get started.
                </div>
              ) : (
                <div className="bg-card border border-border rounded-xl overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="px-4 py-3 text-left text-xs font-bold text-foreground/50 uppercase tracking-wider">Image</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-foreground/50 uppercase tracking-wider">Name</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-foreground/50 uppercase tracking-wider hidden md:table-cell">Capacity</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-foreground/50 uppercase tracking-wider hidden md:table-cell">Type</th>
                        <th className="px-4 py-3 text-left text-xs font-bold text-foreground/50 uppercase tracking-wider hidden lg:table-cell">Price</th>
                        <th className="px-4 py-3 text-right text-xs font-bold text-foreground/50 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {drives.map((drive) => (
                        <tr key={drive.id} className="hover:bg-muted/30 transition-colors">
                          <td className="px-4 py-3">
                            {drive.image_url ? (
                              <img src={drive.image_url} alt={drive.name} className="w-16 h-10 object-cover rounded-lg border border-border" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                            ) : (
                              <div className="w-16 h-10 bg-muted rounded-lg border border-border flex items-center justify-center">
                                <HardDriveIcon className="w-5 h-5 text-foreground/30" />
                              </div>
                            )}
                          </td>
                          <td className="px-4 py-3 font-medium text-sm">{drive.name}</td>
                          <td className="px-4 py-3 text-sm text-secondary font-bold hidden md:table-cell">{drive.capacity}</td>
                          <td className="px-4 py-3 text-xs text-foreground/70 hidden md:table-cell">{drive.type}</td>
                          <td className="px-4 py-3 text-sm text-green-400 font-bold hidden lg:table-cell">{drive.price}</td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2 justify-end">
                              <button onClick={() => handleDriveEdit(drive)} className="p-1.5 hover:bg-primary/20 text-primary rounded-lg transition-colors"><Pencil className="w-4 h-4" /></button>
                              <button onClick={() => handleDriveDelete(drive.id, drive.name)} className="p-1.5 hover:bg-destructive/20 text-destructive rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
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
