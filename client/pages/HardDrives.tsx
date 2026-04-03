import { useState, useEffect } from "react";
import { HardDrive as HardDriveIcon, Loader2, MessageCircle, Zap, Database, Tag } from "lucide-react";
import { getHardDrives, HardDrive, isSupabaseConfigured } from "@/lib/supabase";

const SAMPLE_HARD_DRIVES: HardDrive[] = [
  {
    id: "wd-blue-1tb",
    name: "WD Blue 1TB",
    image_url: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=300&fit=crop",
    capacity: "1TB",
    type: "HDD",
    speed: "7200 RPM",
    price: "350 EGP",
    description: "Reliable everyday storage solution. Perfect for storing games and media.",
  },
  {
    id: "seagate-barracuda-2tb",
    name: "Seagate Barracuda 2TB",
    image_url: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=400&h=300&fit=crop",
    capacity: "2TB",
    type: "HDD",
    speed: "7200 RPM",
    price: "550 EGP",
    description: "High capacity HDD ideal for large game libraries. Great value for storage.",
  },
  {
    id: "samsung-970-evo-500gb",
    name: "Samsung 970 EVO 500GB",
    image_url: "https://images.unsplash.com/photo-1562976540-1502c2145851?w=400&h=300&fit=crop",
    capacity: "500GB",
    type: "NVMe SSD",
    speed: "3500 MB/s",
    price: "950 EGP",
    description: "Blazing fast NVMe SSD. Cut loading times drastically in all your games.",
  },
  {
    id: "wd-black-4tb",
    name: "WD Black 4TB",
    image_url: "https://images.unsplash.com/photo-1601737487795-dab272f52420?w=400&h=300&fit=crop",
    capacity: "4TB",
    type: "HDD",
    speed: "7200 RPM",
    price: "1100 EGP",
    description: "Performance HDD designed for gaming. Massive storage for serious gamers.",
  },
  {
    id: "kingston-a2000-1tb",
    name: "Kingston A2000 1TB",
    image_url: "https://images.unsplash.com/photo-1602526219423-0f1d4f1a3db0?w=400&h=300&fit=crop",
    capacity: "1TB",
    type: "NVMe SSD",
    speed: "2200 MB/s",
    price: "1300 EGP",
    description: "Affordable NVMe SSD with excellent read/write speeds for gaming performance.",
  },
  {
    id: "crucial-mx500-500gb",
    name: "Crucial MX500 500GB",
    image_url: "https://images.unsplash.com/photo-1563212032-9b1b0ed7e60d?w=400&h=300&fit=crop",
    capacity: "500GB",
    type: "SATA SSD",
    speed: "560 MB/s",
    price: "700 EGP",
    description: "Reliable SATA SSD that upgrades your system with fast, consistent performance.",
  },
];

const typeColors: Record<string, string> = {
  "HDD": "text-blue-400 bg-blue-400/10 border-blue-400/30",
  "SATA SSD": "text-green-400 bg-green-400/10 border-green-400/30",
  "NVMe SSD": "text-purple-400 bg-purple-400/10 border-purple-400/30",
};

export default function HardDrives() {
  const [drives, setDrives] = useState<HardDrive[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingDB, setUsingDB] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        if (isSupabaseConfigured) {
          const dbDrives = await getHardDrives();
          if (dbDrives.length > 0) {
            setDrives(dbDrives);
            setUsingDB(true);
          } else {
            setDrives(SAMPLE_HARD_DRIVES);
          }
        } else {
          setDrives(SAMPLE_HARD_DRIVES);
        }
      } catch {
        setDrives(SAMPLE_HARD_DRIVES);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen">
      <div className="h-16" />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Hard Drives & Storage</h1>
            <p className="text-foreground/50 mt-1 text-sm">
              High-performance storage solutions for gaming
            </p>
          </div>
          {!usingDB && (
            <span className="text-xs text-foreground/40 bg-muted px-3 py-1.5 rounded-full">
              Sample products
            </span>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center space-y-4">
              <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
              <p className="text-foreground/60">Loading products...</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-20 lg:pb-8">
            {drives.map((drive) => (
              <div
                key={drive.id}
                className="group bg-card border border-border hover:border-primary/50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 flex flex-col"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-primary via-secondary to-transparent" />

                {/* Image */}
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <img
                    src={drive.image_url}
                    alt={drive.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "";
                      (e.target as HTMLImageElement).parentElement!.innerHTML =
                        '<div class="w-full h-full flex items-center justify-center"><svg class="w-12 h-12 text-foreground/20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg></div>';
                    }}
                  />
                  {/* Type badge */}
                  <div className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg border text-xs font-bold backdrop-blur-sm ${typeColors[drive.type] || "text-foreground/70 bg-black/70 border-white/15"}`}>
                    {drive.type}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col gap-3 flex-grow">
                  <h3 className="font-bold text-foreground text-base">{drive.name}</h3>

                  {drive.description && (
                    <p className="text-xs text-foreground/60 leading-relaxed">{drive.description}</p>
                  )}

                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-muted/50 rounded-lg p-2 text-center">
                      <Database className="w-3.5 h-3.5 text-secondary mx-auto mb-1" />
                      <p className="text-[10px] text-foreground/50">Capacity</p>
                      <p className="text-xs font-bold text-secondary">{drive.capacity}</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-2 text-center">
                      <Zap className="w-3.5 h-3.5 text-primary mx-auto mb-1" />
                      <p className="text-[10px] text-foreground/50">Speed</p>
                      <p className="text-xs font-bold text-primary leading-tight">{drive.speed}</p>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-2 text-center">
                      <Tag className="w-3.5 h-3.5 text-green-400 mx-auto mb-1" />
                      <p className="text-[10px] text-foreground/50">Price</p>
                      <p className="text-xs font-bold text-green-400">{drive.price}</p>
                    </div>
                  </div>

                  <a
                    href="https://wa.me/201559665337"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto flex items-center justify-center gap-2 w-full py-2.5 bg-green-500/15 border border-green-500/40 hover:bg-green-500/25 text-green-400 font-bold rounded-xl text-sm transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
