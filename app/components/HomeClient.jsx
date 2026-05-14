"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Header from "./Header";
import Feed from "./Feed";
import styles from "./HomeClient.module.css";

export default function HomeClient({ pokemons: initialPokemons, offset }) {
    const router = useRouter();
    const [allPokemons, setAllPokemons] = useState(initialPokemons);
    const [filtered, setFiltered] = useState(initialPokemons);
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const debounceRef = useRef(null);

    // Reset when server-side page changes
    useEffect(() => {
        setAllPokemons(initialPokemons);
        setFiltered(initialPokemons);
        setSearchQuery("");
    }, [initialPokemons]);

    const handleSearch = useCallback(
        (query) => {
            setSearchQuery(query);
            const q = query.trim().toLowerCase();

            if (!q) {
                setFiltered(allPokemons);
                setIsSearching(false);
                clearTimeout(debounceRef.current);
                return;
            }

            // Instant client-side filter
            const local = allPokemons.filter((p) => p.name.includes(q));
            setFiltered(local);
            setIsSearching(true);

            // Debounced broad API search
            clearTimeout(debounceRef.current);
            debounceRef.current = setTimeout(async () => {
                try {
                    const res = await fetch(
                        `https://pokeapi.co/api/v2/pokemon?limit=200&offset=0`
                    );
                    const data = await res.json();
                    const hits = data.results
                        .filter((p) => p.name.includes(q))
                        .slice(0, 50);
                    setFiltered(hits);
                } catch {
                    // keep client-side results
                } finally {
                    setIsSearching(false);
                }
            }, 500);
        },
        [allPokemons]
    );

    function handleNextPage() {
        router.push(`/?offset=${offset + 50}`);
    }

    function handlePreviousPage() {
        router.push(`/?offset=${Math.max(0, offset - 50)}`);
    }

    return (
        <div className={styles.home}>
            <Header
                searchQuery={searchQuery}
                onSearch={handleSearch}
                isSearching={isSearching}
            />
            <main className={`maxWidth ${styles.main}`}>
                <Feed pokemons={filtered} />
                {!searchQuery && (
                    <div className="pagination">
                        <button
                            onClick={handlePreviousPage}
                            className="btn"
                            disabled={offset === 0}
                        >
                            ← Prev
                        </button>
                        <button onClick={handleNextPage} className="btn">
                            Next →
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}