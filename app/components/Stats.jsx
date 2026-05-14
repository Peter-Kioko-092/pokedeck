import Stat from "./Stat";

export default function Stats({ stats }) {
    return (
        <div className={styles.stats}>
            <Stat parameter="Height" value={stats.height} units="ft" />
            <Stat parameter="Weight" value={stats.weight} units="kg" />
            <Stat parameter="Base Exp" value={stats.exp} />
            <Stat parameter="HP" value={stats.hp} />
            <Stat parameter="Attack" value={stats.attack} />
            <Stat parameter="Defence" value={stats.defence} />
            <Stat parameter="Spl Attack" value={stats.splAttack} />
            <Stat parameter="Spl Defence" value={stats.splDefence} />
            <Stat parameter="Speed" value={stats.speed} />
        </div>
    );
}