import styles from "./Stat.module.css";

export default function Stat({ parameter, value, units }) {
    return (
        <div className={styles.stat}>
            <div className={styles.parameter}>{parameter}</div>
            <div className={styles.value}>
                {value}
                {units && <span className={styles.unit}>{units}</span>}
            </div>
        </div>
    );
}