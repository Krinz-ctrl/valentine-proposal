import { motion } from "framer-motion";
import { useState } from "react";
import { Heart } from "lucide-react";

export default function ValentineProposal() {
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [flowers, setFlowers] = useState([]);

  const moveNoButton = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    setNoPosition({ x, y });
  };

  const handleYesClick = () => {
    setAccepted(true);

    // create falling flowers 🌸
    const newFlowers = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 3 + Math.random() * 2,
      size: 18 + Math.random() * 20,
    }));

    setFlowers(newFlowers);
  };

  return (
    <div className="relative overflow-hidden min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-pink-100 via-rose-200 to-pink-300 p-4">
      {/* Falling Flowers Layer */}
      {flowers.map((flower) => (
        <motion.span
          key={flower.id}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: "110vh", opacity: [0, 1, 1, 0] }}
          transition={{
            duration: flower.duration,
            delay: flower.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ left: `${flower.left}%`, fontSize: flower.size }}
          className="pointer-events-none fixed top-0 select-none"
        >
          🌸
        </motion.span>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl p-8 max-w-lg w-full text-center"
      >
        {!accepted ? (
          <>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="flex justify-center mb-4"
            >
              <Heart className="w-12 h-12" />
            </motion.div>

            <h1 className="text-3xl font-bold mb-2">Hey Love 💖</h1>
            <p className="text-lg text-gray-700 mb-6">
              From the moment you came into my life, everything became more
              beautiful. So today I want to ask you something special...
            </p>

            <h2 className="text-2xl font-semibold mb-8">
              Will you be my Valentine? 🌹
            </h2>

            <div className="flex items-center justify-center gap-6 relative">
              <button
                onClick={handleYesClick}
                className="px-6 py-3 rounded-xl bg-pink-500 text-white font-semibold shadow-lg hover:scale-105 transition"
              >
                Yes ❤️
              </button>

              <motion.button
                onMouseEnter={moveNoButton}
                animate={{ x: noPosition.x, y: noPosition.y }}
                className="px-6 py-3 rounded-xl bg-gray-200 font-semibold shadow-md"
              >
                No 😝
              </motion.button>
            </div>
          </>
        ) : (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center"
          >
            <Heart className="w-16 h-16 mb-4" />
            <h2 className="text-3xl font-bold mb-2">Yayyy!!! 💕</h2>
            <p className="text-lg text-gray-700">
              You just made me the happiest person alive. I promise to make
              this Valentine’s Day unforgettable 🌸
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
