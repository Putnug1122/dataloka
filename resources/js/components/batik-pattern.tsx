import { motion } from "framer-motion";

interface BatikPatternProps {
  className?: string;
  opacity?: number;
}

export function BatikPattern({
  className = "text-orange-600",
  opacity = 0.06,
}: BatikPatternProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ opacity }}
    >
      <div
        className="w-full h-full bg-repeat"
        style={{
          backgroundImage: "url('/images/batik.png')",
          backgroundSize: "600px 450px",
          backgroundPosition: "center",
        }}
      />
    </div>
  );
}

export function FloatingBatikElements() {
  // Reduced number of elements for cleaner look
  const elements = Array.from({ length: 3 }, (_, i) => ({
    id: i,
    size: Math.random() * 60 + 40,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 30 + 20,
    delay: Math.random() * 10,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute opacity-8" // Reduced opacity for subtlety
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            width: element.size,
            height: element.size,
          }}
          animate={{
            y: [-30, 30, -30],
            x: [-20, 20, -20],
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          {/* Simplified traditional Indonesian motifs */}
          <svg viewBox="0 0 80 80" className="w-full h-full text-orange-300">
            {/* Central flower motif - simplified */}
            <circle cx="40" cy="40" r="15" fill="currentColor" opacity="0.3" />
            <path
              d="M40,25 Q50,35 40,40 Q30,35 40,25"
              fill="currentColor"
              opacity="0.4"
            />
            <path
              d="M55,40 Q45,50 40,40 Q45,30 55,40"
              fill="currentColor"
              opacity="0.4"
            />
            <path
              d="M40,55 Q30,45 40,40 Q50,45 40,55"
              fill="currentColor"
              opacity="0.4"
            />
            <path
              d="M25,40 Q35,30 40,40 Q35,50 25,40"
              fill="currentColor"
              opacity="0.4"
            />

            {/* Center dot */}
            <circle cx="40" cy="40" r="4" fill="currentColor" opacity="0.6" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export function FloatingGraphicElements() {
  // Significantly reduced and simplified elements
  const graphicElements = [
    { type: "circle", x: 15, y: 25, size: 80, color: "white", opacity: 0.04 },
    { type: "circle", x: 80, y: 75, size: 60, color: "orange", opacity: 0.05 },

    { type: "diamond", x: 70, y: 20, size: 50, color: "orange", opacity: 0.04 },
    { type: "hexagon", x: 20, y: 70, size: 40, color: "yellow", opacity: 0.05 },
  ];

  const renderShape = (element: any) => {
    const { type, size, color, opacity } = element;
    const style = { opacity };

    switch (type) {
      case "circle":
        return (
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            style={style}
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={size / 2 - 3}
              fill="none"
              stroke={color}
              strokeWidth="2"
            />
          </svg>
        );
      case "diamond":
        return (
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            style={style}
          >
            <polygon
              points={`${size / 2},8 ${size - 8},${size / 2} ${size / 2},${
                size - 8
              } 8,${size / 2}`}
              fill="none"
              stroke={color}
              strokeWidth="2"
            />
          </svg>
        );
      case "hexagon":
        return (
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            style={style}
          >
            <polygon
              points={`${size / 4},8 ${(3 * size) / 4},8 ${size - 8},${
                size / 2
              } ${(3 * size) / 4},${size - 8} ${size / 4},${size - 8} 8,${
                size / 2
              }`}
              fill="none"
              stroke={color}
              strokeWidth="2"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {graphicElements.map((element, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
          }}
          animate={{
            y: [-25, 25, -25],
            x: [-15, 15, -15],
            rotate: [0, 180, 360],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 12 + Math.random() * 8,
            delay: Math.random() * 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          {renderShape(element)}
        </motion.div>
      ))}
    </div>
  );
}
