"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import heroImages from "@/lib/hero-images.json";

const heroAsset = (src: string) => heroImages[src as keyof typeof heroImages];

interface Quote {
  lines: string[];  // Pre-broken into logical lines for clean wrapping
  source: string;
}

const quotes: Quote[] = [
  {
    lines: ["ONE OF THE BEST THINGS", "EVER SEEN IN TORONTO"],
    source: "The National Post"
  },
  {
    lines: ["A MASTERPIECE"],
    source: "The National Post"
  },
  {
    lines: ["AN ABSOLUTELY", "SHATTERING EXPERIENCE"],
    source: "Eye Weekly"
  },
  {
    lines: ["PURE THEATRE OF THE KIND", "WE RARELY SEE"],
    source: "The Globe & Mail"
  },
  {
    lines: ["THE MOST STUNNING DEBUT", "SINCE SOULPEPPER"],
    source: "Robert Cushman, National Post"
  },
  {
    lines: ["A DISTURBING, WHITE-KNUCKLE", "NIGHT AT THE THEATRE"],
    source: "Glenn Sumi, NOW"
  },
  {
    lines: ["SO TRUTHFUL, SO VIVID,", "IT IS SIMPLY BREATHTAKING"],
    source: "Christopher Hoile, Eye Weekly"
  },
  {
    lines: ["A RELIGIOUS EXPERIENCE"],
    source: "The Globe & Mail"
  },
  {
    lines: ["THE MOST MUSCULAR", "PIECE OF THEATRE", "WE'VE SEEN IN TORONTO", "IN SOME TIME"],
    source: "Richard Ouzounian, Toronto Star"
  },
  {
    lines: ["GLOWS WITH", "RICH HUMANITY"],
    source: "Jon Kaplan, NOW"
  },
  {
    lines: ["A PLAY THAT, LIKE THE COMPANY,", "ONLY COMES AROUND ONCE IN A WHILE"],
    source: "Torontoist"
  },
  {
    lines: ["MUSCULAR! DARKLY FUNNY!", "LIKE WATCHING AN EARTHQUAKE", "IN SLOW MOTION!"],
    source: "The Globe & Mail"
  },
  {
    lines: ["EXTRAORDINARY! UNSETTLING!", "THE ENTIRE CAST IS ON RED ALERT!"],
    source: "The National Post"
  },
  {
    lines: ["SNAPPY, SLICK PRODUCTION,", "DIRECTED WITH PANACHE"],
    source: "Toronto Star"
  }
];

// All production photos for the hero slideshow - spread out same-show images
const slideshowImages = [
  { src: "/images/show-jerusalem-038.jpg", alt: "Jerusalem Production", blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDACgcHiMeGSgjISMtKygwPGRBPDc3PHtYXUlkkYCZlo+AjIqgtObDoKrarYqMyP/L2u71////m8H////6/+b9//j/2wBDASstLTw1PHZBQXb4pYyl+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj/wAARCAAFAAoDAREAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAT/xAAYEAADAQEAAAAAAAAAAAAAAAAAAQIRIf/EABQBAQAAAAAAAAAAAAAAAAAAAAH/xAAVEQEBAAAAAAAAAAAAAAAAAAAAEf/aAAwDAQACEQMRAD8AjVZHEENAL//Z" },
  { src: "/images/show-tiktbt-003.jpg", alt: "Things I Know to be True Production", blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEBLAEsAAD/2wBDACgcHiMeGSgjISMtKygwPGRBPDc3PHtYXUlkkYCZlo+AjIqgtObDoKrarYqMyP/L2u71////m8H////6/+b9//j/2wBDASstLTw1PHZBQXb4pYyl+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj/wAARCAAHAAoDAREAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAAAf/EABkQAQACAwAAAAAAAAAAAAAAAAEAAgMTIf/EABUBAQEAAAAAAAAAAAAAAAAAAAIB/8QAFREBAQAAAAAAAAAAAAAAAAAAABH/2gAMAwEAAhEDEQA/AAzOuwQwqC/JIVf/2Q==" },
  { src: "/images/show-john-002.jpg", alt: "John Production", blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEBLAEsAAD/2wBDACgcHiMeGSgjISMtKygwPGRBPDc3PHtYXUlkkYCZlo+AjIqgtObDoKrarYqMyP/L2u71////m8H////6/+b9//j/2wBDASstLTw1PHZBQXb4pYyl+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj/wAARCAAHAAoDAREAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAgT/xAAZEAADAAMAAAAAAAAAAAAAAAAAAQISQVH/xAAVAQEBAAAAAAAAAAAAAAAAAAAAAv/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AIqmYlLZKgxXAP/Z" },
  { src: "/images/show-jerusalem-039.jpg", alt: "Jerusalem Production", blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEBLAEsAAD/2wBDACgcHiMeGSgjISMtKygwPGRBPDc3PHtYXUlkkYCZlo+AjIqgtObDoKrarYqMyP/L2u71////m8H////6/+b9//j/2wBDASstLTw1PHZBQXb4pYyl+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj/wAARCAAHAAoDAREAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAwT/xAAYEAEAAwEAAAAAAAAAAAAAAAABAAIRE//EABYBAQEBAAAAAAAAAAAAAAAAAAIBA//EABURAQEAAAAAAAAAAAAAAAAAAAAR/9oADAMBAAIRAxEAPwCfoWVgaUDTWUX/2Q==" },
  { src: "/images/show-belleville-007.jpg", alt: "Belleville Production", blur: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDACgcHiMeGSgjISMtKygwPGRBPDc3PHtYXUlkkYCZlo+AjIqgtObDoKrarYqMyP/L2u71////m8H////6/+b9//j/2wBDASstLTw1PHZBQXb4pYyl+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj/wAARCAAHAAoDAREAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAgT/xAAaEAEAAgMBAAAAAAAAAAAAAAABAAIDBBEx/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAH/xAAXEQADAQAAAAAAAAAAAAAAAAAAAREh/9oADAMBAAIRAxEAPwCQxVaEPAlQOq99IpYf/9k=" },
  { src: "/images/show-tiktbt-017.jpg", alt: "Things I Know to be True Production" },
  { src: "/images/show-through-the-leaves-003.jpg", alt: "Through the Leaves Production" },
  { src: "/images/show-john-001.jpg", alt: "John" },
  { src: "/images/show-tiktbt-002.jpg", alt: "Things I Know to be True" },
  { src: "/images/show-domesticated-001.jpg", alt: "Domesticated" },
  { src: "/images/show-whistle-007.jpg", alt: "A Whistle in the Dark Production" },
  { src: "/images/show-seagull-001.jpg", alt: "The Seagull" },
  { src: "/images/show-jerusalem-032.jpg", alt: "Jerusalem Production" },
  { src: "/images/show-jerusalem-023.jpg", alt: "Jerusalem Production" },
  { src: "/images/show-jerusalem-030.jpg", alt: "Jerusalem Production" },
  { src: "/images/show-tiktbt-018.jpg", alt: "Things I Know to be True Production" },
  { src: "/images/show-belleville-001.jpg", alt: "Belleville" },
  { src: "/images/show-john-034.jpg", alt: "John Production" },
  { src: "/images/show-through-the-leaves-002.jpg", alt: "Through the Leaves" },
  { src: "/images/show-test-001.jpg", alt: "The Test" },
  { src: "/images/show-tiktbt-004.jpg", alt: "Things I Know to be True Production" },
  { src: "/images/show-whistle-001.jpg", alt: "A Whistle in the Dark" },
  { src: "/images/show-tiktbt-009.jpg", alt: "Things I Know to be True Production" }
];

// Generate random position for scattered letters
const getRandomPosition = () => ({
  x: (Math.random() - 0.5) * 800,
  y: (Math.random() - 0.5) * 400,
  rotate: (Math.random() - 0.5) * 90,
  scale: 0.5 + Math.random() * 0.5,
  opacity: 0
});

interface LetterProps {
  letter: string;
  index: number;
  totalLetters: number;
  isScattered: boolean;
}

const AnimatedLetter = ({ letter, index, totalLetters, isScattered }: LetterProps) => {
  const [randomPos] = useState(() => getRandomPosition());

  const targetX = isScattered ? randomPos.x : 0;
  const targetY = isScattered ? randomPos.y : 0;
  const targetRotate = isScattered ? randomPos.rotate : 0;
  const targetScale = isScattered ? randomPos.scale : 1;
  const targetOpacity = isScattered ? 0 : 1;

  // Spaces don't animate
  if (letter === " ") {
    return <span className="inline-block">&nbsp;</span>;
  }

  return (
    <motion.span
      className="inline-block"
      initial={{
        x: randomPos.x,
        y: randomPos.y,
        rotate: randomPos.rotate,
        scale: randomPos.scale,
        opacity: 0
      }}
      animate={{
        x: targetX,
        y: targetY,
        rotate: targetRotate,
        scale: targetScale,
        opacity: targetOpacity
      }}
      transition={{
        duration: 0.6,
        delay: isScattered ? index * 0.015 : index * 0.02,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      style={{
        willChange: "transform, opacity"
      }}
    >
      {letter}
    </motion.span>
  );
};

export default function AnimatedQuotes() {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const loadedSlides = useRef(new Set<number>());
  const [firstPhotoDecoded, setFirstPhotoDecoded] = useState(false);
  const markPhotoDecoded = useCallback((index: number, photo: HTMLImageElement) => {
    if (loadedSlides.current.has(index)) return;
    void photo.decode().then(() => {
      loadedSlides.current.add(index);
      if (index === 0) setFirstPhotoDecoded(true);
    }).catch(() => { /* Keep the current decoded slide on decode failure. */ });
  }, []);
  const [reducedMotion, setReducedMotion] = useState(true);
  useEffect(()=>{const media=window.matchMedia("(prefers-reduced-motion: reduce)");const update=()=>setReducedMotion(media.matches);update();media.addEventListener("change",update);return()=>media.removeEventListener("change",update);},[]);
  const [phase, setPhase] = useState<"scattered" | "forming" | "displaying" | "exiting">("scattered");
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const currentQuote = quotes[currentQuoteIndex];

  const nextQuote = useCallback(() => {
    setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
  }, []);

  // Automatic slideshow: advance every eight seconds only after the next frame decodes.
  useEffect(() => {
    if(reducedMotion)return;
    const slideInterval = setInterval(() => {
      setCurrentSlideIndex((prev) => loadedSlides.current.has((prev + 1) % slideshowImages.length) ? (prev + 1) % slideshowImages.length : prev);
    }, 8000);
    return () => clearInterval(slideInterval);
  }, [reducedMotion]);

  useEffect(() => {
    if(reducedMotion)return;
    let timeout: NodeJS.Timeout;

    switch (phase) {
      case "scattered":
        // Letters are scattered, start forming after brief pause
        timeout = setTimeout(() => {
          setPhase("forming");
        }, 150);
        break;
      
      case "forming":
        // Letters forming into quote - faster animation
        timeout = setTimeout(() => {
          setPhase("displaying");
        }, 900);
        break;
      
      case "displaying":
        // Quote displayed, hold for reading - faster for more energy
        timeout = setTimeout(() => {
          setPhase("exiting");
        }, 2500);
        break;
      
      case "exiting":
        // Letters scatter away - faster exit
        timeout = setTimeout(() => {
          nextQuote();
          setPhase("scattered");
        }, 600);
        break;
    }

    return () => clearTimeout(timeout);
  }, [phase, nextQuote, reducedMotion]);

  return (
    <div className={`relative min-h-[70vh] md:min-h-screen flex flex-col items-center justify-center overflow-hidden ${reducedMotion ? "slideshow-paused" : ""}`}>
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        {slideshowImages.map((image, index) => (index === currentSlideIndex || (!reducedMotion && firstPhotoDecoded && index === (currentSlideIndex + 1) % slideshowImages.length)) ? (
          <div
            key={index}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: index === currentSlideIndex ? 1 : 0 }}
          >
            {/* Deploy-time responsive WebP avoids first-visitor image encoding. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroAsset(image.src).variants.at(-1)!.src}
              srcSet={heroAsset(image.src).variants.map(v => `${v.src} ${v.width}w`).join(", ")}
              sizes="100vw"
              width={heroAsset(image.src).width}
              height={heroAsset(image.src).height}
              ref={photo => { if (photo?.complete && photo.naturalWidth > 0) markPhotoDecoded(index, photo); }}
              onLoad={event => markPhotoDecoded(index, event.currentTarget)}
              alt={image.alt}
              className="absolute inset-0 w-full h-full object-cover animate-zoom object-top md:object-center"
              loading="eager"
              fetchPriority={index === 0 ? "high" : "low"}
              decoding="async"
            />
          </div>
        ) : null)}
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Quote Content */}
      <div className="relative z-10 max-w-6xl w-full px-4 sm:px-8">
        {/* Quote Text */}
        <div className="relative min-h-[200px] sm:min-h-[280px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuoteIndex}
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h2
                className="text-white font-bold uppercase leading-[1.1] tracking-tight drop-shadow-lg flex flex-col items-center"
                style={{
                  fontFamily: "'Bebas Neue', 'Impact', 'Arial Narrow', sans-serif",
                  fontSize: "clamp(1.5rem, 6vw, 5.5rem)",
                  letterSpacing: "0.02em",
                  textShadow: "0 4px 20px rgba(0,0,0,0.8)"
                }}
              >
                {(() => {
                  let letterIndex = 0;
                  const totalLetters = currentQuote.lines.join("").replace(/ /g, "").length;
                  return currentQuote.lines.map((line, lineIdx) => (
                    <span
                      key={`line-${lineIdx}`}
                      className="block text-center px-2 whitespace-nowrap"
                      style={{
                        wordBreak: "keep-all",
                        overflowWrap: "normal",
                        hyphens: "none"
                      }}
                    >
                      {line.split("").map((letter, charIdx) => {
                        const idx = letter === " " ? -1 : letterIndex++;
                        return (
                          <AnimatedLetter
                            key={`${currentQuoteIndex}-${lineIdx}-${charIdx}`}
                            letter={letter}
                            index={idx}
                            totalLetters={totalLetters}
                            isScattered={!reducedMotion && (phase === "scattered" || phase === "exiting")}
                          />
                        );
                      })}
                    </span>
                  ));
                })()}
              </h2>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Source */}
        <AnimatePresence mode="wait">
          {(phase === "displaying" || phase === "exiting") && (
            <motion.div
              key={`source-${currentQuoteIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: phase === "displaying" ? 1 : 0, y: phase === "displaying" ? 0 : -20 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: phase === "displaying" ? 0.3 : 0 }}
              className="text-center mt-8"
            >
              <p 
                className="text-white/80 uppercase tracking-widest drop-shadow-lg"
                style={{ 
                  fontFamily: "system-ui, sans-serif",
                  fontSize: "clamp(0.75rem, 1.5vw, 1rem)",
                  fontWeight: 500,
                  letterSpacing: "0.15em",
                  textShadow: "0 2px 10px rgba(0,0,0,0.8)"
                }}
              >
                — {currentQuote.source} —
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-2 mt-16">
          {quotes.map((_, index) => (
            <motion.div
              key={index}
              className="h-1 rounded-full"
              style={{ backgroundColor: index === currentQuoteIndex ? "#ff3b1d" : "#666" }}
              animate={{
                width: index === currentQuoteIndex ? 48 : 24,
                opacity: index === currentQuoteIndex ? 1 : 0.6
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
