import Link from "next/link";
import Card from "./Card";
import styles from "./Feed.module.css";

export default function Feed({ pokemons }) {
    const sorted = [...pokemons].sort((a, b) => a.name.localeCompare(b.name));

    return (
        <section className={styles.feed}>
            {sorted.length === 0 && (
                <div className={styles.noResults}>No Pokémon found</div>
            )}
            {sorted.map((pokemon) => (
                <Link href={`/pokemon/${pokemon.name}`} key={pokemon.name}>
                    <Card data={pokemon} />
                </Link>
            ))}
        </section>
    );
}