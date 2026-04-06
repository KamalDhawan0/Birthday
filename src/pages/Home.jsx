import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const Home = () => {
  const [open, setOpen] = useState(false);
  const [hearts, setHearts] = useState([]);

  const audioRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => {
        const newHearts = [
          ...prev,
          {
            id: Date.now() + Math.random(),
            left: Math.random() * 100,
            duration: 4 + Math.random() * 2,
            size: 12 + Math.random() * 12,
          },
        ];

        return newHearts.slice(-15);
      });
    }, 700);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <audio ref={audioRef} loop>
        <source src="/Song.mp3" type="audio/mpeg" />
      </audio>
      <div style={styles.heartsContainer}>
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: -50 }}
            animate={{ y: "100vh" }}
            transition={{ duration: h.duration, ease: "easeIn" }}
            style={{
              position: "absolute",
              left: `${h.left}%`,
              fontSize: h.size,
              willChange: "transform",
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {!open ? (
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          style={styles.card}
        >
          <h1 style={styles.title}>🎁 Tap to Open 🎁</h1>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={styles.button}
            onClick={() => {
              setOpen(true);

              const audio = audioRef.current;
              audio.volume = 0;
              audio.currentTime = 0;
              audio.play();

              let vol = 0;
              const fade = setInterval(() => {
                if (vol < 0.4) {
                  vol += 0.05;
                  audio.volume = vol;
                } else {
                  clearInterval(fade);
                }
              }, 200);
            }}
          >
            Touch Me 👉👈💝
          </motion.button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          style={styles.card}
        >
          <h1 style={styles.title}>Happy Birthday ❤️</h1>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <motion.img
              src="/Image.jpeg"
              alt="us"
              style={styles.image}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            />
          </div>

          <p style={styles.text}>
            Happy Birthday my love 💖 You make my life so much more beautiful. Maana tumse bht kamm milna hua h but jitna bhi hua h bhootttt memorable h mere liee, I hope tumhe vo sbkuch mile jo tum chahti ho, Love you so much.
            Every moment with you is special and I’m so lucky to have you.
          </p>

          {/* Interactive hearts */}
          <div style={{ margin: "20px 0" }}>
            {[...Array(6)].map((_, i) => (
              <motion.span
                key={i}
                style={{ fontSize: "26px", margin: "6px", cursor: "pointer" }}
                whileHover={{ scale: 1.4 }}
                whileTap={{ scale: 0.8 }}
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
              >
                ❤️
              </motion.span>
            ))}
          </div>

          <p style={styles.subText}>
            I hope today brings you as much happiness as you bring into my life ✨
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default Home;

const styles = {
  container: {
    minHeight: "80vh",
    background: "linear-gradient(to right, #ffd6e0, #ffe6f0)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "sans-serif",
    overflowY: "auto",
    position: "relative",
    padding: "20px",
  },
  heartsContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    maxWidth: "500px",
    width: "100%",
    zIndex: 2,
  },
  title: {
    color: "#ff4d88",
  },
  text: {
    color: "#444",
    fontSize: "17px",
    marginTop: "10px",
    lineHeight: "1.5",
  },
  subText: {
    color: "#777",
    marginTop: "10px",
  },
  button: {
    background: "#ff4d88",
    color: "white",
    border: "none",
    padding: "14px 24px",
    borderRadius: "30px",
    cursor: "pointer",
    marginTop: "20px",
    fontSize: "16px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
  },
  image: {
    width: "70%",
    maxHeight: "220px",
    objectFit: "cover",
    borderRadius: "15px",
    marginTop: "15px",
    marginBottom: "10px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
  },
};