import { useState } from "react";

const FALLBACK_GIF = "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif";

// Verified working Giphy embed URLs
const CAT_GIFS = [
  "https://media.giphy.com/media/ICOgUNjpvO0PC/giphy.gif",
  "https://media.giphy.com/media/mlvseq9yvZhba/giphy.gif",
  "https://media.giphy.com/media/Q7dFBQA3SO3fq/giphy.gif",
  "https://media.giphy.com/media/o0vwzuFwCGAFO/giphy.gif",
  "https://media.giphy.com/media/BzyTuYCmvSORqs1ABM/giphy.gif",
  "https://media.giphy.com/media/H4uE6w9G1uK4M/giphy.gif",
  "https://media.giphy.com/media/oGzFZek2lszlK/giphy.gif",
  "https://media.giphy.com/media/vFKqnCdLPNOKc/giphy.gif",
  "https://media.giphy.com/media/GeimqsH0TLDt4tScGw/giphy.gif",
  "https://media.giphy.com/media/10dU7AN7ovn1PK/giphy.gif",
  "https://media.giphy.com/media/WrtAVKm9fA9lq/giphy.gif",
  "https://media.giphy.com/media/VGwTq3G6a39cI/giphy.gif",
  "https://media.giphy.com/media/vFKqnCdLPNOKc/giphy.gif",
  "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif",
  "https://media.giphy.com/media/Ov5NiLVXT8JEc/giphy.gif",
  "https://media.giphy.com/media/3oEjHGnY8oB4BHCQIM/giphy.gif",
];

const CAT_CAPTIONS = [
  "You got this, bestie! 🐾",
  "Meow-vellous effort! 💪",
  "Purr-fect form! ✨",
  "This cat believes in you! 🌸",
  "Cat-tastic workout! 🎀",
  "You're a fitness queen! 👑",
  "Keep going, superstar! 🌟",
  "Aru is AMAZING! 🐱",
  "Strong & adorable! 💅",
  "Paw-some progress! 🐾",
];

function handleGifError(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.src !== FALLBACK_GIF) {
    img.src = FALLBACK_GIF;
  } else {
    img.style.display = "none";
    const fallback = document.createElement("div");
    fallback.className =
      "flex items-center justify-center text-4xl w-full h-full";
    fallback.textContent = "🐱";
    img.parentNode?.insertBefore(fallback, img);
  }
}

interface CatMemeProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  captionOverride?: string;
}

export function CatMeme({
  className = "",
  size = "md",
  captionOverride,
}: CatMemeProps) {
  const [gifIndex] = useState(() =>
    Math.floor(Math.random() * CAT_GIFS.length),
  );
  const [captionIndex] = useState(() =>
    Math.floor(Math.random() * CAT_CAPTIONS.length),
  );

  const sizeClasses = {
    sm: "w-20 h-20",
    md: "w-32 h-32",
    lg: "w-48 h-48",
  };

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div
        className={`${sizeClasses[size]} rounded-2xl overflow-hidden shadow-soft border-2 border-primary/30`}
      >
        <img
          src={CAT_GIFS[gifIndex]}
          alt="cute motivational cat"
          className="w-full h-full object-cover"
          onError={handleGifError}
        />
      </div>
      <p className="text-xs font-body text-primary font-semibold text-center max-w-[140px]">
        {captionOverride ?? CAT_CAPTIONS[captionIndex]}
      </p>
    </div>
  );
}

/** A small inline cat decoration for section headers */
export function CatDecor({ className = "" }: { className?: string }) {
  const [gifIndex] = useState(() =>
    Math.floor(Math.random() * CAT_GIFS.length),
  );
  return (
    <img
      src={CAT_GIFS[gifIndex]}
      alt="cat decoration"
      className={`w-12 h-12 rounded-xl object-cover border border-primary/20 shadow-subtle inline-block ${className}`}
      onError={handleGifError}
    />
  );
}
