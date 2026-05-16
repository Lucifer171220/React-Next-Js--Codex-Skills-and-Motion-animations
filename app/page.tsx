import GameCursor from "@/components/GameCursor";
import MatchInterface from "@/components/MatchInterface";
import NeonHero from "@/components/NeonHero";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#03040d] text-white">
      <GameCursor />
      <NeonHero />
      <MatchInterface />
    </main>
  );
}
