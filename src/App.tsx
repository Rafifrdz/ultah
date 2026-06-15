import { useState, useEffect, useRef, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  Mail,
  Gift,
  HeartHandshake,
  Info,
  Music,
  Check
} from "lucide-react";
import confetti from "canvas-confetti";
import { BIRTHDAY_DATA, NOTE_FREQS } from "./data";

export default function App() {
  // App States
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioTime, setAudioTime] = useState("0:00");
  const [audioDuration, setAudioDuration] = useState("0:00");
  const [letterStarted, setLetterStarted] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [pageRevealed, setPageRevealed] = useState(false);
  const [burstHearts, setBurstHearts] = useState<{ id: number; x: number; y: number; size: number; angle: number; duration: number }[]>([]);
  const [activeFavoriteMemory, setActiveFavoriteMemory] = useState(0);
  const [selectedMemoryIndex, setSelectedMemoryIndex] = useState<number | null>(null);
  const [isLoveModalOpen, setIsLoveModalOpen] = useState(false);
  const [tapSparkles, setTapSparkles] = useState<{ id: number; x: number; y: number }[]>([]);
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; left: number; size: number; delay: number; duration: number }[]>([]);

  // Refs
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loveLetterSectionRef = useRef<HTMLDivElement | null>(null);
  const synthIntervalRef = useRef<number | null>(null);
  const synthOscRef = useRef<OscillatorNode | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Generate background floating hearts
  useEffect(() => {
    const hearts = Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // random horizontal spot (0-100%)
      size: Math.random() * (24 - 12) + 12, // random size key
      delay: Math.random() * 8, // random entry delay
      duration: Math.random() * (12 - 7) + 7, // random velocity
    }));
    setFloatingHearts(hearts);

    // Initial gorgeous confetti celebration on load
    const timer = setTimeout(() => {
      triggerConfettiBurst();
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // Safe Confetti burst helper
  const triggerConfettiBurst = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#ffccd5", "#ff758f", "#c9184a", "#e2af49", "#ffffff"]
    });
  };

  // Sparkly click/tap helper
  const handlePageTap = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newSparkle = { id: Date.now(), x, y };
    setTapSparkles((prev) => [...prev.slice(-15), newSparkle]); // keep last 15
  };

  // Typing animation controller for Love Letter
  useEffect(() => {
    if (!letterStarted) return;

    const fullText = BIRTHDAY_DATA.loveLetter.paragraphs.join("\n\n");
    let currentIndex = 0;
    setTypedText("");

    const interval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setTypedText((prev) => prev + fullText.charAt(currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 38);

    return () => clearInterval(interval);
  }, [letterStarted]);

  // Audio system listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      if (audio.duration) {
        setAudioProgress((audio.currentTime / audio.duration) * 100);

        const curMins = Math.floor(audio.currentTime / 60);
        const curSecs = Math.floor(audio.currentTime % 60);
        setAudioTime(`${curMins}:${curSecs < 10 ? '0' : ''}${curSecs}`);
      }
    };

    const onLoadedMetadata = () => {
      if (audio.duration) {
        const durMins = Math.floor(audio.duration / 60);
        const durSecs = Math.floor(audio.duration % 60);
        setAudioDuration(`${durMins}:${durSecs < 10 ? '0' : ''}${durSecs}`);
      }
    };

    const onAudioEnded = () => {
      setIsPlaying(false);
      setAudioProgress(0);
      setAudioTime("0:00");
    };

    const onAudioError = () => {
      setAudioError(true);
      console.warn("song.mp3 not found or failed to load.");
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onAudioEnded);
    audio.addEventListener("error", onAudioError);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onAudioEnded);
      audio.removeEventListener("error", onAudioError);
    };
  }, []);

  // Web Audio Synthesizer player engine for elegant, zero-resource acoustic piano melodies
  const playIndividualPianoKey = (noteName: string, duration = 0.5) => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const freq = NOTE_FREQS[noteName] || 440;

      // Main oscillator (Soft triangle wave mimicking clean rhodes)
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Warm overtones helper
      const oscOvertone = ctx.createOscillator();
      oscOvertone.type = "triangle";
      oscOvertone.frequency.setValueAtTime(freq * 2, ctx.currentTime);

      // Envelope Generator (Attack Decay Sustain Release) for acoustic dynamic touch
      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.05); // quick attack
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration); // smooth decay release

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0, ctx.currentTime);
      overtoneGain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 0.08);
      overtoneGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration * 0.6);

      // Lowpass Filter for warmer premium feel
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(800, ctx.currentTime);

      // Connections
      osc.connect(gainNode);
      oscOvertone.connect(overtoneGain);

      gainNode.connect(filter);
      overtoneGain.connect(filter);

      filter.connect(ctx.destination);

      osc.start();
      oscOvertone.start();

      osc.stop(ctx.currentTime + duration + 0.1);
      oscOvertone.stop(ctx.currentTime + duration + 0.1);
    } catch (e) {
      console.warn("AudioContext synthesis is blocked or unsupported: ", e);
    }
  };

  // Play/Pause controlling the HTML5 audio element
  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // Audio Play toggle
  const handleMusicToggle = () => {
    // initialize AudioCtx safely on first user touch response
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    if (isPlaying) {
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
    }

    // simple nice tactile feedback
    triggerConfettiBurst();
  };

  // Reveal page with heart burst animation
  const openSpecialMessage = () => {
    // Generate burst hearts from center of screen
    const hearts = Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      x: 50, // % from left (center)
      y: 60, // % from top (button area)
      size: Math.random() * 22 + 14,
      angle: Math.random() * 360,
      duration: Math.random() * 0.8 + 0.9,
    }));
    setBurstHearts(hearts);

    // Trigger confetti
    triggerConfettiBurst();

    // After hearts animate, reveal the page
    setTimeout(() => {
      setLetterStarted(true);
      setIsPlaying(true);
      setPageRevealed(true);
      setBurstHearts([]);
      // scroll to top of new content smoothly
      setTimeout(() => {
        loveLetterSectionRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 400);
    }, 900);
  };



  return (
    <div
      className={`relative font-sans bg-[#fff5f6] text-[#4a3437] overflow-x-hidden selection:bg-[#ffccd5] ${pageRevealed ? "min-h-screen" : "h-screen overflow-hidden"}`}
      onClick={handlePageTap}
    >
      {/* Background ambient glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[12%] -left-[10%] w-[45%] h-[40%] bg-pink-200/30 rounded-full blur-[100px]" />
        <div className="absolute top-[55%] -right-[15%] w-[50%] h-[35%] bg-rose-200/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[5%] left-[5%] w-[35%] h-[35%] bg-amber-100/20 rounded-full blur-[80px]" />
        <div className="absolute top-[30%] left-[60%] w-[30%] h-[30%] bg-pink-100/25 rounded-full blur-[90px]" />

        {/* Floating hearts — subtle */}
        {floatingHearts.map((h) => (
          <div
            key={h.id}
            className="absolute select-none animate-float-slow"
            style={{
              left: `${h.left}%`,
              fontSize: `${h.size}px`,
              animationDelay: `${h.delay}s`,
              animationDuration: `${h.duration}s`,
              bottom: `-50px`,
              opacity: 0.06 + (h.size / 180),
              color: '#ff758f'
            }}
          >
            ♡
          </div>
        ))}
      </div>

      {/* Tap/Click Interactive Ripple Hearts */}
      <AnimatePresence>
        {tapSparkles.map((spark) => (
          <motion.div
            key={spark.id}
            initial={{ opacity: 1, scale: 0.6, y: 0 }}
            animate={{ opacity: 0, scale: 1.6, y: -45 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="absolute pointer-events-none z-50 text-rose-400 text-lg"
            style={{ left: spark.x - 10, top: spark.y - 12 }}
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>

      {/* ============ FLYING HEARTS BURST ANIMATION ============ */}
      <AnimatePresence>
        {burstHearts.map((h) => (
          <motion.div
            key={h.id}
            className="fixed pointer-events-none z-[60] select-none"
            style={{
              left: `${h.x}%`,
              top: `${h.y}%`,
              fontSize: `${h.size}px`,
              originX: 0.5,
              originY: 0.5,
            }}
            initial={{ opacity: 1, scale: 0, x: 0, y: 0, rotate: 0 }}
            animate={{
              opacity: [1, 1, 0],
              scale: [0, 1.4, 1],
              x: Math.cos((h.angle * Math.PI) / 180) * (80 + Math.random() * 140),
              y: -(120 + Math.random() * 280),
              rotate: h.angle * 0.4,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: h.duration, ease: [0.2, 0.8, 0.4, 1] }}
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Embedded secret audio element (song.mp3) */}
      <audio
        ref={audioRef}
        src="/song.mp3"
        preload="auto"
        loop
      />

      {/* ================= HERO SECTION ================= */}
      <header className="relative h-screen flex flex-col justify-center items-center px-6 text-center z-10 select-none">

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative max-w-lg w-full"
        >
          {/* Top shimmer accent line */}
          <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-brand-rose to-transparent mx-auto mb-8 opacity-60" />

          {/* Icon topper */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center border border-pink-100 shadow-lg shadow-pink-100/50 animate-float-slow">
              <Heart className="w-9 h-9 stroke-[1.2] text-brand-rose fill-brand-rose/20" />
            </div>
          </div>

          <div className="space-y-5">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#b87080] uppercase">
              15 Juni 2026
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#c9184a] leading-tight tracking-tight">
              Happy Birthday,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-deep via-brand-rose to-[#e07090]">
                {BIRTHDAY_DATA.girlfriendName}
              </span>
            </h1>
            <p className="font-serif text-base text-[#8a6570] font-normal leading-relaxed max-w-sm mx-auto italic">
              {BIRTHDAY_DATA.hero.subTitle}
            </p>
          </div>

          <div className="pt-8">
            <motion.button
              onClick={openSpecialMessage}
              disabled={pageRevealed}
              className="group relative w-full sm:w-auto px-9 py-4 bg-brand-rose hover:bg-brand-deep text-white font-medium rounded-full shadow-lg shadow-brand-rose/30 hover:shadow-brand-deep/30 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] outline-none disabled:opacity-50"
              whileTap={{ scale: 0.94 }}
            >
              <span className="flex items-center justify-center gap-2.5">
                {BIRTHDAY_DATA.hero.buttonLabel}
                <Heart className="w-4 h-4 fill-white/80 group-hover:scale-125 transition-transform" />
              </span>
            </motion.button>
          </div>

          <div className="h-0.5 w-24 bg-gradient-to-r from-transparent via-brand-rose to-transparent mx-auto mt-8 opacity-40" />
        </motion.div>
      </header>

      {/* ================= REST OF PAGE (revealed after button click) ================= */}
      <AnimatePresence>
        {pageRevealed && (
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >

            {/* ================= SPECIAL CALENDAR SECTION ================= */}
            <section className="py-8 px-6 max-w-md mx-auto z-10 text-center relative">
              <motion.div
                initial={{ opacity: 0, y: 35, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="bg-white p-7 rounded-3xl border border-pink-100/80 shadow-lg shadow-pink-100/40 space-y-6 relative overflow-hidden"
              >
                {/* Top accent */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-rose/40 to-transparent" />

                <div className="text-center">
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-[#b87080] uppercase mb-2">
                    Juni 2026
                  </p>
                  <h3 className="font-serif text-xl font-bold text-brand-deep">
                    Hari Ulang Tahunmu
                  </h3>
                  <p className="text-xs text-[#a08090] mt-1">Your Day.</p>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-y-3.5 gap-x-1 text-center font-sans text-xs pt-1">
                  {/* Days header */}
                  {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((day, idx) => (
                    <span key={idx} className={`font-bold pb-2 border-b border-pink-100/50 ${idx === 0 ? "text-brand-rose" : idx === 6 ? "text-pink-400" : "text-gray-400"}`}>
                      {day}
                    </span>
                  ))}

                  {/* Empty placeholders before Monday, June 1, 2026 */}
                  <div className="py-1" />

                  {/* Days of June (1 to 30) */}
                  {Array.from({ length: 30 }).map((_, i) => {
                    const dayNum = i + 1;
                    const isJune15 = dayNum === 15;
                    const isSunday = dayNum % 7 === 0;
                    const isSaturday = dayNum % 7 === 6;

                    if (isJune15) {
                      return (
                        <div key={dayNum} className="relative py-1 flex items-center justify-center">
                          <button
                            onClick={() => {
                              triggerConfettiBurst();
                            }}
                            className="relative w-8 h-8 flex items-center justify-center font-bold text-white rounded-full bg-brand-rose cursor-pointer shadow-md hover:scale-110 active:scale-95 transition-all duration-300 z-10"
                            title="Your Special Day! 🎂"
                          >
                            {dayNum}
                            {/* Ring highlighters */}
                            <span className="absolute -inset-1.5 rounded-full border border-dashed border-brand-deep animate-[spin_20s_linear_infinite] pointer-events-none" />
                            <span className="absolute -inset-2.5 rounded-full border border-brand-rose/60 animate-[spin_10s_linear_infinite] pointer-events-none" />
                          </button>
                          {/* "your day" tag */}
                          <div className="absolute top-8.5 bg-brand-deep text-[8.5px] tracking-wider font-extrabold text-white px-2 py-0.5 rounded-full shadow-md z-20 whitespace-nowrap animate-bounce uppercase">
                            your day 💖
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div key={dayNum} className="py-1 flex items-center justify-center text-[#4a3437]">
                        <span className={`w-8 h-8 flex items-center justify-center rounded-full transition-all hover:bg-pink-50/80 ${isSunday ? "text-brand-rose font-semibold" : isSaturday ? "text-pink-400 font-medium" : "text-[#5e4448]"
                          }`}>
                          {dayNum}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </section>


            {/* ================= FLOATING MUSIC PLAYER ================= */}
            <div className="fixed bottom-6 right-6 z-50 max-w-xs transition-all duration-300">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="relative bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-pink-100 flex items-center gap-3.5"
              >
                <button
                  onClick={handleMusicToggle}
                  className={`w-11 h-11 flex items-center justify-center rounded-full text-white shadow-md transition-transform duration-300 active:scale-95 ${isPlaying
                    ? "bg-brand-rose animate-spin-slow"
                    : "bg-brand-deep hover:bg-brand-rose"
                    }`}
                >
                  {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white translate-x-0.5" />}
                </button>

                <div className="flex-1 min-w-[124px]">
                  <p className="text-xs font-semibold text-[#8b555d] truncate flex items-center gap-1.5">
                    <Music className="w-3 h-3 text-brand-rose" />
                    Lagu untuk Adel 🎵
                  </p>

                  {/* Audio visualization bars */}
                  {isPlaying ? (
                    <div className="flex gap-0.5 h-3 items-end overflow-hidden my-1">
                      <span className="w-0.5 bg-brand-rose rounded-xs animate-[bounce_1.4s_infinite] h-full" />
                      <span className="w-0.5 bg-brand-rose rounded-xs animate-[bounce_0.8s_infinite] h-4/6" style={{ animationDelay: '0.1s' }} />
                      <span className="w-0.5 bg-brand-rose rounded-xs animate-[bounce_1.1s_infinite] h-5/6" style={{ animationDelay: '0.2s' }} />
                      <span className="w-0.5 bg-brand-rose rounded-xs animate-[bounce_1.5s_infinite] h-3/6" style={{ animationDelay: '0.3s' }} />
                    </div>
                  ) : (
                    <p className="text-[10px] text-gray-400 mt-0.5">Musik Dijeda</p>
                  )}

                  {/* Simulated Progress bar */}
                  <div className="w-full bg-[#f3e3e4] h-1 rounded-full overflow-hidden mt-1 relative">
                    <div
                      className="bg-brand-rose h-full transition-all duration-300"
                      style={{ width: `${audioProgress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[9px] text-[#a47b81] mt-1">
                    <span>{audioTime}</span>
                    <span>{audioDuration}</span>
                  </div>
                </div>
              </motion.div>
            </div>


            {/* ================= LOVE LETTER SECTION ================= */}
            <section
              id="love-letter"
              ref={loveLetterSectionRef}
              className="py-12 md:py-20 px-6 max-w-xl mx-auto z-10"
            >
              <motion.div
                onClick={() => { if (!letterStarted) setLetterStarted(true); }}
                className="relative bg-white rounded-3xl shadow-lg shadow-pink-100/50 border border-pink-100/80 overflow-hidden cursor-pointer"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.3 }}
              >
                {/* top bar */}
                <div className="h-0.5 bg-gradient-to-r from-brand-rose/60 via-brand-gold/40 to-brand-rose/60" />

                <div className="p-7 sm:p-10 space-y-6">
                  <div className="flex justify-between items-center border-b border-pink-50 pb-4">
                    <div className="flex items-center gap-2.5">
                      <HeartHandshake className="text-brand-rose w-5 h-5" />
                      <h2 className="font-serif text-xl sm:text-2xl font-semibold text-brand-deep">
                        {BIRTHDAY_DATA.loveLetter.title}
                      </h2>
                    </div>
                    <span className="text-[10px] font-medium tracking-widest text-[#b08090] uppercase">
                      15 Juni 2026
                    </span>
                  </div>

                  {!letterStarted ? (
                    <div className="py-10 text-center space-y-5">
                      <div className="w-14 h-14 rounded-full bg-pink-50 flex items-center justify-center mx-auto text-brand-rose border border-pink-100">
                        <Mail className="w-6 h-6" />
                      </div>
                      <p className="text-sm text-[#9a7580] leading-relaxed max-w-xs mx-auto">
                        Ada surat yang menunggumu di dalam sini.
                      </p>
                      <div className="inline-block px-6 py-2.5 rounded-full bg-brand-rose text-white text-xs font-medium shadow-md shadow-brand-rose/30 hover:bg-brand-deep transition-all">
                        Buka surat
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="font-serif text-[#5a3e43] leading-[1.9] text-[15px] sm:text-base whitespace-pre-line text-left italic min-h-[140px]">
                        <span className="typewriter-cursor">{typedText}</span>
                      </div>

                      <div className="pt-4 border-t border-pink-50 text-right space-y-1 select-none">
                        <p className="text-[11px] text-gray-400">Tertanda,</p>
                        <p className="font-cursive text-2xl text-brand-deep tracking-wide px-1">
                          {BIRTHDAY_DATA.loveLetter.signature}
                        </p>
                      </div>

                      <div className="flex justify-end items-center text-[11px] font-medium pt-1 text-gray-400">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setTypedText(BIRTHDAY_DATA.loveLetter.paragraphs.join("\n\n"));
                          }}
                          className="text-brand-rose/70 hover:text-brand-deep transition-all underline underline-offset-2 decoration-1"
                        >
                          Tampilkan semua
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </section>







            {/* ================= PHOTO GRID SECTION ================= */}
            <section className="py-16 px-6 z-10 relative border-t border-pink-100/60 mesh-board bg-[#fffbfc]">

              {/* Scattered Polaroid Gallery */}
              <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-xl mx-auto pt-6 pb-6">
                {BIRTHDAY_DATA.favoriteMemories.slice(0, 9).map((mem, index) => {
                  const polaroidStyles = [
                    { rotate: "-rotate-6", translate: "translate-x-0.5 translate-y-1" },
                    { rotate: "rotate-3", translate: "-translate-x-1 -translate-y-1.5" },
                    { rotate: "-rotate-2", translate: "translate-x-1.5 -translate-y-0.5" },
                    { rotate: "rotate-5", translate: "-translate-x-0.5 translate-y-2" },
                    { rotate: "-rotate-4", translate: "translate-x-1 -translate-y-1" },
                    { rotate: "rotate-2", translate: "-translate-x-1.5 translate-y-0.5" },
                    { rotate: "-rotate-3", translate: "translate-x-1 translate-y-1.5" },
                    { rotate: "rotate-4", translate: "-translate-x-1 -translate-y-1" },
                    { rotate: "-rotate-5", translate: "translate-x-1.5 translate-y-1" }
                  ];
                  const style = polaroidStyles[index % polaroidStyles.length];

                  return (
                    <motion.button
                      key={mem.id}
                      initial={{ opacity: 0, y: 20, scale: 0.9 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.6, delay: index * 0.05 }}
                      className={`relative bg-white p-1.5 pb-5 sm:p-2 sm:pb-7 shadow-md hover:shadow-xl border border-pink-50 rounded-xs cursor-pointer group flex flex-col items-center ${style.rotate} ${style.translate} hover:rotate-0 hover:scale-[1.06] hover:z-20 transition-all duration-300`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedMemoryIndex(index);
                      }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {/* Mini Wooden Peg/Clip */}
                      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-1.5 h-4 sm:w-2 sm:h-5 bg-[#d4a373] rounded-xs shadow-xs border border-[#b5835a] z-10" />

                      {/* Polaroid Image Frame */}
                      <div className="w-full aspect-square overflow-hidden bg-gray-50 border border-gray-100 rounded-2xs">
                        <img
                          src={mem.url}
                          alt=""
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Fullscreen photo lightbox */}
              <AnimatePresence>
                {selectedMemoryIndex !== null && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
                    onClick={() => setSelectedMemoryIndex(null)}
                  >
                    <motion.div
                      initial={{ scale: 0.88, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.88, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="relative max-w-sm w-full"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Polaroid frame */}
                      <div className="bg-white p-3 pb-10 rounded-sm shadow-2xl">
                        <img
                          src={BIRTHDAY_DATA.favoriteMemories[selectedMemoryIndex].url}
                          alt=""
                          className="w-full aspect-square object-cover rounded-xs"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Close button */}
                      <button
                        onClick={() => setSelectedMemoryIndex(null)}
                        className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white text-[#4a3437] flex items-center justify-center shadow-lg text-sm font-semibold hover:bg-pink-50 transition-colors"
                      >
                        ✕
                      </button>

                      {/* Nav prev/next */}
                      <div className="flex justify-between mt-4 px-1">
                        <button
                          onClick={() => setSelectedMemoryIndex(prev => prev !== null && prev > 0 ? prev - 1 : 8)}
                          className="text-white/70 hover:text-white transition-colors text-sm px-3 py-1"
                        >
                          ← Prev
                        </button>
                        <span className="text-white/40 text-xs self-center">
                          {selectedMemoryIndex + 1} / 9
                        </span>
                        <button
                          onClick={() => setSelectedMemoryIndex(prev => prev !== null && prev < 8 ? prev + 1 : 0)}
                          className="text-white/70 hover:text-white transition-colors text-sm px-3 py-1"
                        >
                          Next →
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>



            {/* ================= FINAL GREETING SECTION ================= */}
            <footer className="relative min-h-[85vh] flex flex-col justify-center items-center px-6 text-center py-16 border-t border-pink-100 select-none bg-white">

              {/* Ambient glow */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[40%] bg-pink-100/40 rounded-full blur-[100px]" />
              </div>

              <div className="max-w-lg space-y-8 relative z-10">
                <div className="h-0.5 w-20 bg-gradient-to-r from-transparent via-brand-rose/50 to-transparent mx-auto" />

                <div className="w-16 h-16 bg-pink-50 border border-pink-100 rounded-full flex items-center justify-center mx-auto animate-float-slow">
                  <Heart className="w-7 h-7 text-brand-rose fill-brand-rose/30 stroke-[1.3]" />
                </div>

                <div className="space-y-4">
                  <h2 className="font-serif text-4xl sm:text-5xl font-bold text-brand-deep leading-tight">
                    Happy Birthday,
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-deep via-brand-rose to-[#e07090]">
                      Adel
                    </span>
                  </h2>
                  <p className="font-serif text-base text-[#8a6570] max-w-sm mx-auto leading-relaxed italic">
                    {BIRTHDAY_DATA.final.subText}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setIsLoveModalOpen(true);
                      triggerConfettiBurst();
                      playIndividualPianoKey("C5", 0.1);
                      setTimeout(() => playIndividualPianoKey("E5", 0.15), 100);
                      setTimeout(() => playIndividualPianoKey("G5", 0.25), 200);
                      setTimeout(() => playIndividualPianoKey("C6", 0.45), 300);
                    }}
                    className="group px-9 py-4 bg-brand-rose hover:bg-brand-deep text-white font-medium rounded-full shadow-lg shadow-brand-rose/30 hover:shadow-brand-deep/30 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                  >
                    <span className="flex items-center justify-center gap-2">
                      {BIRTHDAY_DATA.final.oneLastMessageBtn}
                      <Heart className="w-4 h-4 fill-white/70 group-hover:scale-125 transition-transform" />
                    </span>
                  </button>
                </div>

                <div className="h-0.5 w-20 bg-gradient-to-r from-transparent via-brand-rose/30 to-transparent mx-auto" />
                <p className="text-[10px] text-[#c0a0a8] tracking-widest">
                  dibuat pas nyokot tulang
                </p>
              </div>
            </footer>


            {/* ================= ONE LAST MESSAGE FULL-SCREEN GORGEOUS MODAL ================= */}
            <AnimatePresence>
              {isLoveModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-romantic-gradient select-none">

                  {/* Dynamic ongoing heavy premium confetti background loop */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                    {Array.from({ length: 30 }).map((_, i) => (
                      <div
                        key={i}
                        className="absolute text-brand-rose/25 animate-[spin_4s_linear_infinite] pointer-events-none"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          fontSize: `${Math.random() * 24 + 10}px`,
                          animationDelay: `${Math.random() * 5}s`,
                          opacity: 0.3
                        }}
                      >
                        ❤️
                      </div>
                    ))}
                  </div>

                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 100, damping: 15 }}
                    className="relative p-8 md:p-14 bg-white/95 rounded-4xl border-3 border-brand-rose shadow-2xl text-center max-w-lg space-y-8 z-10 overflow-hidden shadow-pink-200"
                  >
                    {/* Inner design layout elements */}
                    <div className="w-24 h-24 rounded-full bg-[#fff0f2] flex items-center justify-center mx-auto text-brand-rose animate-bounce border-2 border-pink-200 shadow-lg">
                      <Heart className="w-12 h-12 fill-brand-rose text-brand-rose" />
                    </div>

                    <div className="space-y-5">
                      <h1 className="font-cursive text-5xl sm:text-6xl md:text-7xl font-bold text-brand-deep tracking-wide leading-none">
                        {BIRTHDAY_DATA.final.fullScreenLoveMsg}
                      </h1>
                      <p className="font-serif text-[#744c53] text-[15px] sm:text-base leading-relaxed italic max-w-sm mx-auto">
                        Cieee ada yang ulang tahun nihhh 🥳

                        Umurnya nambah, tapi semoga nggak nambah galaknya ya wkwkwk.

                        Semoga semua yang kamu pengenin pelan-pelan tercapai. ❤️
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-4 max-w-xs mx-auto">
                      {/* Send fireworks trigger button */}
                      <button
                        onClick={() => {
                          triggerConfettiBurst();
                          // trigger second side balloon
                          confetti({
                            particleCount: 80,
                            angle: 60,
                            spread: 55,
                            origin: { x: 0 }
                          });
                          confetti({
                            particleCount: 80,
                            angle: 120,
                            spread: 55,
                            origin: { x: 1 }
                          });
                          playIndividualPianoKey("C6", 0.3);
                        }}
                        className="flex-1 py-3 bg-brand-rose hover:bg-brand-deep text-white text-sm font-medium rounded-full transition-all shadow-md flex items-center justify-center gap-1.5 active:scale-95"
                      >
                        Rayakan! 🎉
                      </button>

                      <button
                        onClick={() => setIsLoveModalOpen(false)}
                        className="flex-1 py-3 bg-pink-50 hover:bg-pink-100 border border-pink-200 text-brand-deep text-sm font-medium rounded-full transition-all flex items-center justify-center gap-1.5 active:scale-95"
                      >
                        Tutup
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
