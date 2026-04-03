import GameCard from "@/components/GameCard";
import { Search, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { getGames, isSupabaseConfigured } from "@/lib/supabase";

const SAMPLE_GAMES = [
  { id: "resident-evil-2", name: "Resident Evil 2", image_url: "https://images.unsplash.com/photo-1578979881614-f4fb84857d11?w=400&h=225&fit=crop", size: "45GB" },
  { id: "resident-evil-3", name: "Resident Evil 3", image_url: "https://images.unsplash.com/photo-1585647347384-c0eb908cb4d8?w=400&h=225&fit=crop", size: "48GB" },
  { id: "resident-evil-4", name: "Resident Evil 4 Remake", image_url: "https://images.unsplash.com/photo-1534531173927-c81fca934829?w=400&h=225&fit=crop", size: "52GB" },
  { id: "resident-evil-village", name: "Resident Evil Village", image_url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=225&fit=crop", size: "50GB" },
  { id: "alan-wake-2", name: "Alan Wake 2", image_url: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=225&fit=crop", size: "90GB" },
  { id: "the-witcher-3", name: "The Witcher 3: Wild Hunt", image_url: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=225&fit=crop", size: "140GB" },
  { id: "cyberpunk-2077", name: "Cyberpunk 2077", image_url: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=225&fit=crop", size: "130GB" },
  { id: "elden-ring", name: "Elden Ring", image_url: "https://images.unsplash.com/photo-1552861561-340531ee7757?w=400&h=225&fit=crop", size: "60GB" },
  { id: "baldurs-gate-3", name: "Baldur's Gate 3", image_url: "https://images.unsplash.com/photo-1535889713233-33f3dda7b751?w=400&h=225&fit=crop", size: "150GB" },
  { id: "starfield", name: "Starfield", image_url: "https://images.unsplash.com/photo-1569163139394-de4798aa62b1?w=400&h=225&fit=crop", size: "125GB" },
  { id: "final-fantasy-16", name: "Final Fantasy XVI", image_url: "https://images.unsplash.com/photo-1614613535308-eb5fbd8f2c5c?w=400&h=225&fit=crop", size: "140GB" },
  { id: "tekken-8", name: "TEKKEN 8", image_url: "https://images.unsplash.com/photo-1577720643272-265a55e20cbb?w=400&h=225&fit=crop", size: "160GB" },
];

interface DisplayGame {
  id: string;
  name: string;
  image_url: string;
  size: string;
  source?: string;
}

export default function Games() {
  const [searchQuery, setSearchQuery] = useState("");
  const [games, setGames] = useState<DisplayGame[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingDB, setUsingDB] = useState(false);

  useEffect(() => {
    const loadGames = async () => {
      setLoading(true);
      try {
        if (isSupabaseConfigured) {
          const dbGames = await getGames();
          if (dbGames.length > 0) {
            setGames(dbGames);
            setUsingDB(true);
          } else {
            setGames(SAMPLE_GAMES);
            setUsingDB(false);
          }
        } else {
          setGames(SAMPLE_GAMES);
          setUsingDB(false);
        }
      } catch {
        setGames(SAMPLE_GAMES);
        setUsingDB(false);
      } finally {
        setLoading(false);
      }
    };
    loadGames();
  }, []);

  const filteredGames = games.filter((game) =>
    game.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <div className="h-16" />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">Game Data</h1>
          {!usingDB && (
            <span className="text-xs text-foreground/40 bg-muted px-3 py-1.5 rounded-full">
              Showing sample games
            </span>
          )}
        </div>

        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-xl text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
        </div>

        <div className="pb-20 lg:pb-8">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center space-y-4">
                <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
                <p className="text-foreground/60">Loading games...</p>
              </div>
            </div>
          ) : filteredGames.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
              {filteredGames.map((game) => (
                <GameCard
                  key={game.id}
                  id={game.id}
                  title={game.name}
                  image={game.image_url}
                  size={game.size}
                  downloads={0}
                  price={0}
                  source={game.source}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-foreground/60 text-lg">
                No games found matching "{searchQuery}"
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
