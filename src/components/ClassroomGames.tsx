import React, { useState, useEffect, useRef } from 'react';
import { sound } from './SoundManager';
import { RefreshCw, Play, Timer, Trophy, ArrowRight, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ClassroomGamesProps {
  isTeacherMode: boolean;
  onGamePlayed: (gameKey: string) => void;
  teamScores: { teamA: number; teamB: number };
  setTeamScores: React.Dispatch<React.SetStateAction<{ teamA: number; teamB: number }>>;
  genAlphaMode?: boolean;
}

export default function ClassroomGames({
  isTeacherMode,
  onGamePlayed,
  teamScores,
  setTeamScores,
  genAlphaMode = false
}: ClassroomGamesProps) {
  const [activeGame, setActiveGame] = useState<'wheel' | 'showdown' | 'kahoot' | 'hotseat' | 'oddout'>('wheel');

  // Helper to append scores globally
  const awardPoint = (team: 'A' | 'B', pts: number) => {
    sound.playCorrect();
    setTeamScores(prev => ({
      ...prev,
      teamA: team === 'A' ? Math.max(0, prev.teamA + pts) : prev.teamA,
      teamB: team === 'B' ? Math.max(0, prev.teamB + pts) : prev.teamB
    }));
  };

  // ---------------------------------------------------------------------------
  // --- GAME 1: TRUE OR FALSE SHOWDOWN (Stand up = TRUE | Sit down = FALSE) ---
  // ---------------------------------------------------------------------------
  const showdownQuestions = [
    { text: 'The school caretaker fixes things and looks after our school building.', correct: true, slide: 'Q1' },
    { text: 'My aunt\'s son is my uncle.', correct: false, slide: 'Q2' },
    { text: 'We use "enjoy" with -ing verb (e.g. enjoy swimming).', correct: true, slide: 'Q3' },
    { text: 'A librarian cooks lunch for students in the school kitchen.', correct: false, slide: 'Q4' },
    { text: 'We use "want" with "to + verb" (e.g. wants to try).', correct: true, slide: 'Q5' },
    { text: 'The word "never" means 100% of the time.', correct: false, slide: 'Q6' }
  ];
  const [showdownIdx, setShowdownIdx] = useState(0);
  const [showdownAnswered, setShowdownAnswered] = useState<boolean | null>(null);

  // ---------------------------------------------------------------------------
  // --- GAME 2: SPIN THE WHEEL - SENTENCE CHALLENGE ---
  // ---------------------------------------------------------------------------
  const wheelCategories = [
    { label: 'Family Member', desc: 'Describe a family member (cousin, grandma, aunt, uncle)', color: '#8b5cf6' },
    { label: 'School Helper', desc: 'Who works in school? (caretaker, librarian, cook, nurse)', color: '#ef4444' },
    { label: 'Love / Enjoy + -ing', desc: 'Make a sentence with love or enjoy (e.g., enjoy playing football)', color: '#10b981' },
    { label: 'Want / Hope + to', desc: 'Make a sentence with want or hope (e.g., hope to win a prize)', color: '#0ea5e9' },
    { label: 'Frequency Adverb', desc: 'Use always, usually, sometimes, or never in a sentence', color: '#14b8a6' },
    { label: 'both / too / but', desc: 'Connect two ideas using both, too, or but', color: '#f43f5e' }
  ];
  const [wheelDegree, setWheelDegree] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedCategoryIdx, setSelectedCategoryIdx] = useState<number | null>(null);
  const [wheelTimer, setWheelTimer] = useState(30);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerIntervalRef = useRef<any>(null);

  const startWheelTimer = () => {
    setWheelTimer(30);
    setIsTimerRunning(true);
    sound.playClick();
  };

  useEffect(() => {
    if (isTimerRunning) {
      timerIntervalRef.current = setInterval(() => {
        setWheelTimer(prev => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            sound.playWrong();
            clearInterval(timerIntervalRef.current);
            return 0;
          }
          if (prev <= 6) {
            sound.playTick();
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerIntervalRef.current);
    }
    return () => clearInterval(timerIntervalRef.current);
  }, [isTimerRunning]);

  const spinWheel = () => {
    if (isSpinning) return;
    onGamePlayed('wheel');
    setIsSpinning(true);
    setSelectedCategoryIdx(null);
    setIsTimerRunning(false);
    
    // Multi spins + randomized ending sector
    const randomSector = Math.floor(Math.random() * wheelCategories.length);
    const degreePerSector = 360 / wheelCategories.length;
    
    // Spin at least 5 entire rotations
    const spinDegrees = wheelDegree + (360 * 5) + (360 - (randomSector * degreePerSector)) - (wheelDegree % 360);
    setWheelDegree(spinDegrees);

    // Audio ticking simulation
    let tickCount = 0;
    const totalTicks = 35;
    const intervalTime = 70;
    const ticker = setInterval(() => {
      sound.playTick();
      tickCount++;
      if (tickCount >= totalTicks) {
        clearInterval(ticker);
      }
    }, intervalTime);

    setTimeout(() => {
      setIsSpinning(false);
      setSelectedCategoryIdx(randomSector);
      sound.playFanfare();
    }, 3000);
  };

  // ---------------------------------------------------------------------------
  // --- GAME 3: KAHOOT QUIZ ---
  // ---------------------------------------------------------------------------
  const kahootDeck = [
    {
      q: 'Which sentence is correct?',
      options: [
        { key: 'A', text: 'My little sister wants try the sack race.', bg: 'bg-rose-500' },
        { key: 'B', text: 'My little sister wants to try the sack race.', bg: 'bg-amber-500', correct: true },
        { key: 'C', text: 'My little sister wants trying the sack race.', bg: 'bg-emerald-500' },
        { key: 'D', text: 'My little sister wants tried the sack race.', bg: 'bg-indigo-500' }
      ],
      hint: "Use 'want + to + verb'!"
    },
    {
      q: 'Unscramble "e t a k a r e r c": The person who fixes school things is the...',
      options: [
        { key: 'A', text: 'Librarian', bg: 'bg-rose-500' },
        { key: 'B', text: 'Cook', bg: 'bg-amber-500' },
        { key: 'C', text: 'Caretaker', bg: 'bg-emerald-500', correct: true },
        { key: 'D', text: 'Teacher', bg: 'bg-indigo-500' }
      ],
      hint: "He fixes broken things in school!"
    },
    {
      q: 'Complete: "My dad enjoys _____ the football team."',
      options: [
        { key: 'A', text: 'coached', bg: 'bg-rose-500' },
        { key: 'B', text: 'to coach', bg: 'bg-amber-500' },
        { key: 'C', text: 'coaching', bg: 'bg-emerald-500', correct: true },
        { key: 'D', text: 'coaches', bg: 'bg-indigo-500' }
      ],
      hint: 'enjoy + -ing'
    },
    {
      q: 'What does a librarian do in school?',
      options: [
        { key: 'A', text: 'Prepares my lunch', bg: 'bg-rose-500' },
        { key: 'B', text: 'Cleans the playground', bg: 'bg-amber-500' },
        { key: 'C', text: 'Lends me books to read', bg: 'bg-emerald-500', correct: true },
        { key: 'D', text: 'Keeps me fit in P.E.', bg: 'bg-indigo-500' }
      ],
      hint: "Books, reading, library!"
    }
  ];
  const [kahootIdx, setKahootIdx] = useState(0);
  const [kahootChoice, setKahootChoice] = useState<string | null>(null);
  const [kahootTimer, setKahootTimer] = useState(15);
  const [kahootTimerRunning, setKahootTimerRunning] = useState(true);
  const [kahootRevealed, setKahootRevealed] = useState(false);
  const kahootRef = useRef<any>(null);

  useEffect(() => {
    if (kahootTimerRunning && !kahootRevealed) {
      kahootRef.current = setInterval(() => {
        setKahootTimer(prev => {
          if (prev <= 1) {
            setKahootRevealed(true);
            sound.playWrong();
            clearInterval(kahootRef.current);
            return 0;
          }
          sound.playKahootBeep();
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(kahootRef.current);
    }
    return () => clearInterval(kahootRef.current);
  }, [kahootTimerRunning, kahootRevealed, kahootIdx]);

  const selectKahootOption = (option: any) => {
    if (kahootRevealed) return;
    onGamePlayed('kahoot');
    setKahootChoice(option.key);
    setKahootRevealed(true);
    setKahootTimerRunning(false);
    if (option.correct) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }
  };

  const nextKahoot = () => {
    setKahootIdx(p => (p < kahootDeck.length - 1 ? p + 1 : 0));
    setKahootRevealed(false);
    setKahootChoice(null);
    setKahootTimer(15);
    setKahootTimerRunning(true);
    sound.playClick();
  };

  // ---------------------------------------------------------------------------
  // --- GAME 4: HOT SEAT - DESCRIBE IT! ---
  // ---------------------------------------------------------------------------
  const hotseatFamily = ['Cousin', 'Grandma', 'Uncle', 'Aunt', 'Surfing', 'Skateboarding'];
  const hotseatSchool = ['Caretaker', 'Librarian', 'School Cook', 'P.E. Teacher', 'School Nurse', 'Community'];
  const [hotseatDeckName, setHotseatDeckName] = useState<'family' | 'school'>('family');
  const [hotseatIdx, setHotseatIdx] = useState(0);
  const [isHotseatHidden, setIsHotseatHidden] = useState(true);
  const [hotseatScore, setHotseatScore] = useState(0);
  const [hotseatTimer, setHotseatTimer] = useState(60);
  const [hotseatRunning, setHotseatRunning] = useState(false);
  const hotseatRefRef = useRef<any>(null);

  const activeHotseatDeck = hotseatDeckName === 'family' ? hotseatFamily : hotseatSchool;

  const startHotseat = () => {
    setHotseatTimer(60);
    setHotseatScore(0);
    setHotseatIdx(0);
    setIsHotseatHidden(true);
    setHotseatRunning(true);
    sound.playCorrect();
  };

  useEffect(() => {
    if (hotseatRunning) {
      hotseatRefRef.current = setInterval(() => {
        setHotseatTimer(prev => {
          if (prev <= 1) {
            setHotseatRunning(false);
            sound.playWrong();
            clearInterval(hotseatRefRef.current);
            return 0;
          }
          if (prev <= 11) {
            sound.playTick();
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(hotseatRefRef.current);
    }
    return () => clearInterval(hotseatRefRef.current);
  }, [hotseatRunning]);

  const hotseatCorrect = () => {
    sound.playCorrect();
    setHotseatScore(s => s + 1);
    setIsHotseatHidden(true);
    if (hotseatIdx < activeHotseatDeck.length - 1) {
      setHotseatIdx(s => s + 1);
    } else {
      setHotseatRunning(false);
      sound.playFanfare();
    }
  };

  const hotseatPass = () => {
    sound.playClick();
    setIsHotseatHidden(true);
    if (hotseatIdx < activeHotseatDeck.length - 1) {
      setHotseatIdx(s => s + 1);
    } else {
      setHotseatRunning(false);
      sound.playWrong();
    }
  };

  // ---------------------------------------------------------------------------
  // --- GAME 5: ODD ONE OUT (Language Detective) ---
  // ---------------------------------------------------------------------------
  const oddOutQuestions = [
    {
      id: 1,
      title: 'School Community Jobs vs Activities',
      words: [
        { text: 'Librarian', isOdd: false },
        { text: 'Caretaker', isOdd: false },
        { text: 'School Cook', isOdd: false },
        { text: 'Skateboarding', isOdd: true }
      ],
      explanation: 'Skateboarding is a sport/activity! The other three are community jobs in a school.'
    },
    {
      id: 2,
      title: 'Grammar Verb Patterns: -ing vs to + verb',
      words: [
        { text: 'enjoy swimming', isOdd: false },
        { text: 'love drawing', isOdd: false },
        { text: 'like reading', isOdd: false },
        { text: 'want to run', isOdd: true }
      ],
      explanation: "'want to run' takes 'to + verb', whereas enjoy, love, and like take '-ing' verbs!"
    },
    {
      id: 3,
      title: 'Family Members vs Community Helpers',
      words: [
        { text: 'Aunt', isOdd: false },
        { text: 'Uncle', isOdd: false },
        { text: 'Cousin', isOdd: false },
        { text: 'Nurse', isOdd: true }
      ],
      explanation: 'A nurse is a healthcare worker! Aunt, uncle, and cousin are family members.'
    },
    {
      id: 4,
      title: 'Adverbs of Frequency vs Connectors',
      words: [
        { text: 'always', isOdd: false },
        { text: 'usually', isOdd: false },
        { text: 'sometimes', isOdd: false },
        { text: 'because', isOdd: true }
      ],
      explanation: "'because' is a connector for reasons! Always, usually, and sometimes are adverbs of frequency."
    },
    {
      id: 5,
      title: 'Action Verbs vs Linking Words',
      words: [
        { text: 'surfing', isOdd: false },
        { text: 'sack race', isOdd: false },
        { text: 'baking bread', isOdd: false },
        { text: 'both', isOdd: true }
      ],
      explanation: "'both' is a linking connector word, while the others are fun sports and activities!"
    },
    {
      id: 6,
      title: 'Grammar Patterns: Want / Hope / Decide',
      words: [
        { text: 'hope to win', isOdd: false },
        { text: 'decide to go', isOdd: false },
        { text: 'want to try', isOdd: false },
        { text: 'hate cooking', isOdd: true }
      ],
      explanation: "'hate cooking' uses the '-ing' verb pattern, while hope, decide, and want all use 'to + verb'!"
    }
  ];

  const [oddOutIdx, setOddOutIdx] = useState(0);
  const [oddOutSelected, setOddOutSelected] = useState<string | null>(null);
  const [oddOutAnswered, setOddOutAnswered] = useState<boolean | null>(null);

  const checkOddOutAnswer = () => {
    if (!oddOutSelected) return;
    onGamePlayed('oddout');
    const currentQ = oddOutQuestions[oddOutIdx];
    const chosenWordObj = currentQ.words.find(w => w.text === oddOutSelected);
    const isCorrect = chosenWordObj?.isOdd === true;

    setOddOutAnswered(isCorrect);
    if (isCorrect) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }
  };

  const classTitles = [
    { id: 'wheel', label: '🎡 Spin-The-Wheel' },
    { id: 'showdown', label: '🔴 T/F Showdown' },
    { id: 'kahoot', label: '🟣 Kahoot Quiz Arena' },
    { id: 'hotseat', label: '🔥 Hot Seat Game' },
    { id: 'oddout', label: '🔎 Odd One Out!' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
      
      {/* Side menu selection */}
      <div className="lg:col-span-1 bg-white text-slate-900 rounded-[24px] lg:rounded-[32px] p-4 lg:p-5 shadow-[4px_4px_0px_0px_#0f172a] border-4 border-slate-900 flex flex-col justify-between">
        <div>
          <h3 className="text-xs font-black font-mono text-indigo-600 uppercase tracking-widest mb-3 lg:mb-4">Class Arcade Selection</h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:flex lg:flex-col gap-2">
            {classTitles.map(game => (
              <button
                key={game.id}
                onClick={() => {
                  setActiveGame(game.id as any);
                  sound.playClick();
                }}
                className={`py-2 lg:py-3 px-2 lg:px-4 rounded-xl text-center lg:text-left text-[10px] sm:text-xs font-black transition-all cursor-pointer border-2 ${
                  activeGame === game.id
                    ? 'bg-amber-400 border-slate-900 text-slate-950 shadow-[1.5px_1.5px_0px_0px_#000] lg:shadow-[2px_2px_0px_0px_#000]'
                    : 'bg-white border-slate-300 text-slate-700 hover:border-slate-900 hover:bg-slate-50'
                }`}
              >
                {game.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scoring board */}
        <div className="mt-4 lg:mt-8 pt-3 lg:pt-6 border-t-2 border-slate-200">
          <h4 className="text-xs font-black uppercase tracking-widest text-[#b45309] mb-4 flex items-center justify-between font-mono">
            <span>🏆 Team Scoreboard</span>
            <Trophy className="h-4 w-4 text-[#b45309] animate-pulse" />
          </h4>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className={`p-3 rounded-xl border-2 border-slate-900 text-center shadow-[2px_2px_0px_0px_#000] relative transition-all ${teamScores.teamA > teamScores.teamB ? 'bg-teal-100 border-dashed border-emerald-400' : 'bg-slate-50'}`}>
              {teamScores.teamA > teamScores.teamB && (
                <span className="absolute -top-2.5 right-1 text-xs animate-bounce" title="Leading Team!">👑</span>
              )}
              <p className="text-[10px] uppercase font-mono font-black text-teal-850">ALPHA TEAM</p>
              <p className="text-2xl font-black font-mono mt-1 text-slate-900">{teamScores.teamA}</p>
              <div className="flex justify-center gap-1.5 mt-2">
                <button onClick={() => awardPoint('A', 1)} className="px-2 py-0.5 rounded border border-slate-900 bg-white text-slate-950 text-xs font-black font-mono cursor-pointer shadow-[1px_1px_0px_0px_#000] active:translate-y-[1px] active:shadow-none">+1</button>
                <button onClick={() => awardPoint('A', -1)} className="px-2 py-0.5 rounded border border-slate-900 bg-slate-100 text-slate-950 text-xs font-black font-mono cursor-pointer shadow-[1px_1px_0px_0px_#000] active:translate-y-[1px] active:shadow-none">-1</button>
              </div>
            </div>

            <div className={`p-3 rounded-xl border-2 border-slate-900 text-center shadow-[2px_2px_0px_0px_#000] relative transition-all ${teamScores.teamB > teamScores.teamA ? 'bg-rose-100 border-dashed border-rose-450' : 'bg-slate-50'}`}>
              {teamScores.teamB > teamScores.teamA && (
                <span className="absolute -top-2.5 right-1 text-xs animate-bounce" title="Leading Team!">👑</span>
              )}
              <p className="text-[10px] uppercase font-mono font-black text-rose-850">SIGMA TEAM</p>
              <p className="text-2xl font-black font-mono mt-1 text-slate-900">{teamScores.teamB}</p>
              <div className="flex justify-center gap-1.5 mt-2">
                <button onClick={() => awardPoint('B', 1)} className="px-2 py-0.5 rounded border border-slate-900 bg-white text-slate-950 text-xs font-black font-mono cursor-pointer shadow-[1px_1px_0px_0px_#000] active:translate-y-[1px] active:shadow-none">+1</button>
                <button onClick={() => awardPoint('B', -1)} className="px-2 py-0.5 rounded border border-slate-900 bg-slate-100 text-slate-950 text-xs font-black font-mono cursor-pointer shadow-[1px_1px_0px_0px_#000] active:translate-y-[1px] active:shadow-none">-1</button>
              </div>
            </div>
          </div>
          
          <button
            id="btn-reset-teams"
            onClick={() => {
              setTeamScores({ teamA: 0, teamB: 0 });
              sound.playWrong();
            }}
            className="w-full text-center py-2.5 border-2 border-slate-900 hover:bg-slate-50 rounded-xl text-[10px] font-black tracking-widest text-[#ef4444] uppercase font-mono cursor-pointer bg-white shadow-[2px_2px_0px_0px_#000]"
          >
            Wipe Score Board
          </button>
        </div>
      </div>

      {/* Main Game panel visualizer */}
      <div className="lg:col-span-3 bg-white rounded-[32px] border-4 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a] p-6 relative min-h-120 flex flex-col justify-between">
        
        {/* --- GAME 1: SPIN THE WHEEL --- */}
        {activeGame === 'wheel' && (
          <div className="flex flex-col items-center w-full h-full justify-between">
            <h3 className="text-xl font-black text-slate-950 border-b-2 border-slate-200 pb-3 mb-6 w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 uppercase tracking-tight">
              <span>🎡 Spin-the-Wheel Challenge</span>
              <span className="text-xs bg-purple-100 border-2 border-slate-900 text-purple-900 font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-[2px_2px_0px_0px_#000]">Sentence Challenge</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full items-center">
              
              {/* Spinner Wheel Graphic */}
              <div className="flex flex-col items-center relative">
                <div className="absolute top-0 z-20 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-slate-950 -mt-2.5" />
                
                <div className="w-60 h-60 rounded-full border-4 border-slate-900 relative shadow-[4px_4px_0px_0px_#000] overflow-hidden flex items-center justify-center transform"
                  style={{
                    transform: `rotate(${wheelDegree}deg)`,
                    transitionProperty: isSpinning ? 'transform' : 'none',
                    transitionDuration: '3000ms',
                    background: 'conic-gradient(#8b5cf6 0% 16.6%, #ef4444 16.6% 33.3%, #10b981 33.3% 50%, #0ea5e9 50% 66.6%, #14b8a6 66.6% 83.3%, #f43f5e 83.3% 100%)'
                  }}
                >
                  {wheelCategories.map((cat, idx) => (
                    <div
                      key={idx}
                      className="absolute text-[8px] sm:text-[9px] font-black text-white text-center w-28 uppercase tracking-wider leading-none"
                      style={{
                        transform: `rotate(${idx * 60 + 30}deg) translate(50px) rotate(-${idx * 60 + 30}deg)`
                      }}
                    >
                      {cat.label.replace(' Sentence', '')}
                    </div>
                  ))}
                  <div className="absolute w-12 h-12 bg-white rounded-full border-4 border-slate-900 shadow-md flex items-center justify-center font-black text-[10px] text-slate-900">
                    GO!
                  </div>
                </div>

                <button
                  id="btn-spin-wheel"
                  disabled={isSpinning}
                  onClick={spinWheel}
                  className="mt-6 px-10 py-3.5 bg-amber-400 hover:bg-amber-350 text-slate-955 font-black rounded-2xl cursor-pointer border-4 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a] disabled:cursor-not-allowed uppercase text-xs tracking-wider transition active:translate-y-[2px] active:shadow-none flex items-center gap-2"
                >
                  <RefreshCw className={`h-4.5 w-4.5 ${isSpinning ? 'animate-spin' : ''}`} />
                  <span>{isSpinning ? 'SPINNING...' : 'TAP TO SPIN!'}</span>
                </button>
              </div>

              {/* Instructions Panel */}
              <div className="flex flex-col bg-[#fefaf0] border-2 border-slate-900 p-5 rounded-2xl h-full justify-between shadow-[2px_2px_0px_0px_#0f172a]">
                <div>
                  <h4 className="text-sm font-black uppercase tracking-widest text-slate-500 mb-2">Instructions</h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-4 font-bold">
                    - Invite student to spin target wheel.
                    <br />- Build high compliance sentence of category.
                    <br />- Clock counts 30 sec standard to reply!
                  </p>

                  <AnimatePresence mode="wait">
                    {selectedCategoryIdx !== null && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="p-4.5 rounded-xl border-2 border-slate-900 text-white shadow-[2px_2px_0px_0px_#000]"
                        style={{ backgroundColor: wheelCategories[selectedCategoryIdx].color }}
                      >
                        <span className="text-[10px] uppercase font-black text-amber-250 font-mono tracking-widest leading-none block">SELECTED SLOT:</span>
                        <h5 className="text-xl font-black mt-1 uppercase tracking-tight">{wheelCategories[selectedCategoryIdx].label}</h5>
                        <p className="text-xs md:text-sm text-white mt-2 font-bold bg-black/25 p-2 rounded border border-white/10 leading-relaxed text-left">
                          Clues: {wheelCategories[selectedCategoryIdx].desc}
                        </p>
                        
                        <div className="mt-4 pt-3 border-t border-white/25">
                          <p className="text-[10px] uppercase font-mono font-black text-amber-300 tracking-wider">AWARD POINT FOR COMPLETED CLAUSE:</p>
                          <div className="flex gap-2 mt-2">
                            <button onClick={(e) => { e.stopPropagation(); awardPoint('A', 1); }} className="flex-1 py-1.5 text-xs font-black uppercase font-mono bg-black/40 hover:bg-black/80 text-white border border-white/30 rounded cursor-pointer transition active:translate-y-[1px]">+1 Alpha</button>
                            <button onClick={(e) => { e.stopPropagation(); awardPoint('B', 1); }} className="flex-1 py-1.5 text-xs font-black uppercase font-mono bg-black/40 hover:bg-black/80 text-white border border-white/30 rounded cursor-pointer transition active:translate-y-[1px]">+1 Sigma</button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Timer Area */}
                <div className="mt-4 pt-4 border-t-2 border-slate-200 flex flex-col items-center gap-2.5">
                  <div className="bg-teal-300 border-2 border-slate-900 px-4 py-1.5 rounded-xl font-mono text-base font-black text-slate-950 shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5">
                    <span>Countdown Clock: 00:{wheelTimer < 10 ? `0${wheelTimer}` : wheelTimer}</span>
                  </div>
                  <div className="flex gap-2 w-full">
                    <button
                      id="btn-timer-start"
                      disabled={isSpinning}
                      onClick={startWheelTimer}
                      className="flex-1 text-center py-2 bg-slate-900 text-white rounded-xl text-xs font-black border-2 border-slate-900 hover:bg-slate-800 cursor-pointer shadow-[2px_2px_0px_0px_#000]"
                    >
                      Start Clock
                    </button>
                    <button
                      id="btn-timer-reset"
                      onClick={() => {
                        setIsTimerRunning(false);
                        setWheelTimer(30);
                        sound.playClick();
                      }}
                      className="px-3 py-2 bg-white border-2 border-slate-900 rounded-xl text-xs font-black text-slate-800 hover:bg-slate-50 cursor-pointer shadow-[2px_2px_0px_0px_#000]"
                    >
                      Reset
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* --- GAME 2: TRUE OR FALSE SHOWDOWN --- */}
        {activeGame === 'showdown' && (
          <div className="flex flex-col items-center w-full grow justify-between">
            <h3 className="text-xl font-black text-slate-950 border-b-2 border-slate-200 pb-3 mb-6 w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 uppercase tracking-tight">
              <span>🔴 True or False Showdown!</span>
              <span className="text-xs bg-rose-100 border-2 border-slate-900 text-rose-900 font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-[2px_2px_0px_0px_#000]">Stand Up = True | Sit Down = False</span>
            </h3>

            {showdownIdx < showdownQuestions.length ? (
              <div className="w-full text-center flex flex-col justify-between items-center">
                <div className="p-3 bg-slate-100 border-2 border-slate-900 rounded-xl w-full text-xs font-mono font-black text-slate-700 mb-6 flex justify-between shadow-[2px_2px_0px_0px_#000]">
                  <span>SHOWDOWN CARD {showdownIdx + 1}/{showdownQuestions.length}</span>
                  <span>SLIDE {showdownQuestions[showdownIdx].slide}</span>
                </div>

                <div className="bg-rose-50 border-4 border-slate-900 p-8 rounded-[30px] mb-8 min-h-40 flex flex-col justify-center items-center text-center w-full shadow-[6px_6px_0px_0px_#0f172a]">
                  <p className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 italic font-mono max-w-3xl leading-relaxed">
                    "{showdownQuestions[showdownIdx].text}"
                  </p>
                </div>

                {showdownAnswered === null ? (
                  <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <button
                      id="btn-showdown-true"
                      onClick={() => {
                        onGamePlayed('showdown');
                        const isCorrect = showdownQuestions[showdownIdx].correct === true;
                        setShowdownAnswered(true);
                        if (isCorrect) {
                          sound.playCorrect();
                        } else {
                          sound.playWrong();
                        }
                      }}
                      className="w-full sm:w-64 py-5 bg-emerald-400 hover:bg-emerald-350 text-slate-955 text-sm font-black border-4 border-slate-900 uppercase rounded-2xl shadow-[4px_4px_0px_0px_#000] cursor-pointer flex flex-col items-center gap-1.5"
                    >
                      <span className="text-2xl">🧍‍♂️</span>
                      <span>STAND UP (TRUE)</span>
                    </button>

                    <button
                      id="btn-showdown-false"
                      onClick={() => {
                        onGamePlayed('showdown');
                        const isCorrect = showdownQuestions[showdownIdx].correct === false;
                        setShowdownAnswered(false);
                        if (isCorrect) {
                          sound.playCorrect();
                        } else {
                          sound.playWrong();
                        }
                      }}
                      className="w-full sm:w-64 py-5 bg-rose-455 bg-rose-400 hover:bg-rose-350 text-slate-955 text-sm font-black border-4 border-slate-900 uppercase rounded-2xl shadow-[4px_4px_0px_0px_#000] cursor-pointer flex flex-col items-center gap-1.5"
                    >
                      <span className="text-2xl">🧎‍♀️</span>
                      <span>SIT DOWN (FALSE)</span>
                    </button>
                  </div>
                ) : (
                  <div className="text-center w-full animate-fade-in flex flex-col items-center">
                    <div className="bg-slate-50 p-5 rounded-2xl border-2 border-slate-900 inline-block max-w-md w-full mb-6 shadow-[3px_3px_0px_0px_#0f172a]">
                      <p className="text-base font-black tracking-tight flex items-center justify-center gap-2 mb-2">
                        {showdownAnswered === showdownQuestions[showdownIdx].correct ? (
                          <span className="text-emerald-600">🎉 SUCCESSFUL DISCOVERY!</span>
                        ) : (
                          <span className="text-rose-500">⚠️ WRONG DECISION ACTION!</span>
                        )}
                      </p>
                      <p className="text-xs text-slate-650 leading-relaxed font-bold">
                        Correct statement state is: <span className="underline font-black text-indigo-700 bg-white px-1.5">{showdownQuestions[showdownIdx].correct ? 'TRUE (Stand Up!)' : 'FALSE (Sit Down!)'}</span>.
                      </p>

                      <div className="mt-4 pt-3 border-t border-slate-200">
                        <p className="text-[10px] uppercase font-mono font-black text-indigo-650 mb-1.5">Award survival point to team:</p>
                        <div className="flex gap-2 justify-center">
                          <button onClick={() => awardPoint('A', 1)} className="px-3 py-1 bg-teal-100 hover:bg-teal-200 text-teal-800 text-[10px] font-black font-mono border border-slate-900 rounded cursor-pointer shadow-[1px_1px_0px_0px_#000] active:translate-y-[1px] active:shadow-none">+1 Alpha</button>
                          <button onClick={() => awardPoint('B', 1)} className="px-3 py-1 bg-rose-100 hover:bg-rose-200 text-rose-800 text-[10px] font-black font-mono border border-slate-900 rounded cursor-pointer shadow-[1px_1px_0px_0px_#000] active:translate-y-[1px] active:shadow-none">+1 Sigma</button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <button
                        id="btn-showdown-next"
                        onClick={() => {
                          setShowdownAnswered(null);
                          setShowdownIdx(idx => idx + 1);
                          sound.playClick();
                        }}
                        className="px-8 py-3 bg-amber-400 hover:bg-amber-350 border-2 border-slate-900 text-slate-950 font-black rounded-xl text-xs uppercase shadow-[2px_2px_0px_0px_#000] cursor-pointer"
                      >
                        Next Showdown Clause →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-6 w-full animate-fade-in">
                <div className="inline-block p-4 rounded-xl bg-rose-400 text-slate-95 w-fit border-2 border-slate-900 shadow-[2px_2px_0px_0px_#000] mb-4 text-3xl">🔴</div>
                <h4 className="text-xl font-black text-slate-900 uppercase">Showdown Deck Cleared!</h4>
                <p className="text-xs text-gray-600 mt-2 max-w-sm mx-auto font-black uppercase">
                  Class completed all stand/sit health diagnosis trials. Reset loops below!
                </p>
                <div className="mt-8 flex justify-center">
                  <button
                    id="btn-showdown-restart"
                    onClick={() => {
                      setShowdownIdx(0);
                      setShowdownAnswered(null);
                      sound.playClick();
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-slate-900 font-black rounded-xl text-xs uppercase shadow-[2px_2px_0px_0px_#000] hover:bg-slate-50 cursor-pointer text-slate-800"
                  >
                    <RefreshCw className="h-4 w-4" /> Restart Showdown Loop
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* --- GAME 3: KAHOOT QUIZ --- */}
        {activeGame === 'kahoot' && (
          <div className="flex flex-col h-full justify-between w-full">
            <div className="flex justify-between items-center border-b-2 border-slate-200 pb-3 mb-6">
              <h3 className="text-xl font-black text-slate-950 uppercase tracking-tight">🟣 Kahoot Quiz Arena</h3>
              <div className="flex items-center gap-1 bg-rose-100 border-2 border-slate-900 px-3 py-1 rounded-full text-rose-900 font-mono font-black text-xs shadow-[2px_2px_0px_0px_#000]">
                <span>QUIZ CLOCK: {kahootTimer} SEC</span>
              </div>
            </div>

            <div className="bg-slate-900 text-white rounded-[24px] p-6 mb-6 text-center border-4 border-slate-900 shadow-[4px_4px_0px_0px_#000] relative min-h-32 flex flex-col justify-center items-center">
              <span className="text-[10px] uppercase font-black tracking-widest bg-emerald-500/10 border border-emerald-500/30 text-[#10b981] px-3 py-1 rounded-full mb-3 font-mono">QUESTION {kahootIdx + 1} OF {kahootDeck.length}</span>
              <p className="text-xl md:text-2xl font-black tracking-tight italic font-mono text-teal-105 text-amber-200">"{kahootDeck[kahootIdx].q}"</p>
            </div>

            {/* Answer color tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {kahootDeck[kahootIdx].options.map((option) => {
                const isSelected = kahootChoice === option.key;
                const isCorrect = option.correct === true;
                
                let borderStyle = 'border-slate-900 border-4 shadow-[4px_4px_0px_0px_#000]';
                if (kahootRevealed) {
                  if (isCorrect) borderStyle = 'border-emerald-400 border-4 shadow-[2px_2px_0px_0px_#000]';
                  else if (isSelected) borderStyle = 'border-rose-400 border-4 opacity-50 shadow-none';
                  else borderStyle = 'opacity-25 border-slate-900 border-2';
                }

                return (
                  <button
                    key={option.key}
                    id={`btn-kahoot-${option.key}`}
                    disabled={kahootRevealed}
                    onClick={() => selectKahootOption(option)}
                    className={`p-5 rounded-xl text-left text-white font-black flex items-center justify-between transition-all cursor-pointer border-2 duration-100 ${option.bg} ${borderStyle} active:translate-y-[2px]`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="p-1 px-2.5 bg-black/30 rounded-lg text-sm font-mono font-black border border-white/20">{option.key}</span>
                      <span className="text-sm sm:text-base tracking-normal uppercase font-black">{option.text}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {kahootRevealed && (
              <div className="mt-6 bg-[#fefaf0] border-2 border-slate-900 p-5 rounded-2xl flex flex-col gap-4 shadow-[3px_3px_0px_0px_#000]">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-indigo-650 font-mono block">GRAMMAR CRITICAL SUMMARY</span>
                    <p className="text-xs text-slate-700 font-bold mt-1">Rule: {kahootDeck[kahootIdx].hint}</p>
                  </div>
                  <button
                    id="btn-kahoot-next"
                    onClick={nextKahoot}
                    className="px-5 py-2.5 bg-amber-400 border-2 border-slate-900 hover:bg-amber-350 text-slate-950 text-xs font-black rounded-lg cursor-pointer shadow-[2px_2px_0px_0px_#000] uppercase shrink-0"
                  >
                    {kahootIdx < kahootDeck.length - 1 ? 'Next Question →' : 'Restart Loop ↺'}
                  </button>
                </div>
                
                <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 font-mono">Award point to quickest correct answer:</span>
                  <div className="flex gap-2">
                    <button onClick={() => awardPoint('A', 1)} className="px-3 py-1 bg-teal-100 hover:bg-teal-200 text-teal-850 text-[10px] font-black font-mono border border-slate-900 rounded-lg cursor-pointer shadow-[1px_1px_0px_0px_#000] active:translate-y-[1px] active:shadow-none">+1 Alpha</button>
                    <button onClick={() => awardPoint('B', 1)} className="px-3 py-1 bg-rose-100 hover:bg-rose-200 text-rose-855 text-rose-850 text-[10px] font-black font-mono border border-slate-900 rounded-lg cursor-pointer shadow-[1px_1px_0px_0px_#000] active:translate-y-[1px] active:shadow-none">+1 Sigma</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* --- GAME 4: HOT SEAT --- */}
        {activeGame === 'hotseat' && (
          <div className="flex flex-col items-center w-full grow justify-between">
            <h3 className="text-xl font-black text-slate-950 border-b-2 border-slate-200 pb-3 mb-6 w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 uppercase tracking-tight">
              <span>🔥 Hot Seat - Describe It!</span>
              <span className="text-xs bg-purple-100 border-2 border-slate-900 text-purple-900 font-black tracking-wider px-3 py-1 rounded-full shadow-[2px_2px_0px_0px_#000]">Active Class Presentation Play</span>
            </h3>

            {!hotseatRunning ? (
              <div className="text-center py-4 w-full flex flex-col items-center">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 font-mono">Configure HotSeat Round</p>
                <h4 className="text-sm font-bold text-slate-700 mb-6">Choose vocab subset for classmate to define:</h4>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center w-full max-w-lg">
                  <button
                    id="btn-deck-family"
                    onClick={() => { setHotseatDeckName('family'); sound.playClick(); }}
                    className={`flex-1 py-4 px-6 rounded-2xl border-2 text-xs font-black cursor-pointer transition uppercase tracking-tight shadow-[2px_2px_0px_0px_#0f172a] ${
                      hotseatDeckName === 'family' 
                        ? 'bg-rose-100 border-slate-900 text-slate-950 font-black' 
                        : 'bg-white border-slate-250 text-slate-700 hover:border-slate-900'
                    }`}
                  >
                    👨‍👩‍👧 Family & Activities List
                  </button>
                  <button
                    id="btn-deck-school"
                    onClick={() => { setHotseatDeckName('school'); sound.playClick(); }}
                    className={`flex-1 py-4 px-6 rounded-2xl border-2 text-xs font-black cursor-pointer transition uppercase tracking-tight shadow-[2px_2px_0px_0px_#0f172a] ${
                      hotseatDeckName === 'school' 
                        ? 'bg-indigo-100 border-slate-900 text-slate-950 font-black' 
                        : 'bg-white border-slate-250 text-slate-700 hover:border-slate-900'
                    }`}
                  >
                    🏫 School Community List
                  </button>
                </div>

                <button
                  id="btn-hotseat-launch"
                  onClick={startHotseat}
                  className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white text-xs border-2 border-slate-900 font-extrabold rounded-2xl transition shadow-[4px_4px_0px_0px_#000] cursor-pointer flex items-center justify-center gap-2 max-w-sm"
                >
                  <Play className="h-4 w-4 text-emerald-405 text-emerald-450" /> Start 60-Second Arena!
                </button>
              </div>
            ) : (
              <div className="w-full flex flex-col items-center animate-fade-in">
                
                {/* Stats board */}
                <div className="flex justify-between items-center bg-[#fefaf0] border-2 border-slate-900 rounded-xl p-4 w-full mb-6 shadow-[2px_2px_0px_0px_#000]">
                  <div className="flex items-center gap-1.5 font-mono font-black text-xs text-rose-700">
                    <span>COOLDOWN: {hotseatTimer < 10 ? `0${hotseatTimer}` : hotseatTimer} SEC</span>
                  </div>
                  <div className="text-xs font-black text-slate-900 font-mono uppercase">
                    SCORE: <span className="text-[#8b5cf6]">{hotseatScore} ACCUMULATED WORD</span>
                  </div>
                </div>

                {/* Secret word board */}
                <div className="bg-slate-950 text-white border-4 border-slate-900 rounded-3xl p-8 mb-6 min-h-44 w-full flex flex-col justify-center items-center text-center shadow-[4px_4px_0px_0px_#000]">
                  {isHotseatHidden ? (
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-3xl">👀</span>
                      <p className="text-xs font-black uppercase tracking-wider text-teal-400">Word is hidden from seated player</p>
                      <button
                        id="btn-hotseat-reveal"
                        onClick={() => { setIsHotseatHidden(false); sound.playClick(); }}
                        className="mt-3 text-[10px] bg-teal-400 border-2 border-slate-900 text-slate-950 shadow-[2px_2px_0px_0px_#000] px-4 py-1.5 rounded-lg font-black"
                      >
                        REVEAL SECRET WORD NOW
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <span className="text-xs font-black text-[#f43f5e] uppercase tracking-widest font-mono mb-2">DESCRIBE THIS DEFINITION:</span>
                      <h4 className="text-5xl md:text-6xl lg:text-7xl font-black text-teal-400 font-mono tracking-tight uppercase bg-black/40 border-2 border-slate-800 p-5 rounded-2xl shadow-[4px_4px_0px_0px_#000]">{activeHotseatDeck[hotseatIdx]}</h4>
                      <p className="text-xs text-slate-350 mt-4 font-black">Classmate must guess exact spelling! No saying root!</p>
                      <button
                        id="btn-hotseat-hide"
                        onClick={() => { setIsHotseatHidden(true); sound.playClick(); }}
                        className="mt-4 text-[9px] uppercase font-black text-slate-400 hover:text-white"
                      >
                        [Hide word again]
                      </button>
                    </div>
                  )}
                </div>

                {/* Descriptor triggers */}
                <div className="flex flex-col gap-3 w-full max-w-md">
                  <div className="flex gap-4 justify-center">
                    <button
                      id="btn-hotseat-correct"
                      onClick={hotseatCorrect}
                      className="flex-1 py-3.5 bg-emerald-400 border-2 border-slate-900 text-slate-900 font-black rounded-xl text-xs sm:text-xs shadow-[2px_2px_0px_0px_#000] hover:bg-emerald-300 cursor-pointer uppercase transition"
                    >
                      Guessed! ✅ (+1 Word Score)
                    </button>
                    <button
                      id="btn-hotseat-pass"
                      onClick={hotseatPass}
                      className="py-3.5 px-6 border-2 border-slate-900 bg-white text-slate-800 font-bold hover:bg-slate-50 rounded-xl text-xs sm:text-xs shadow-[2px_2px_0px_0px_#000] cursor-pointer uppercase"
                    >
                      Pass
                    </button>
                  </div>
                  
                  <div className="bg-slate-100 border-2 border-slate-900 p-3.5 rounded-2xl flex flex-col items-center gap-2">
                    <p className="text-[10px] uppercase font-mono font-black text-slate-650">Award point directly to team:</p>
                    <div className="flex gap-2 w-full">
                      <button onClick={() => awardPoint('A', 1)} className="flex-1 py-1 px-2.5 bg-teal-105 bg-teal-100 hover:bg-teal-200 text-teal-800 text-[10px] font-black font-mono border border-slate-900 rounded shadow-[1px_1px_0px_0px_#000] cursor-pointer active:translate-y-[1px] active:shadow-none">+1 Alpha</button>
                      <button onClick={() => awardPoint('B', 1)} className="flex-1 py-1 px-2.5 bg-rose-105 bg-rose-100 hover:bg-rose-200 text-rose-800 text-[10px] font-black font-mono border border-slate-900 rounded shadow-[1px_1px_0px_0px_#000] cursor-pointer active:translate-y-[1px] active:shadow-none">+1 Sigma</button>
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

        {/* --- GAME 5: ODD ONE OUT (Language Detective) --- */}
        {activeGame === 'oddout' && (
          <div className="flex flex-col items-center h-full justify-between w-full">
            <h3 className="text-xl font-black text-slate-950 border-b-2 border-slate-200 pb-3 mb-6 w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 uppercase tracking-tight">
              <span>🔎 Odd One Out: Language Detective</span>
              <span className="text-xs bg-amber-100 border-2 border-slate-900 text-amber-900 font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-[2px_2px_0px_0px_#000]">Category & Grammar Buster</span>
            </h3>

            <div className="w-full">
              {/* Tracker */}
              <div className="flex justify-between text-xs font-mono font-black text-slate-500 mb-3 px-1">
                <span>QUESTION {oddOutIdx + 1}/{oddOutQuestions.length}</span>
                <span>CATEGORY: {oddOutQuestions[oddOutIdx].title}</span>
              </div>

              {/* Header Box */}
              <div className="bg-[#fdf2fe] border-4 border-[#560e51] rounded-[24px] p-5 sm:p-6 text-center text-slate-900 mb-6 shadow-[4px_4px_0px_0px_#560e51]">
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#9b2c98] font-mono block mb-1">CHALLENGE:</span>
                <h4 className="text-lg sm:text-xl font-black text-[#560e51] uppercase tracking-tight">
                  Which word or phrase DOES NOT belong in this set?
                </h4>
              </div>

              {/* 4 Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {oddOutQuestions[oddOutIdx].words.map((item, idx) => {
                  const isSelected = oddOutSelected === item.text;
                  return (
                    <button
                      key={idx}
                      disabled={oddOutAnswered !== null}
                      onClick={() => {
                        setOddOutSelected(item.text);
                        sound.playClick();
                      }}
                      className={`p-5 rounded-2xl border-3 border-[#560e51] font-black text-base sm:text-lg cursor-pointer transition-all flex items-center justify-between text-left ${
                        isSelected
                          ? 'bg-amber-300 text-[#560e51] shadow-[4px_4px_0px_0px_#560e51] translate-x-[-2px] translate-y-[-2px]'
                          : 'bg-white hover:bg-fuchsia-50 text-slate-900 shadow-[2px_2px_0px_0px_#560e51]'
                      }`}
                    >
                      <span>{item.text}</span>
                      <span className="w-7 h-7 rounded-full border-2 border-[#560e51] bg-white flex items-center justify-center text-xs font-mono font-black">
                        {String.fromCharCode(65 + idx)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Action panels triggers */}
              {oddOutAnswered === null ? (
                <div className="flex justify-center">
                  <button
                    id="btn-oddout-check"
                    disabled={!oddOutSelected}
                    onClick={checkOddOutAnswer}
                    className="px-8 py-3.5 bg-[#78c222] border-3 border-[#560e51] hover:bg-lime-400 disabled:bg-slate-200 disabled:text-slate-400 disabled:border-slate-400 text-[#560e51] font-black rounded-xl text-xs sm:text-sm uppercase shadow-[3px_3px_0px_0px_#560e51] cursor-pointer disabled:cursor-not-allowed"
                  >
                    Check Odd One Out ✅
                  </button>
                </div>
              ) : (
                <div className="text-center animate-fade-in flex flex-col items-center">
                  <div className={`border-3 border-[#560e51] p-5 rounded-2xl text-xs sm:text-sm font-bold max-w-lg w-full mb-6 shadow-[4px_4px_0px_0px_#560e51] ${
                    oddOutAnswered ? 'bg-emerald-50 text-emerald-950' : 'bg-rose-50 text-rose-950'
                  }`}>
                    {oddOutAnswered ? (
                      <p className="text-emerald-700 font-black text-base mb-1">🎉 Spot On! Excellent Observation!</p>
                    ) : (
                      <p className="text-rose-700 font-black text-base mb-1">⚠️ Not quite! Try to analyze the categories.</p>
                    )}
                    <p className="text-slate-800 text-xs sm:text-sm font-semibold mt-2 leading-relaxed">
                      💡 <span className="font-extrabold">{oddOutQuestions[oddOutIdx].explanation}</span>
                    </p>

                    <div className="mt-4 pt-3 border-t border-[#560e51]/20">
                      <p className="text-[10px] uppercase font-mono font-black text-[#9b2c98] mb-1.5">Award point to team:</p>
                      <div className="flex gap-2 justify-center">
                        <button onClick={() => awardPoint('A', 1)} className="px-3 py-1 bg-teal-100 hover:bg-teal-200 text-teal-900 text-[10px] font-black font-mono border border-[#560e51] rounded cursor-pointer shadow-[1px_1px_0px_0px_#560e51]">+1 Alpha</button>
                        <button onClick={() => awardPoint('B', 1)} className="px-3 py-1 bg-rose-100 hover:bg-rose-200 text-rose-900 text-[10px] font-black font-mono border border-[#560e51] rounded cursor-pointer shadow-[1px_1px_0px_0px_#560e51]">+1 Sigma</button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <button
                      id="btn-oddout-next"
                      onClick={() => {
                        setOddOutSelected(null);
                        setOddOutAnswered(null);
                        if (oddOutIdx < oddOutQuestions.length - 1) {
                          setOddOutIdx(idx => idx + 1);
                        } else {
                          setOddOutIdx(0);
                        }
                      }}
                      className="px-8 py-3.5 bg-amber-400 hover:bg-amber-300 border-3 border-[#560e51] text-[#560e51] font-black rounded-xl text-xs sm:text-sm uppercase shadow-[3px_3px_0px_0px_#560e51] cursor-pointer"
                    >
                      {oddOutIdx < oddOutQuestions.length - 1 ? 'Next Odd One Out Task →' : 'Restart Game ↺'}
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>

    </div>
  );
}
