import { useState } from "react";
import { MessageCircle, Plus, Eye, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import GamePreviewModal from "./GamePreviewModal";

interface GameCardProps {
  id: string;
  title: string;
  image: string;
  size: string;
  downloads: number;
  price: number;
}

export default function GameCard({ id, title, image, size, downloads, price }: GameCardProps) {
  const { addItem, removeItem, state } = useCart();
  const [showPreview, setShowPreview] = useState(false);
  const isInCart = state.items.some((item) => item.id === id);

  const handleToggleCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInCart) {
      removeItem(id);
    } else {
      addItem({ id, title, size, price, image });
    }
  };

  const handlePreview = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowPreview(true);
  };

  return (
    <>
      <Link to={`/game/${id}`} state={{ name: title, image_url: image, size }} className="block group">
        <div className="relative overflow-hidden flex flex-col h-full transition-all duration-300 bg-card border border-border rounded-xl hover:border-primary/50">
          <div className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-primary via-secondary to-transparent" />

          <div className="relative overflow-hidden aspect-video">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />

            {/* Size badge — clearer font */}
            <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/85 border border-secondary/50 backdrop-blur-sm">
              <span className="text-[13px] font-black tracking-wider text-secondary leading-none">
                {/\d/.test(size) && !/[a-zA-Z]/.test(size) ? `${size} GB` : size}
              </span>
            </div>

            {/* Preview eye button */}
            <button
              onClick={handlePreview}
              className="absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-lg bg-black/70 border border-white/15 flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary/60 hover:border-primary/60"
              aria-label="Preview"
            >
              <Eye className="w-3.5 h-3.5 text-white" />
            </button>
          </div>

          <div className="px-3 py-2.5 flex flex-col gap-2 border-t border-border flex-grow">
            <h3 className="text-xs font-bold text-white truncate" dir="ltr">
              {title}
            </h3>

            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  window.open("https://wa.me/201023456789", "_blank");
                }}
                className="w-9 h-9 rounded-lg bg-green-500/15 border border-green-500/45 flex items-center justify-center hover:bg-green-500/25 transition-all"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-green-500" />
              </button>

              <div className="flex-1">
                <button
                  onClick={handleToggleCart}
                  className={`w-full px-3 py-2 rounded-lg border transition-all text-white text-[11px] font-black uppercase tracking-wide flex items-center justify-center gap-1 ${
                    isInCart
                      ? "bg-destructive/80 border-destructive hover:bg-destructive"
                      : "bg-primary border-primary/80 hover:bg-primary/90"
                  }`}
                >
                  {isInCart ? <X className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                  {isInCart ? "Remove" : "Add"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Link>

      {showPreview && (
        <GamePreviewModal
          game={{ id, title, image, size }}
          onClose={() => setShowPreview(false)}
        />
      )}
    </>
  );
}
