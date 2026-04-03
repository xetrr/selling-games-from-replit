import { useEffect, useState } from "react";
import {
  X, Star, HardDrive, Loader2, ShoppingCart, ChevronLeft,
  ChevronRight, MessageCircle, ExternalLink,
} from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { searchGameByName, getGameScreenshots, getGameMovies, RAWGGame, RAWGMovie } from "@/services/rawg";

interface GamePreviewModalProps {
  game: { id: string; title: string; image: string; size: string; source?: string } | null;
  onClose: () => void;
}

export default function GamePreviewModal({ game, onClose }: GamePreviewModalProps) {
  const { addItem, removeItem, state } = useCart();
  const [rawg, setRawg] = useState<RAWGGame | null>(null);
  const [screenshots, setScreenshots] = useState<string[]>([]);
  const [movies, setMovies] = useState<RAWGMovie[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeShot, setActiveShot] = useState(0);

  const isInCart = game ? state.items.some((item) => item.id === game.id) : false;

  const handleToggleCart = () => {
    if (!game) return;
    if (isInCart) {
      removeItem(game.id);
    } else {
      addItem({ id: game.id, title: game.title, size: game.size, price: 0, image: game.image });
    }
  };

  useEffect(() => {
    if (!game) return;
    setRawg(null);
    setScreenshots([]);
    setMovies([]);
    setActiveShot(0);
    setLoading(true);

    const load = async () => {
      try {
        const rawgData = await searchGameByName(game.title);
        setRawg(rawgData);
        if (rawgData) {
          const [shots, vids] = await Promise.all([
            getGameScreenshots(rawgData.id),
            getGameMovies(rawgData.id),
          ]);
          setScreenshots(shots);
          setMovies(vids);
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [game?.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!game) return null;

  const allImages = game.image ? [game.image, ...screenshots] : screenshots;
  const prevShot = () => setActiveShot((i) => Math.max(0, i - 1));
  const nextShot = () => setActiveShot((i) => Math.min(allImages.length - 1, i + 1));

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <div
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 border border-white/15 flex items-center justify-center hover:bg-black/80 transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4 text-white" />
        </button>

        {/* Main image viewer */}
        <div className="relative aspect-video bg-black overflow-hidden rounded-t-2xl">
          {allImages.length > 0 ? (
            <img
              src={allImages[activeShot]}
              alt={game.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted">
              <HardDrive className="w-12 h-12 text-foreground/20" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />

          {allImages.length > 1 && (
            <>
              <button
                onClick={prevShot}
                disabled={activeShot === 0}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 border border-white/15 flex items-center justify-center disabled:opacity-30 hover:bg-black/80 transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-white" />
              </button>
              <button
                onClick={nextShot}
                disabled={activeShot === allImages.length - 1}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 border border-white/15 flex items-center justify-center disabled:opacity-30 hover:bg-black/80 transition-colors"
              >
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
                {allImages.slice(0, 8).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveShot(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${i === activeShot ? "bg-white w-4" : "bg-white/40"}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="p-6 space-y-5">
          {/* Title + badges */}
          <div>
            <h2 className="text-2xl font-black text-foreground mb-3">{game.title}</h2>
            <div className="flex flex-wrap gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary/15 border border-secondary/30 rounded-lg text-sm">
                <HardDrive className="w-3.5 h-3.5 text-secondary" />
                <span className="font-black text-secondary text-base tracking-wide">
                  {/\d/.test(game.size) && !/[a-zA-Z]/.test(game.size) ? `${game.size} GB` : game.size}
                </span>
              </div>
              {rawg?.rating ? (
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-500/10 border border-yellow-500/25 rounded-lg text-sm">
                  <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  <span className="font-bold text-yellow-300">{rawg.rating.toFixed(1)} / 5</span>
                </div>
              ) : null}
              {rawg?.metacritic ? (
                <div className={`px-3 py-1.5 rounded-lg border text-sm font-bold ${rawg.metacritic >= 75 ? "bg-green-500/15 border-green-500/30 text-green-400" : rawg.metacritic >= 50 ? "bg-yellow-500/15 border-yellow-500/30 text-yellow-400" : "bg-red-500/15 border-red-500/30 text-red-400"}`}>
                  Metacritic {rawg.metacritic}
                </div>
              ) : null}
              {rawg?.released ? (
                <div className="px-3 py-1.5 bg-card border border-border rounded-lg text-sm text-foreground/60">
                  {new Date(rawg.released).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                </div>
              ) : null}
            </div>
          </div>

          {/* Source */}
          {game.source && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-foreground/40 font-medium">Source:</span>
              {game.source.startsWith("http") ? (
                <a
                  href={game.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline flex items-center gap-1"
                >
                  {game.source.replace(/^https?:\/\//, "").split("/")[0]}
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span className="text-foreground/70 font-medium">{game.source}</span>
              )}
            </div>
          )}

          {/* Genres */}
          {rawg?.genres?.length ? (
            <div className="flex flex-wrap gap-1.5">
              {rawg.genres.map((g) => (
                <span key={g.id} className="px-2.5 py-1 bg-primary/10 border border-primary/20 rounded-full text-xs font-medium text-primary">
                  {g.name}
                </span>
              ))}
            </div>
          ) : null}

          {/* Loading state */}
          {loading && (
            <div className="flex items-center gap-3 text-foreground/50 text-sm py-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              Fetching game details...
            </div>
          )}

          {/* Description */}
          {rawg?.description_raw ? (
            <div>
              <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-2">About</h3>
              <p className="text-sm text-foreground/70 leading-relaxed line-clamp-4">
                {rawg.description_raw}
              </p>
            </div>
          ) : null}

          {/* Thumbnail grid of screenshots */}
          {screenshots.length > 1 && (
            <div>
              <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-2">Screenshots</h3>
              <div className="grid grid-cols-3 gap-2">
                {screenshots.slice(0, 6).map((shot, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveShot(allImages.indexOf(shot))}
                    className={`aspect-video overflow-hidden rounded-lg border-2 transition-all ${allImages[activeShot] === shot ? "border-primary" : "border-transparent hover:border-primary/50"}`}
                  >
                    <img src={shot} alt={`Screenshot ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Trailer */}
          {movies.length > 0 && movies[0].data && (
            <div>
              <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wider mb-2">Trailer</h3>
              <div className="relative rounded-xl overflow-hidden bg-black aspect-video">
                <video
                  controls
                  poster={movies[0].preview}
                  className="w-full h-full"
                  key={movies[0].id}
                >
                  <source src={movies[0].data.max || movies[0].data["480"]} type="video/mp4" />
                </video>
              </div>
            </div>
          )}

          {/* Dev / Publisher info */}
          {rawg && (rawg.developers?.length || rawg.publishers?.length || rawg.playtime) ? (
            <div className="grid grid-cols-2 gap-3 text-sm border-t border-border pt-4">
              {rawg.developers?.length ? (
                <div>
                  <p className="text-foreground/40 text-xs mb-1">Developer</p>
                  <p className="font-medium">{rawg.developers.map(d => d.name).join(", ")}</p>
                </div>
              ) : null}
              {rawg.publishers?.length ? (
                <div>
                  <p className="text-foreground/40 text-xs mb-1">Publisher</p>
                  <p className="font-medium">{rawg.publishers.map(p => p.name).join(", ")}</p>
                </div>
              ) : null}
              {rawg.playtime ? (
                <div>
                  <p className="text-foreground/40 text-xs mb-1">Avg. Playtime</p>
                  <p className="font-medium">{rawg.playtime}h</p>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Action buttons */}
          <div className="flex gap-3 pt-1">
            <button
              onClick={handleToggleCart}
              className={`flex-1 py-3 font-bold rounded-xl transition-all flex items-center justify-center gap-2 text-sm ${
                isInCart
                  ? "bg-destructive/80 hover:bg-destructive border border-destructive text-white"
                  : "bg-primary hover:bg-primary/90 text-primary-foreground hover:shadow-lg hover:shadow-primary/20"
              }`}
            >
              {isInCart ? <X className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
              {isInCart ? "Remove from Cart" : "Add to Cart"}
            </button>

            <button
              onClick={() => window.open("https://wa.me/201559665337", "_blank")}
              className="w-12 h-12 rounded-xl bg-green-500/15 border border-green-500/40 flex items-center justify-center hover:bg-green-500/25 transition-all flex-shrink-0"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5 text-green-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
