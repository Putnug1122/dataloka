import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface AnimatedTypingProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
}

export function AnimatedTyping({
  phrases,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseTime = 1500,
}: AnimatedTypingProps) {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const handleTyping = () => {
      const fullPhrase = phrases[currentPhraseIndex];

      if (isDeleting) {
        setCurrentText(fullPhrase.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
        if (charIndex === 0) {
          setIsDeleting(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        }
      } else {
        setCurrentText(fullPhrase.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
        if (charIndex === fullPhrase.length) {
          setIsDeleting(true);
        }
      }
    };

    const timer = setTimeout(
      handleTyping,
      isDeleting ? deletingSpeed : typingSpeed
    );

    if (!isDeleting && charIndex === phrases[currentPhraseIndex].length) {
      clearTimeout(timer);
      setTimeout(() => setIsDeleting(true), pauseTime);
    }

    return () => clearTimeout(timer);
  }, [
    charIndex,
    isDeleting,
    currentPhraseIndex,
    phrases,
    typingSpeed,
    deletingSpeed,
    pauseTime,
  ]);

  return (
    <span className="relative inline-block">
      {currentText}
      <motion.span
        className="absolute right-[-0.5em] top-1/2 -translate-y-1/2 w-[2px] h-full bg-orange-400"
        initial={{ opacity: 1 }}
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </span>
  );
}
