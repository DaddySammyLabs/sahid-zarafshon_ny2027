import useSnowfall from "../../hooks/useSnowfall";
import styles from "./Snowfall.module.css";

function Snowfall() {
  const snowflakes = useSnowfall(75);

  return (
    <div className={styles.snowfall} aria-hidden="true">
      {snowflakes.map((snow) => (
        <span
          key={snow.id}
          className={styles.snowflake}
          style={{
            left: snow.left,
            width: snow.size,
            height: snow.size,
            opacity: snow.opacity,
            animationDuration: snow.duration,
            animationDelay: snow.delay,
            "--drift": snow.drift,
          }}
        />
      ))}
    </div>
  );
}

export default Snowfall;
