import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Instagram, Heart, Mic } from "lucide-react";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";

// ─── Types ───────────────────────────────────────────────────────────────────

interface Video {
  id: number;
  comedian_id: number;
  ig_shortcode: string;
  is_featured: boolean;
}

interface Comedian {
  id: number;
  name: string;
  profile_url?: string;
  voting_url?: string;
  bio?: string;
  videos?: Video[];
}

// ─── Static fallback data (used when backend is offline) ─────────────────────

const MOCK_COMEDIANS: Comedian[] = [
  {
    id: 1,
    name: "Sharar Shayor",
    profile_url: "https://www.instagram.com/shararshayor/",
    voting_url: "https://www.marveloftomorrow.com/nominees/shayor",
    bio: "One of Bangladesh's finest stand-up comedians. Watch their latest reels and cast your vote in the LaughVerse!",
    videos: [
      { id: 101, comedian_id: 1, ig_shortcode: "DWmL6nHST81", is_featured: true },
      { id: 102, comedian_id: 1, ig_shortcode: "DVZBgvPE2fd", is_featured: false },
      { id: 103, comedian_id: 1, ig_shortcode: "DPrHnO9k_XD", is_featured: false },
      { id: 104, comedian_id: 1, ig_shortcode: "DMFw2iryypX", is_featured: false },
      { id: 105, comedian_id: 1, ig_shortcode: "DLaCSPQyztr", is_featured: false },
      { id: 106, comedian_id: 1, ig_shortcode: "DHgf_IqSQDX", is_featured: false },
      { id: 107, comedian_id: 1, ig_shortcode: "DG0-5YoyUwx", is_featured: false },
      { id: 108, comedian_id: 1, ig_shortcode: "DC4CnYuyNcF", is_featured: false },
      { id: 109, comedian_id: 1, ig_shortcode: "DBWPl2pS4jf", is_featured: false },
      { id: 110, comedian_id: 1, ig_shortcode: "DA0-A3eyF19", is_featured: false },
      { id: 111, comedian_id: 1, ig_shortcode: "C9AiS8tSTxW", is_featured: false },
      { id: 112, comedian_id: 1, ig_shortcode: "C8pZq5qyLhM", is_featured: false },
      { id: 113, comedian_id: 1, ig_shortcode: "C5kiq2pylRt", is_featured: false },
      { id: 114, comedian_id: 1, ig_shortcode: "C5Ky8XyySpJ", is_featured: false },
      { id: 115, comedian_id: 1, ig_shortcode: "CzqWY79SCTj", is_featured: false },
      { id: 116, comedian_id: 1, ig_shortcode: "Cy3V_6pSHRZ", is_featured: false },
    ],
  },
  {
    id: 2,
    name: "Khondokar Zubayer",
    profile_url: "https://www.instagram.com/_zubidubi/",
    voting_url: "https://www.marveloftomorrow.com/nominees/k-zubayer",
    bio: "One of Bangladesh's finest stand-up comedians. Watch their latest reels and cast your vote in the LaughVerse!",
    videos: [
      { id: 201, comedian_id: 2, ig_shortcode: "DUTJTwaE0Xk", is_featured: true },
      { id: 202, comedian_id: 2, ig_shortcode: "C_0nrx3SPqZ", is_featured: false },
      { id: 203, comedian_id: 2, ig_shortcode: "DWyx_FFk1Si", is_featured: false },
      { id: 204, comedian_id: 2, ig_shortcode: "DWl1k2VEzgG", is_featured: false },
      { id: 205, comedian_id: 2, ig_shortcode: "DWTo_BIE2j0", is_featured: false },
      { id: 206, comedian_id: 2, ig_shortcode: "DWO3d9oEwY5", is_featured: false },
      { id: 207, comedian_id: 2, ig_shortcode: "DVvYPImE4-S", is_featured: false },
      { id: 208, comedian_id: 2, ig_shortcode: "DVgVMiSk-7C", is_featured: false },
      { id: 209, comedian_id: 2, ig_shortcode: "DVWTxzCE4HC", is_featured: false },
      { id: 210, comedian_id: 2, ig_shortcode: "DU0vWfsAsQv", is_featured: false },
      { id: 211, comedian_id: 2, ig_shortcode: "DUnRDdYkxVW", is_featured: false },
      { id: 212, comedian_id: 2, ig_shortcode: "DRmrXydEzNT", is_featured: false },
      { id: 213, comedian_id: 2, ig_shortcode: "DQwlKMzE_8m", is_featured: false },
      { id: 214, comedian_id: 2, ig_shortcode: "DQb-zAYkxLS", is_featured: false },
      { id: 215, comedian_id: 2, ig_shortcode: "DMdGS1dIrwM", is_featured: false },
      { id: 216, comedian_id: 2, ig_shortcode: "DIOxs2-yLkJ", is_featured: false },
      { id: 217, comedian_id: 2, ig_shortcode: "DHOd0zGS9lT", is_featured: false },
      { id: 218, comedian_id: 2, ig_shortcode: "DHL-NfYySjS", is_featured: false },
      { id: 219, comedian_id: 2, ig_shortcode: "C_vf7xxSUo5", is_featured: false },
      { id: 220, comedian_id: 2, ig_shortcode: "C-X7F77SR_S", is_featured: false },
      { id: 221, comedian_id: 2, ig_shortcode: "C6MO0WGS4Bq", is_featured: false },
      { id: 222, comedian_id: 2, ig_shortcode: "C2cs3Amyytk", is_featured: false },
      { id: 223, comedian_id: 2, ig_shortcode: "C2Ko3fJSmQ_", is_featured: false },
      { id: 224, comedian_id: 2, ig_shortcode: "C0jlq9wPWDI", is_featured: false },
    ],
  },
  {
    id: 3,
    name: "Tashdid Ashrar Dip",
    profile_url: "https://www.instagram.com/tashdidd_/",
    voting_url: "https://www.marveloftomorrow.com/nominees/tashdid-ashrar",
    bio: "One of Bangladesh's finest stand-up comedians. Watch their latest reels and cast your vote in the LaughVerse!",
    videos: [
      { id: 301, comedian_id: 3, ig_shortcode: "DZc_ZaejwXU", is_featured: true },
      { id: 302, comedian_id: 3, ig_shortcode: "DXMwUtTEajp", is_featured: false },
      { id: 303, comedian_id: 3, ig_shortcode: "DXE5stxlnG2", is_featured: false },
      { id: 304, comedian_id: 3, ig_shortcode: "DUnp-sRlcve", is_featured: false },
      { id: 305, comedian_id: 3, ig_shortcode: "DUDvN5Wgoo0", is_featured: false },
      { id: 306, comedian_id: 3, ig_shortcode: "DT7zuDEEgNu", is_featured: false },
      { id: 307, comedian_id: 3, ig_shortcode: "DTxjnIWjf6D", is_featured: false },
      { id: 308, comedian_id: 3, ig_shortcode: "DIlXNfsBgUc", is_featured: false },
    ],
  },
];

// ─── API fetch ────────────────────────────────────────────────────────────────

async function fetchComedians(): Promise<Comedian[]> {
  // VITE_API_URL is declared by vite/client types via ImportMetaEnv
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
  const res = await fetch(`${apiUrl}/api/comedians`);
  if (!res.ok) throw new Error("API error");
  return res.json() as Promise<Comedian[]>;
}


// ─── Route ────────────────────────────────────────────────────────────────────

export const Route = createFileRoute("/")({
  component: Index,
});

// ─── Page component ───────────────────────────────────────────────────────────

function Index() {
  const { data: serverData, isLoading, error } = useQuery<Comedian[], Error>({
    queryKey: ["comedians"],
    queryFn: fetchComedians,
    retry: 1,
  });

  const [activeId, setActiveId] = useState<number | null>(null);

  if (isLoading) {
    return (
      <div className="min-h-screen text-foreground">
        <Navbar />
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-t-neon-pink border-r-transparent border-b-transparent border-l-transparent drop-shadow-[0_0_10px_var(--neon-pink)]" />
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-neon-cyan animate-pulse">
            Loading LaughVerse...
          </p>
        </div>
      </div>
    );
  }

  const isOffline = Boolean(error) || !serverData || serverData.length === 0;
  const comedians: Comedian[] = isOffline ? MOCK_COMEDIANS : (serverData as Comedian[]);

  const currentId = activeId ?? comedians[0]!.id;
  const comedian: Comedian = comedians.find((c) => c.id === currentId) ?? comedians[0]!;
  const shortcodes: string[] = comedian.videos?.map((v) => v.ig_shortcode) ?? [];

  return (
    <div className="min-h-screen text-foreground">
      <Navbar isOffline={isOffline} />
      <ComedianSelector active={currentId} onSelect={setActiveId} comedians={comedians} />
      <Hero comedian={comedian} />
      {shortcodes.length > 0 && <VideoGrid shortcodes={shortcodes} />}
      <footer className="mx-auto max-w-7xl px-4 pb-10 pt-4 text-center text-sm text-muted-foreground">
        LaughVerse {new Date().getFullYear()}
      </footer>
    </div>
  );
}

// ─── Components ───────────────────────────────────────────────────────────────

function Navbar({ isOffline }: { isOffline?: boolean }) {
  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-4">
        <div className="flex items-center gap-2">
          <Mic className="h-6 w-6 text-neon-pink drop-shadow-[0_0_10px_var(--neon-pink)]" />
          <span className="text-xl font-extrabold tracking-wider">
            <span className="bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan bg-clip-text text-transparent">
              LAUGH
            </span>
            <span className="text-neon-yellow drop-shadow-[0_0_8px_var(--neon-yellow)]">VERSE</span>
          </span>
          {isOffline && (
            <span className="ml-2 rounded border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-400">
              Demo
            </span>
          )}
        </div>
        <span className="hidden text-xs font-bold uppercase tracking-[0.3em] text-neon-cyan sm:inline">BD</span>
      </div>
    </nav>
  );
}

function ComedianSelector({
  active,
  onSelect,
  comedians,
}: {
  active: number;
  onSelect: (id: number) => void;
  comedians: Comedian[];
}) {
  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex gap-3 overflow-x-auto px-4 py-5 no-scrollbar">
        {comedians.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelect(c.id)}
            className={cn(
              "whitespace-nowrap rounded-full border-2 px-5 py-2.5 text-sm font-bold transition-all",
              active === c.id
                ? "border-neon-pink bg-neon-pink/15 text-neon-pink shadow-[0_0_20px_color-mix(in_oklch,var(--neon-pink)_55%,transparent)]"
                : "border-border bg-card/50 text-muted-foreground hover:border-neon-cyan hover:text-neon-cyan",
            )}
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}

function Hero({ comedian }: { comedian: Comedian }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-4 pt-8 md:pt-12">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.4em] text-neon-cyan">✦ Now Spotlighting</p>
      <h1 className="bg-gradient-to-r from-neon-pink via-neon-yellow to-neon-cyan bg-clip-text text-5xl font-black tracking-tight text-transparent drop-shadow-[0_0_30px_color-mix(in_oklch,var(--neon-pink)_40%,transparent)] md:text-7xl">
        {comedian.name}
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        {comedian.bio ??
          "One of Bangladesh's finest stand-up comedians. Watch their latest reels and cast your vote in the LaughVerse!"}
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        {comedian.voting_url && (
          <a
            href={comedian.voting_url}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-pulse-glow inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-pink to-neon-purple px-6 py-3 font-bold text-primary-foreground transition-transform hover:scale-105"
          >
            <Heart className="h-4 w-4 fill-current" />
            Vote for {comedian.name}
          </a>
        )}
        {comedian.profile_url && (
          <a
            href={comedian.profile_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-neon-cyan bg-card/40 px-6 py-3 font-bold text-neon-cyan transition-colors hover:bg-neon-cyan/10"
          >
            <Instagram className="h-4 w-4" />
            Follow
          </a>
        )}
      </div>
    </section>
  );
}

function VideoGrid({ shortcodes }: { shortcodes: string[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-8">
      <h2 className="mb-8 text-2xl font-black tracking-tight">
        <span className="text-neon-yellow">★</span> Latest Reels
      </h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shortcodes.map((code) => (
          <ReelCard key={code} shortcode={code} />
        ))}
      </div>
    </section>
  );
}

function ReelCard({ shortcode }: { shortcode: string }) {
  return (
    <div className="group overflow-hidden rounded-2xl border-2 border-border bg-card p-1 backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:border-neon-pink hover:shadow-[0_0_30px_color-mix(in_oklch,var(--neon-pink)_45%,transparent)]">
      <iframe
        src={`https://www.instagram.com/p/${shortcode}/embed/captioned`}
        loading="lazy"
        width="100%"
        height="580"
        className="rounded-xl border-0"
        title={`Instagram reel ${shortcode}`}
      />
    </div>
  );
}
