import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const isSupabaseConfigured = !!(
  supabaseUrl && supabaseUrl.startsWith("https://") &&
  supabaseAnonKey && supabaseAnonKey.length > 10
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface Game {
  id: string;
  name: string;
  image_url: string;
  size: string;
  source?: string;
  created_at?: string;
}

export const getGames = async (): Promise<Game[]> => {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("games")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
};

export const addGame = async (game: Omit<Game, "created_at">): Promise<void> => {
  if (!supabase) throw new Error("Supabase not configured");
  const { error } = await supabase.from("games").insert(game);
  if (error) throw error;
};

export const updateGame = async (id: string, updates: Partial<Game>): Promise<void> => {
  if (!supabase) throw new Error("Supabase not configured");
  const { error } = await supabase.from("games").update(updates).eq("id", id);
  if (error) throw error;
};

export const deleteGame = async (id: string): Promise<void> => {
  if (!supabase) throw new Error("Supabase not configured");
  const { error } = await supabase.from("games").delete().eq("id", id);
  if (error) throw error;
};

export const getGameById = async (id: string): Promise<Game | null> => {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("games")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return null;
  return data;
};

export interface HardDrive {
  id: string;
  name: string;
  image_url: string;
  capacity: string;
  type: string;
  speed: string;
  price: string;
  description?: string;
  created_at?: string;
}

export const getHardDrives = async (): Promise<HardDrive[]> => {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("hard_drives")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
};

export const addHardDrive = async (hd: Omit<HardDrive, "created_at">): Promise<void> => {
  if (!supabase) throw new Error("Supabase not configured");
  const { error } = await supabase.from("hard_drives").insert(hd);
  if (error) throw error;
};

export const updateHardDrive = async (id: string, updates: Partial<HardDrive>): Promise<void> => {
  if (!supabase) throw new Error("Supabase not configured");
  const { error } = await supabase.from("hard_drives").update(updates).eq("id", id);
  if (error) throw error;
};

export const deleteHardDrive = async (id: string): Promise<void> => {
  if (!supabase) throw new Error("Supabase not configured");
  const { error } = await supabase.from("hard_drives").delete().eq("id", id);
  if (error) throw error;
};
