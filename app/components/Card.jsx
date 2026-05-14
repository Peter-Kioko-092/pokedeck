import Image from "next/image";
import styles from "./Card.module.css";

export default function Card({ data }) {
    const urlParts = data.url.split("/");
    const pokeId = urlParts[urlParts.length - 2];
    const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${pokeId}.png`;

    return (
        <div className={styles.card}>
            <Image
                src={imgUrl}
                alt={data.name}
                width={95}
                height={95}
                className={styles.img}
            />
            <div className={styles.text}>
                <h4 className={styles.name}>
                    <span className={styles.pokeId}>#{pokeId}</span>
                    {data.name}
                </h4>
            </div>
        </div>
    );
}