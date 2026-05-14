import Image from "next/image";
import Link from "next/link";
import Stats from "./Stats";
import styles from "./PokemonDetail.module.css";

const COLOURS = {
    normal: "#A8A77A",
    fire: "#EE8130",
    water: "#6390F0",
    electric: "#F7D02C",
    grass: "#7AC74C",
    ice: "#96D9D6",
    fighting: "#C22E28",
    poison: "#A33EA1",
    ground: "#E2BF65",
    flying: "#A98FF3",
    psychic: "#F95587",
    bug: "#A6B91A",
    rock: "#B6A136",
    ghost: "#735797",
    dragon: "#6F35FC",
    dark: "#705746",
    steel: "#B7B7CE",
    fairy: "#D685AD",
};

export default function PokemonDetail({ pokemon, stats }) {
    const sprite = pokemon.sprites?.other?.home?.front_default;

    return (
        <div className={styles.page}>
            <div className={`maxWidth ${styles.inner}`}>
                <div className={styles.backRow}>
                    <Link href="/" className="btn">
                        ← Back
                    </Link>
                </div>

                <div className={styles.details}>
                    <div className={styles.info}>
                        <p className={styles.idLabel}>#{pokemon.id.toString().padStart(3, "0")}</p>
                        <h1 className={styles.name}>{pokemon.name}</h1>

                        <div className={styles.types}>
                            {pokemon.types.map((t, i) => (
                                <span
                                    key={i}
                                    className={styles.typeBadge}
                                    style={{ backgroundColor: COLOURS[t.type.name] ?? "#888" }}
                                >
                                    {t.type.name}
                                </span>
                            ))}
                        </div>

                        <Stats stats={stats} />
                    </div>

                    <div className={styles.imageWrap}>
                        {sprite && (
                            <Image
                                src={sprite}
                                alt={pokemon.name}
                                width={380}
                                height={380}
                                className={styles.sprite}
                                priority
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}