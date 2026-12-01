import { motion } from "motion/react";

export default function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", backgroundColor: "#0f172a" }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300 }}
        style={{
          padding: "32px 48px",
          borderRadius: "16px",
          backgroundColor: "#4f46e5",
          color: "white",
          fontFamily: "sans-serif",
          cursor: "pointer",
          textAlign: "center",
        }}
      >
        <h1 style={{ margin: 0 }}>Motion is Working!</h1>
        <p style={{ marginTop: "8px", opacity: 0.85 }}>Hover or click this card</p>
      </motion.div>
    </div>
  );
}