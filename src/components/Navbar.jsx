function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        background: "#111827",
      }}
    >
      <h2>🚀 AllRounder AI</h2>

      <div>
        <span style={{ marginRight: "20px", cursor: "pointer" }}>
          Home
        </span>

        <span style={{ marginRight: "20px", cursor: "pointer" }}>
          Features
        </span>

        <span style={{ cursor: "pointer" }}>
          Contact
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
