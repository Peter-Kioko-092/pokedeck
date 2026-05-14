import PokemonDetail from "./components/PokemonDetail";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  return {
    title: `${params.name.charAt(0).toUpperCase() + params.name.slice(1)} — Pokédex`,
  };
}

export default async function PokemonPage({ params }) {
  const res = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${params.name}`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) notFound();

  const data = await res.json();

  const stats = {
    height: (data.height / 3.048).toFixed(1),
    weight: (data.weight / 10).toFixed(1),
    exp: data.base_experience,
    hp: data.stats[0].base_stat,
    attack: data.stats[1].base_stat,
    defence: data.stats[2].base_stat,
    splAttack: data.stats[3].base_stat,
    splDefence: data.stats[4].base_stat,
    speed: data.stats[5].base_stat,
  };

  return <PokemonDetail pokemon={data} stats={stats} />;
}