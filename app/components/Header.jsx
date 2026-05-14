"use client";

import { useRouter } from "next/navigation";
import styles from "./Header.module.css";

export default function Header({ searchQuery, onSearch, isSearching }) {
    const router = useRouter();

    function handleKeyDown(e) {
        if (e.key === "Enter" && searchQuery.trim()) {
            router.push(`/pokemon/${searchQuery.trim().toLowerCase()}`);
        }
    }

    return (
        <header className={styles.header}>
            <nav className={`maxWidth ${styles.nav}`}>
                {/* Text logo in place of image asset */}
                <span className={styles.logo}>PokéDEX</span>

                <div className={styles.searchContainer}>
                    <input
                        type="text"
                        placeholder="Search by name or id…"
                        value={searchQuery}
                        onChange={(e) => onSearch(e.target.value)}
                        onKeyDown={handleKeyDown}
                        autoComplete="off"
                        spellCheck="false"
                        className={styles.input}
                    />
                    <div className={styles.searchStatus}>
                        {isSearching && <span className={styles.spinner} />}
                    </div>
                    {searchQuery && (
                        <button
                            className={styles.clearBtn}
                            onClick={() => onSearch("")}
                            aria-label="Clear search"
                        >
                            ×
                        </button>
                    )}
                    <button
                        className="btn"
                        style={{ borderRadius: "0 4px 4px 0" }}
                        onClick={() =>
                            searchQuery.trim() &&
                            router.push(`/pokemon/${searchQuery.trim().toLowerCase()}`)
                        }
                    >
                        Go
                    </button>
                </div>
            </nav>
        </header>
    );
}