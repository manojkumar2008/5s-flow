import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { steps, StepData, ESGType } from "@/lib/data";
import bgImage from "@assets/stock_images/modern_power_plant_t_b9e63ba5.jpg";
import { Leaf, ShieldCheck, Users } from "lucide-react";
import { clsx } from "clsx";

// --- Components ---

const ESGBadge = ({
  type,
  active,
  label,
}: {
  type: ESGType;
  active: boolean;
  label: string;
}) => {
  const fillColors = {
    E: "bg-esg-green",
    S: "bg-gmr-blue",
    G: "bg-gmr-red",
  };

  const icon = {
    E: <Leaf className="w-5 h-5" />,
    S: <Users className="w-5 h-5" />,
    G: <ShieldCheck className="w-5 h-5" />,
  };

  return (
    <motion.div
      animate={{
        scale: active ? 1.05 : 1,
        opacity: active ? 1 : 0.4,
        y: active ? -3 : 0,
      }}
      className={clsx(
        "flex flex-col items-center justify-center p-2 sm:p-2.5 md:p-3 rounded-lg border backdrop-blur-md transition-all duration-500 w-16 sm:w-20 md:w-24 relative overflow-hidden",
        "bg-black/40 border-white/10",
        active && `shadow-[0_0_20px_rgba(0,166,81,0.6)] border-${type === 'E' ? 'esg-green' : type === 'S' ? 'gmr-blue' : 'gmr-red'}/50`
      )}
    >
      {/* Water Fill Effect */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: active ? "0%" : "100%" }}
        transition={{ 
          duration: 1.2, 
          ease: [0.43, 0.13, 0.23, 0.96],
          delay: active ? 0.1 : 0
        }}
        className={clsx(
          "absolute inset-0 pointer-events-none",
          fillColors[type]
        )}
        style={{
          originY: 1,
        }}
      >
        {/* Water wave effect at the top of the fill */}
        <motion.div
          animate={{
            x: ["-100%", "0%"],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0 left-0 right-0 h-8 opacity-30"
          style={{
            background: "radial-gradient(ellipse at center, rgba(255,255,255,0.3) 0%, transparent 70%)",
          }}
        />
        
        {/* Shimmer effect */}
        {active && (
          <motion.div
            animate={{
              y: ["-100%", "200%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-white/30 to-transparent"
          />
        )}
      </motion.div>

      {/* Glow effect when active */}
      {active && (
        <div className="absolute inset-0 bg-linear-to-b from-white/20 to-transparent pointer-events-none z-10" />
      )}

      <div className="text-white mb-1 relative z-10">{icon[type]}</div>
      <h3 className="text-lg sm:text-xl md:text-2xl font-display font-bold text-white mb-0.5 relative z-10">
        {type}
      </h3>
      <p className="text-white/90 text-[6px] sm:text-[7px] md:text-[8px] font-bold tracking-wider uppercase relative z-10 text-center leading-tight px-1">
        {label}
      </p>
    </motion.div>
  );
};

export default function Home() {
  const [activeStep, setActiveStep] = useState<StepData | null>(null);
  const [showSteps, setShowSteps] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(0);

  // Landing page videos (crossfade between these)
  const landingVideos = ["/1s-vedeo1.mp4", "/2s-video1.mp4", "/3s-video1.mp4", "/4s-video1.mp4", "/5s-video1.mp4"];
  
  // Map each step to a specific video
  const stepVideos: Record<string, string> = {
    "1S": "/1s-vedeo1.mp4",  // Seiri (Sort)
    "2S": "/2s-video1.mp4",  // Seiton (Set in Order)
    "3S": "/3s-video1.mp4",  // Seiso (Shine)
    "4S": "/4s-video1.mp4",  // Seiketsu (Standardize)
    "5S": "/5s-video1.mp4",  // Shitsuke (Sustain)
  };

  // Map each step to relevant images
  const stepImages: Record<string, string[]> = {
    "1S": [
      "/images/1S 1.jpg",
      "/images/1S 3.jpg",
      "/images/1S 4.jpg"
    ],
    "2S": [
      "/images/2S 4.jpg",
      "/images/2S 6.jpg",
      "/images/2S 9.jpg",
      "/images/2S 7.jpg"
    ],
    "3S": [
      "/images/3S 1.jpg",
      "/images/3S 4.jpg",
      "/images/3S 9.jpg",
      "/images/3S 7.jpg",
      "/images/3S 5.jpg"
    ],
    "4S": [
      "/images/4S 1.jpg",
      "/images/4S 2.jpg",
      "/images/4S 6.jpg",
      "/images/4S 7.jpg",
      "/images/4S 8.jpg",
      "/images/4S 9.jpg",
      "/images/4S 10.jpg",
      "/images/4S 12.jpg",
      "/images/4S 13.jpg",
      "/images/4S 3.jpg"
    ],
    "5S": [
      "/images/5S 5.jpg",
      "/images/5S 8.jpg",
      "/images/5S 12.jpg",
      "/images/5S 9.jpg"
    ]
  };
  
  const videoRefs = [
    React.useRef<HTMLVideoElement>(null),
    React.useRef<HTMLVideoElement>(null),
    React.useRef<HTMLVideoElement>(null),
    React.useRef<HTMLVideoElement>(null),
    React.useRef<HTMLVideoElement>(null),
  ];

  // Get current step's video
  const activeStepVideo = activeStep ? stepVideos[activeStep.id] : null;

  // Handle video switching
  useEffect(() => {
    const currentVideoElement = videoRefs[currentVideo].current;
    if (currentVideoElement && currentVideoElement.paused) {
      currentVideoElement.play().catch((err) => {
        console.log("Video play error:", err);
      });
    }

    // Pause the other video
    const otherVideoIndex = (currentVideo + 1) % landingVideos.length;
    const otherVideoElement = videoRefs[otherVideoIndex].current;
    if (otherVideoElement && !otherVideoElement.paused) {
      otherVideoElement.pause();
      otherVideoElement.currentTime = 0; // Reset to beginning
    }
  }, [currentVideo]);

  // Ensure videos keep playing when activeStep changes
  useEffect(() => {
    const currentVideoElement = videoRefs[currentVideo].current;
    if (currentVideoElement && currentVideoElement.paused) {
      currentVideoElement.play().catch((err) => {
        console.log("Video play error:", err);
      });
    }
  }, [activeStep, currentVideo]);

  const isESGActive = (type: ESGType) => {
    if (!activeStep) return false;
    return activeStep.impacts.some((i) => i.type === type);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-black font-sans text-white selection:bg-gmr-blue selection:text-white">
      {/* Background Image with Overlay */}
      <div className="fixed inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          src={bgImage}
          alt="Background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-gmr-blue/10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)]" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none bg-[size:50px_50px] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)]"></div>

      {/* Main Content Container */}
      <div className="relative z-10 container mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col gap-4 sm:gap-8">
        {/* Header Section with Integrated Steps */}
        <header className="flex flex-col gap-3 sm:gap-4 bg-black/60 sm:bg-black/30 backdrop-blur-md p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white/10 sm:border-white/5">
          {/* Top Row: Logo, Title, and ESG/Button */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-3 sm:gap-6 flex-1 w-full">
              {/* GMR Logo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="shrink-0"
              >
                <img 
                  src="/gmr-logo.png" 
                  alt="GMR Logo" 
                  className="h-12 sm:h-16 md:h-20 w-auto object-contain"
                />
              </motion.div>

              {/* Title Section */}
              <div className="flex-1 min-w-0">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "40px" }}
                  className="h-0.5 bg-gmr-red mb-1.5 sm:mb-2"
                />
                <motion.h1
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-display font-bold tracking-tight text-white leading-tight"
                >
                  FROM SHOPFLOOR 5S TO{" "}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-esg-green to-blue-400">
                    ESG EXCELLENCE
                  </span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-[10px] sm:text-xs md:text-sm text-white/70 sm:text-white/60 font-medium mt-1 sm:mt-1.5 tracking-wider uppercase font-display"
                >
                  Turning Daily Discipline into Sustainable Performance
                </motion.p>
              </div>
            </div>

            {/* ESG Indicators or CTA Button */}
            <AnimatePresence mode="wait">
              {showSteps ? (
                <motion.div
                  key="esg-badges"
                  initial={{ opacity: 0, x: 20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="flex gap-2 sm:gap-2.5 shrink-0 w-full md:w-auto justify-center md:justify-end"
                >
                  <ESGBadge type="E" label="ENVIRONMENT" active={isESGActive("E")} />
                  <ESGBadge type="S" label="SOCIAL" active={isESGActive("S")} />
                  <ESGBadge type="G" label="GOVERNANCE" active={isESGActive("G")} />
                </motion.div>
              ) : (
                <motion.div
                  key="cta-button"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="shrink-0"
                >
                  <motion.button
                    onClick={() => setShowSteps(true)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative px-4 sm:px-6 py-2.5 sm:py-3 bg-linear-to-r from-gmr-blue to-gmr-red rounded-full font-display font-bold text-xs sm:text-sm md:text-base tracking-wider uppercase text-white shadow-[0_0_20px_rgba(0,84,166,0.5)] hover:shadow-[0_0_40px_rgba(0,84,166,0.8)] transition-all duration-300 overflow-hidden w-full sm:w-auto"
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <span className="relative z-10 flex items-center gap-2">
                      Explore 5S Journey
                      <motion.span
                        animate={{ x: [0, 3, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                      >
                        →
                      </motion.span>
                    </span>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 5S Steps Row - Integrated in Header */}
          <AnimatePresence>
            {showSteps && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-full overflow-hidden border-t border-white/10 pt-4 mt-2"
              >
                <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-8 items-center px-2">
                  {steps.map((step, index) => {
                    const isActive = activeStep?.id === step.id;
                    return (
                      <motion.button
                        key={step.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => {
                          setActiveStep(isActive ? null : step);
                          // Optional: scroll to the detail view when opened
                          // if (!isActive) {
                          //   setTimeout(() => {
                          //     document
                          //       .getElementById("step-details")
                          //       ?.scrollIntoView({
                          //         behavior: "smooth",
                          //         block: "center",
                          //       });
                          //   }, 100);
                          // }
                        }}
                        className="group flex flex-col items-center gap-1.5 sm:gap-2 focus:outline-none transition-all duration-300 flex-shrink-0"
                      >
                        <div
                          className={clsx(
                            "relative w-16 h-16 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                            isActive
                              ? "bg-gmr-blue border-white shadow-[0_0_30px_rgba(0,84,166,0.8)] scale-110"
                              : "bg-black/90 border-white/30 group-hover:border-white group-hover:bg-white/10",
                          )}
                        >
                          <span
                            className={clsx(
                              "text-xl sm:text-xl md:text-2xl font-display font-bold",
                              isActive ? "text-white" : "text-white/80",
                            )}
                          >
                            {step.id}
                          </span>

                          {isActive && (
                            <>
                              {/* Multiple pulsing rings */}
                              <motion.div
                                className="absolute inset-0 rounded-full border-2 border-gmr-blue"
                                initial={{ scale: 1, opacity: 0 }}
                                animate={{ scale: 1.6, opacity: [0, 0.6, 0] }}
                                transition={{ 
                                  repeat: Infinity, 
                                  duration: 2,
                                  ease: "easeOut",
                                  repeatDelay: 0
                                }}
                              />
                              <motion.div
                                className="absolute inset-0 rounded-full border-2 border-white"
                                initial={{ scale: 1, opacity: 0 }}
                                animate={{ scale: 1.6, opacity: [0, 0.4, 0] }}
                                transition={{ 
                                  repeat: Infinity, 
                                  duration: 2,
                                  ease: "easeOut",
                                  delay: 0.4,
                                  repeatDelay: 0
                                }}
                              />
                              <motion.div
                                className="absolute inset-0 rounded-full border border-gmr-blue/60"
                                initial={{ scale: 1, opacity: 0 }}
                                animate={{ scale: 1.8, opacity: [0, 0.3, 0] }}
                                transition={{ 
                                  repeat: Infinity, 
                                  duration: 2,
                                  ease: "easeOut",
                                  delay: 0.8,
                                  repeatDelay: 0
                                }}
                              />
                              {/* Rotating glow effect */}
                              <motion.div
                                className="absolute inset-0 rounded-full"
                                animate={{ rotate: 360 }}
                                transition={{ 
                                  repeat: Infinity, 
                                  duration: 3,
                                  ease: "linear"
                                }}
                              >
                                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-gmr-blue/40 via-transparent to-transparent" />
                              </motion.div>
                            </>
                          )}
                        </div>
                        <span
                          className={clsx(
                            "text-[9px] sm:text-[10px] md:text-xs font-bold tracking-wider sm:tracking-widest uppercase transition-colors duration-300 text-center leading-tight",
                            isActive
                              ? "text-white"
                              : "text-white/60 group-hover:text-white/90",
                          )}
                        >
                          {step.name}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* Detail Content Section */}
        <div
          id="step-details"
          className="relative min-h-100 flex flex-col items-center justify-center"
        >
          <AnimatePresence mode="wait">
            {activeStep ? (
              <div className="w-full flex flex-col gap-6 lg:gap-8">
                {/* Full Width Video */}
                <div className="w-full relative group rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden border border-white/10 shadow-2xl min-h-[600px] sm:min-h-0 sm:aspect-video">
                  {/* Single Video for Active Step */}
                  <AnimatePresence mode="wait">
                    <motion.video
                      key={activeStepVideo}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover z-10"
                    >
                      <source src={activeStepVideo || "/video1.mp4"} type="video/mp4" />
                    </motion.video>
                  </AnimatePresence>
                  
                  {/* Dark Gradient Overlays */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent z-20" />
                  
                  {/* Step Info Overlay on Video - Animated */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4 }}
                      className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 z-30"
                    >
                      <div className="bg-gmr-blue/90 backdrop-blur-md px-3 py-1 sm:px-4 rounded-full w-fit mb-2 sm:mb-3">
                        <span className="text-[10px] sm:text-xs md:text-sm font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase">
                          {activeStep.id} PROCESS
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-display text-white font-bold tracking-tight mb-1 sm:mb-2">
                        {activeStep.name}
                      </h3>
                      <p className="text-white/80 text-xs sm:text-sm md:text-base max-w-md line-clamp-2 sm:line-clamp-3">
                        {activeStep.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* Animated Border Glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                    <div className="absolute inset-0 rounded-3xl border-2 border-gmr-blue/50 shadow-[inset_0_0_30px_rgba(0,84,166,0.3)]" />
                  </div>
                </div>

                {/* Info Panels - Below Video in Row */}
                <motion.div
                  key={activeStep.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 40 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
                >
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white/5 backdrop-blur-md border border-white/10 p-5 sm:p-6 md:p-8 rounded-2xl lg:rounded-3xl"
                  >
                    <h4 className="text-gmr-blue text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-4 sm:mb-6 flex items-center gap-2">
                      <div className="w-2 h-2 bg-gmr-blue rounded-full" />
                      Execution Standards
                    </h4>
                    <div className="grid grid-cols-1 gap-3 sm:gap-4">
                      {activeStep.activities.map((act, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start gap-3 sm:gap-4 bg-white/5 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-white/5 group hover:border-gmr-blue/50 transition-colors"
                        >
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gmr-blue/20 flex items-center justify-center text-gmr-blue font-bold text-[10px] sm:text-xs shrink-0">
                            {i + 1}
                          </div>
                          <span className="text-white/90 font-medium leading-tight pt-0.5 sm:pt-1 text-xs sm:text-sm md:text-base">
                            {act}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-esg-green/5 backdrop-blur-md border border-esg-green/20 p-5 sm:p-6 md:p-8 rounded-2xl lg:rounded-3xl relative overflow-hidden"
                  >
                    <div className="absolute -top-10 -right-10 opacity-5">
                      <Leaf className="w-32 sm:w-48 h-32 sm:h-48 text-esg-green" />
                    </div>
                    <h4 className="text-esg-green text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-4 sm:mb-6 flex items-center gap-2 relative z-10">
                      <div className="w-2 h-2 bg-esg-green rounded-full animate-pulse" />
                      ESG Achievement
                    </h4>
                    <div className="grid gap-3 sm:gap-4 relative z-10">
                      {activeStep.impacts.map((impact, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 + idx * 0.1 }}
                          className="flex items-center justify-between p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-black/40 border border-white/5 group hover:bg-esg-green/10 transition-colors"
                        >
                          <div className="flex items-center gap-3 sm:gap-4">
                            <div
                              className={clsx(
                                "w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-base sm:text-lg shrink-0",
                                impact.type === "E"
                                  ? "bg-esg-green/20 text-esg-green"
                                  : impact.type === "S"
                                    ? "bg-gmr-blue/20 text-gmr-blue"
                                    : "bg-gmr-red/20 text-gmr-red",
                              )}
                            >
                              {impact.type}
                            </div>
                            <span className="text-white font-medium text-sm sm:text-base md:text-lg">
                              {impact.text}
                            </span>
                          </div>
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
                            <Leaf className="w-5 h-5 text-esg-green" />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>

              {/* Full Width Image Gallery - Below Video and Panels */}
              <motion.div
                key={`${activeStep.id}-images`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="w-full bg-white/5 backdrop-blur-md border border-white/10 p-5 sm:p-6 md:p-8 rounded-2xl lg:rounded-3xl"
              >
                <h4 className="text-white text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-4 sm:mb-6 flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full" />
                  Visual Examples
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                  {stepImages[activeStep.id]?.map((imageSrc, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + idx * 0.1 }}
                      className="relative group rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-300 aspect-video bg-black/40"
                    >
                      <img
                        src={imageSrc}
                        alt={`${activeStep.name} example ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          // Fallback to placeholder if image doesn't exist
                          e.currentTarget.src = bgImage;
                        }}
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Image number indicator */}
                      <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-lg">
                        <span className="text-white/80 text-[10px] font-bold">
                          {idx + 1}/{stepImages[activeStep.id]?.length}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full relative"
              >
                {/* Full-Width Video Card */}
                <div className="relative group rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)] min-h-[600px] sm:min-h-0 sm:aspect-video md:aspect-21/9 bg-black">
                  {/* Video Backgrounds with Crossfade - Landing Page */}
                  {landingVideos.map((videoSrc, index) => (
                    <video
                      key={videoSrc}
                      ref={videoRefs[index]}
                      autoPlay={index === 0}
                      loop={false}
                      muted
                      playsInline
                      preload="auto"
                      className={clsx(
                        "absolute inset-0 w-full h-full object-cover transition-opacity duration-1000",
                        currentVideo === index ? "opacity-100 z-10" : "opacity-0 z-0"
                      )}
                      onEnded={() => {
                        setTimeout(() => {
                          setCurrentVideo((prev) => (prev + 1) % landingVideos.length);
                        }, 500);
                      }}
                    >
                      <source src={videoSrc} type="video/mp4" />
                    </video>
                  ))}
                  
                  {/* Dark Gradient Overlays */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent z-20" />
                  <div className="absolute inset-0 bg-linear-to-r from-black/60 via-transparent to-black/60 z-20" />
                  
                  {/* Animated Border Glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                    <div className="absolute inset-0 rounded-3xl border-2 border-gmr-blue/50 shadow-[inset_0_0_30px_rgba(0,84,166,0.3)]" />
                  </div>

                  {/* Explanation Overlay - Shows when showSteps is true */}
                  <AnimatePresence>
                    {showSteps && (
                      <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="absolute inset-0 flex items-center justify-center md:justify-end z-30"
                      >
                        <div className="w-full h-full max-w-2xl md:max-w-xl flex items-start sm:items-end md:items-center justify-center p-4 sm:p-5 md:p-6 lg:p-8">
                          <div className="w-full bg-black/85 sm:bg-black/80 md:bg-black/70 backdrop-blur-xl border border-white/30 md:border-white/20 rounded-xl md:rounded-2xl p-4 sm:p-4 md:p-6 lg:p-8 shadow-2xl overflow-y-auto max-h-full scrollbar-hide">
                            {/* Header */}
                            <div className="mb-3 sm:mb-3 md:mb-5">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: "50px" }}
                              transition={{ delay: 0.3 }}
                              className="h-0.5 md:h-1 bg-linear-to-r from-gmr-blue to-gmr-red mb-2 md:mb-3"
                            />
                            <h3 className="text-base sm:text-base md:text-lg lg:text-2xl xl:text-3xl font-display font-bold text-white mb-2 md:mb-3 leading-tight">
                              Discover the Power of{" "}
                              <span className="text-transparent bg-clip-text bg-linear-to-r from-esg-green via-gmr-blue to-gmr-red">
                                5S Methodology
                              </span>
                            </h3>
                            <p className="text-white/90 md:text-white/80 text-xs sm:text-xs md:text-sm lg:text-base leading-relaxed">
                              Transform your workplace from chaos to excellence. The 5S methodology creates 
                              a culture of continuous improvement that drives Environmental, Social, and Governance excellence.
                            </p>
                          </div>

                          {/* Key Benefits Stack */}
                          <div className="space-y-2 sm:space-y-2 md:space-y-3 mb-3 sm:mb-3 md:mb-5">
                            {[
                              { icon: "E", text: "Reduce waste", subtext: "Environmental impact", color: "esg-green", iconComp: Leaf },
                              { icon: "S", text: "Enhance safety", subtext: "Employee well-being", color: "gmr-blue", iconComp: Users },
                              { icon: "G", text: "Improve compliance", subtext: "Operational efficiency", color: "gmr-red", iconComp: ShieldCheck }
                            ].map((benefit, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + idx * 0.1 }}
                                className="bg-white/15 md:bg-white/10 backdrop-blur-sm p-2.5 sm:p-3 md:p-4 rounded-lg md:rounded-xl border border-white/30 md:border-white/20 hover:border-white/40 hover:bg-white/20 md:hover:bg-white/15 transition-all duration-300 group cursor-pointer"
                              >
                                <div className="flex items-start gap-2.5 sm:gap-3">
                                  <div className={`w-9 h-9 sm:w-9 sm:h-9 md:w-11 md:h-11 rounded-lg bg-${benefit.color}/20 border border-${benefit.color}/40 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                                    <benefit.iconComp className={`w-4 h-4 sm:w-4 sm:h-4 md:w-5 md:h-5 text-${benefit.color}`} />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <h4 className="text-white font-display font-bold text-sm sm:text-sm md:text-base mb-0.5">
                                      {benefit.text}
                                    </h4>
                                    <p className="text-white/70 md:text-white/60 text-[10px] sm:text-[10px] md:text-xs">
                                      {benefit.subtext}
                                    </p>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>

                          {/* Bottom CTA */}
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="pt-3 sm:pt-3 md:pt-4 border-t border-white/30 md:border-white/20"
                          >
                            <div className="flex items-center gap-2 text-gmr-blue mb-1.5 sm:mb-1.5 md:mb-2">
                              <span className="w-1.5 h-1.5 sm:w-1.5 sm:h-1.5 md:w-2 md:h-2 bg-gmr-blue rounded-full animate-pulse"></span>
                              <span className="text-[10px] sm:text-[10px] md:text-xs font-bold tracking-wider uppercase">Ready to explore</span>
                            </div>
                            <p className="text-white/80 md:text-white/60 text-[10px] sm:text-[10px] md:text-xs leading-relaxed">
                              Select any step above to explore detailed processes
                            </p>
                          </motion.div>
                        </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Bottom Info Bar - Always visible */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 z-30">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="flex items-end justify-between"
                    >
                      <div>
                        <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-gmr-blue/90 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-2 sm:mb-3">
                          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full animate-pulse"></div>
                          <span className="text-white text-[10px] sm:text-xs md:text-sm font-bold tracking-wider uppercase">
                            5S to ESG Journey
                          </span>
                        </div>
                        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-6xl font-display font-bold text-white leading-tight mb-2">
                          Your Path to<br/>
                          <span className="text-transparent bg-clip-text bg-linear-to-r from-esg-green to-gmr-blue">
                            Sustainable Excellence
                          </span>
                        </h2>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Branding */}
        <footer className="mt-8 sm:mt-12 pt-4 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between items-center opacity-40 hover:opacity-100 transition-opacity text-center sm:text-left">
          <div className="text-[9px] sm:text-[10px] font-bold tracking-[0.3em] sm:tracking-[0.4em] uppercase">
            GKEL Sustainability Unit
          </div>
          <div className="text-[9px] sm:text-[10px] font-bold tracking-[0.3em] sm:tracking-[0.4em] uppercase">
            Zero Waste • Zero Harm • Zero Bias
          </div>
        </footer>
      </div>
    </div>
  );
}
