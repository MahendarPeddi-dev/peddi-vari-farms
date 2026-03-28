export default function StampLogo({ size = 48, fontSize = 9 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "var(--green-dark)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        border: "2px solid var(--gold)",
      }}
    >
      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize,
          fontWeight: 700,
          color: "var(--gold)",
          textAlign: "center",
          lineHeight: 1.1,
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        PEDDI
        <br />
        VARI
        <br />
        FARMS
      </div>
    </div>
  );
}
