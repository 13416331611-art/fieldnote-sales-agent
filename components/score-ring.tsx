export function ScoreRing({ score, size = "large" }: { score: number; size?: "small" | "large" }) {
  const style = { "--score": `${score * 3.6}deg` } as React.CSSProperties;
  return <div className={`scoreRing ${size}`} style={style} aria-label={`Lead score ${score} out of 100`}><span><strong>{score}</strong>{size === "large" && <small>/100</small>}</span></div>;
}
