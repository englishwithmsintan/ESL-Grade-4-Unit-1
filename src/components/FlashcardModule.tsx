import React, { useState } from 'react';
import { FLASHCARDS } from '../data/reviewData';
import { Flashcard } from '../types';
import { sound } from './SoundManager';
import { 
  ChevronLeft, 
  ChevronRight, 
  RefreshCw, 
  CheckCircle2, 
  Circle, 
  Eye, 
  EyeOff,
  BookOpen, 
  Layers,
  Search,
  Volume2,
  Sparkles,
  Printer,
  ListFilter,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ALPHAZ_LINGO: { [word: string]: { slang: string, desc: string, eg: string } } = {
  'Cousin': {
    slang: 'Squad Relly 👥',
    desc: 'Your aunt or uncle\'s offspring. Automatic family squad member with shared lore.',
    eg: 'My cousin and I are both locked into football on weekends.'
  },
  'Grandma / Grandmother': {
    slang: 'Matriarch GOAT 👵',
    desc: 'The supreme family matriarch who cooks peak food and drops legendary wisdom.',
    eg: 'My grandma taught me secret baking recipes, total W.'
  },
  'Grandpa / Grandfather': {
    slang: 'Lorekeeper Elder 👴',
    desc: 'The wise elder who drops endless old-school lore and story arcs.',
    eg: 'Grandpa telling stories about the past is pure cinema.'
  },
  'Aunt': {
    slang: 'Cool Relly Boss 👩‍🦱',
    desc: 'Your mum or dad\'s sister. The fun family member who buys you snacks.',
    eg: 'My aunt bought me new skateboarding gear, absolute W.'
  },
  'Uncle': {
    slang: 'Coach Bro 🧔',
    desc: 'Your mum or dad\'s brother. Always down to coach football or hype you up.',
    eg: 'My uncle taught me how to score goals like a pro.'
  },
  'Surfing': {
    slang: 'Wave Riding Rizz 🏄',
    desc: 'Riding massive sea waves on a board. High aura water sport.',
    eg: 'Ollie is surfing the big waves with max composure.'
  },
  'Skateboarding': {
    slang: 'Street Grind Zoom 🛹',
    desc: 'Grinding rails and doing kickflips on a wooden deck with wheels.',
    eg: 'Skateboarding at break time gives instant +100 aura points.'
  },
  'Football': {
    slang: 'Goal Scoring Derby ⚽',
    desc: 'The ultimate turf game where you kick the sphere into the net.',
    eg: 'Scoring the winning goal in football had the whole squad hype.'
  },
  'Basketball': {
    slang: 'Hoop Dunking League 🏀',
    desc: 'Bouncing and dunking the ball into high net hoops. Peak height rizz.',
    eg: 'Ezra plays basketball every single day because it keeps his vibes high.'
  },
  'Warm up': {
    slang: 'Pre-Game Buff 🧘‍♂️',
    desc: 'Stretching your muscles before sports so your body doesn\'t catch a muscle debuff.',
    eg: 'Warming up before the match prevents L-tier injuries.'
  },
  'Caretaker': {
    slang: 'Facility Repair Boss 🛠️',
    desc: 'The school MVP who fixes everything broken and keeps the campus clean.',
    eg: 'Mr. Aziz the caretaker fixes broken desks in 2 seconds flat.'
  },
  'Librarian': {
    slang: 'Lore Curator 📚',
    desc: 'The guardian of comic books and story lore in the quiet library hub.',
    eg: 'The librarian hooked me up with the newest adventure comics.'
  },
  'Cook': {
    slang: 'School Meal Alchemist 🧑‍🍳',
    desc: 'The culinary legend who prepares hot food for the whole student lobby.',
    eg: 'Our school cook made legendary noodles today, total W.'
  },
  'P.E. Teacher': {
    slang: 'Fitness Buff Captain 🏃',
    desc: 'The teacher who runs sports drills and keeps your stamina stat high.',
    eg: 'P.E. teacher had us doing sprint drills to build max stamina.'
  },
  'School Nurse': {
    slang: 'HP Restorer 🏥',
    desc: 'The medical legend who slaps bandages on cuts and cures low HP.',
    eg: 'School nurse fixed my scraped knee with a tough decal.'
  },
  'love / enjoy + -ing': {
    slang: 'Vibe Matcher Verb 💜',
    desc: 'Grammar pattern for things you heavily enjoy doing (e.g., love playing).',
    eg: 'Everyone loves taking part in sports day!'
  },
  'hope / want / learn + to...': {
    slang: 'Goal Unlocker Verb 🎯',
    desc: 'Grammar pattern for future ambitions (e.g., want to learn, hope to win).',
    eg: 'I hope to win a prize this year, no cap.'
  },
  'Adverbs of Frequency': {
    slang: 'Pace Tracker Bar 📊',
    desc: 'Words that measure how often something happens (always, usually, sometimes, never).',
    eg: 'He is always smiling on shift, 100% frequency.'
  },
  'both / too / but': {
    slang: 'Linker Connectors 🔗',
    desc: 'Words that connect two ideas or highlight similarities and contrasts.',
    eg: 'We both enjoy reading comics at lunchtime.'
  },
  'Sore throat': {
    slang: 'Choked Aura 🔇',
    desc: 'When your vocal cords lose their skibidi rizz because your throat is cooked from coughing too hard.',
    eg: 'My throat is so cooked that I have absolute negative rizz when singing, fr fr.'
  },
  'High temperature / Fever': {
    slang: 'Max Overheat Cooking 🔥',
    desc: 'When your body temperature hits max overheat and starts cooking. No cap, your brain is melting.',
    eg: 'Bro is cooking at 39°C. Total overheat, needs some ice, fr fr.'
  },
  'Stomachache': {
    slang: 'Tummy Skibidi Bloat 🤢',
    desc: 'When the spicy food backfires and does a Fanum Tax on your digesting vibes.',
    eg: 'My stomach is crying after eating those spicy chips. Pure Ohio vibes.'
  },
  'Headache': {
    slang: 'Lagging Intel Node 🤯',
    desc: 'When your brain has 999+ ping and is literally glitching. Bro is lagging.',
    eg: 'This lesson is so high-ping my brain is literally lagging with a headache.'
  }
};

const CATEGORY_MAP: { [key: string]: { label: string; icon: string; bg: string; border: string; text: string; desc: string } } = {
  'family': {
    label: 'Family Members',
    icon: '👨‍👩‍👧',
    bg: 'bg-rose-50',
    border: 'border-rose-400',
    text: 'text-rose-900',
    desc: 'Vocabulary describing relatives, family connections, and household relationships.'
  },
  'community-helper': {
    label: 'School Jobs & Community Helpers',
    icon: '🧑‍🏫',
    bg: 'bg-cyan-50',
    border: 'border-cyan-400',
    text: 'text-cyan-900',
    desc: 'Important school staff and community roles that assist students every day.'
  },
  'sport': {
    label: 'Sports & Hobbies',
    icon: '🏄‍♂️',
    bg: 'bg-amber-50',
    border: 'border-amber-400',
    text: 'text-amber-900',
    desc: 'Action sports, active hobbies, physical fitness, and health preparation terms.'
  },
  'adverb-frequency': {
    label: 'Adverbs of Frequency',
    icon: '⏱️',
    bg: 'bg-purple-50',
    border: 'border-purple-400',
    text: 'text-purple-900',
    desc: 'Words that tell us how often routine actions happen (always, usually, sometimes, hardly ever, never).'
  },
  'school-places': {
    label: 'School Places & Facilities',
    icon: '🏫',
    bg: 'bg-blue-50',
    border: 'border-blue-400',
    text: 'text-blue-900',
    desc: 'Rooms, halls, outdoor facilities, and places around the school campus.'
  },
  'grammar-verb': {
    label: 'Action Verbs & Target Grammar Structures',
    icon: '⚽',
    bg: 'bg-emerald-50',
    border: 'border-emerald-400',
    text: 'text-emerald-900',
    desc: 'Target verb structures (love/enjoy + -ing, hope/want/learn + to...) and connector words.'
  }
};

interface FlashcardModuleProps {
  progress: { unit7VocabReviewed: string[]; unit8VocabReviewed: string[] };
  onMarkReviewed: (id: string, unit: number, mastered: boolean) => void;
  isTeacherMode: boolean;
  genAlphaMode?: boolean;
  forceUnit?: number;
  key?: React.Key;
}

export default function FlashcardModule({
  progress,
  onMarkReviewed,
  isTeacherMode,
  genAlphaMode = false,
  forceUnit
}: FlashcardModuleProps) {
  const [vocabTab, setVocabTab] = useState<'flashcards' | 'full-list'>('flashcards');
  const [selectedUnit, setSelectedUnit] = useState<'all' | number>(forceUnit || 'all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMeanings, setShowMeanings] = useState(true);
  const [revealedWordIds, setRevealedWordIds] = useState<string[]>([]);

  const toggleRevealWord = (cardId: string) => {
    sound.playClick();
    setRevealedWordIds(prev =>
      prev.includes(cardId) ? prev.filter(id => id !== cardId) : [...prev, cardId]
    );
  };

  // Speech helper
  const speakWord = (text: string) => {
    sound.playClick();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.85;
      utter.pitch = 1.0;
      window.speechSynthesis.speak(utter);
    }
  };

  // Filter cards for flashcard view
  const filteredCards = FLASHCARDS.filter(card => {
    const matchesUnit = selectedUnit === 'all' || card.unit === selectedUnit;
    const matchesCategory = selectedCategory === 'all' || card.category === selectedCategory;
    return matchesUnit && matchesCategory;
  });

  const activeCard: Flashcard | undefined = filteredCards[currentIndex];

  const handleNext = () => {
    sound.playClick();
    setIsFlipped(false);
    if (currentIndex < filteredCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // Loop back
    }
  };

  const handlePrev = () => {
    sound.playClick();
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(filteredCards.length - 1); // Loop to end
    }
  };

  const handleFlip = () => {
    sound.playClick();
    setIsFlipped(!isFlipped);
  };

  const toggleMastery = (cardId: string, unit: number) => {
    const isMastered = progress.unit7VocabReviewed.includes(cardId) || progress.unit8VocabReviewed.includes(cardId);
    if (!isMastered) {
      sound.playCorrect();
    } else {
      sound.playClick();
    }
    onMarkReviewed(cardId, unit, !isMastered);
  };

  const categories = [
    { id: 'all', label: 'All Words' },
    { id: 'family', label: 'Family Members 👨‍👩‍👧' },
    { id: 'sport', label: 'Sports & Hobbies 🏄‍♂️' },
    { id: 'community-helper', label: 'School Jobs 🧑‍🏫' },
    { id: 'adverb-frequency', label: 'Adverbs of Frequency ⏱️' },
    { id: 'school-places', label: 'School Places 🏫' },
    { id: 'grammar-verb', label: 'Grammar Verbs ⚽' }
  ];

  const getCategoryThemeClass = (cat: string) => {
    switch (cat) {
      case 'family': return 'bg-rose-100 text-rose-700 border-rose-400';
      case 'community-helper': return 'bg-cyan-100 text-cyan-700 border-cyan-400';
      case 'sport': return 'bg-amber-100 text-amber-700 border-amber-400';
      case 'adverb-frequency': return 'bg-purple-100 text-purple-700 border-purple-400';
      case 'school-places': return 'bg-blue-100 text-blue-700 border-blue-400';
      case 'grammar-verb': return 'bg-emerald-100 text-emerald-700 border-emerald-400';
      default: return 'bg-slate-100 text-slate-700 border-slate-400';
    }
  };

  const isCurrentMastered = activeCard 
    ? (progress.unit7VocabReviewed.includes(activeCard.id) || progress.unit8VocabReviewed.includes(activeCard.id))
    : false;

  // Grouping cards by category for the full vocabulary list view
  const allCategoriesKeys = ['family', 'sport', 'community-helper', 'adverb-frequency', 'school-places', 'grammar-verb'];

  // Search filter for full list
  const searchFilteredCards = FLASHCARDS.filter(card => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      card.word.toLowerCase().includes(q) ||
      card.translation.toLowerCase().includes(q) ||
      card.example.toLowerCase().includes(q) ||
      (ALPHAZ_LINGO[card.word] && ALPHAZ_LINGO[card.word].slang.toLowerCase().includes(q))
    );
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-4">
      
      {/* VOCABULARY TOP TAB SWITCHER */}
      <div className="flex justify-center mb-6">
        <div className="bg-[#fdf2fe] border-4 border-[#560e51] p-1.5 rounded-2xl flex items-center gap-2 shadow-[4px_4px_0px_0px_#560e51]">
          <button
            onClick={() => { setVocabTab('flashcards'); sound.playClick(); }}
            className={`px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wide transition-all cursor-pointer flex items-center gap-2 ${
              vocabTab === 'flashcards'
                ? 'bg-[#9b2c98] text-white border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51]'
                : 'text-[#560e51] hover:bg-white/60 border-2 border-transparent'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>🎴 Flashcard Practice</span>
          </button>

          <button
            onClick={() => { setVocabTab('full-list'); sound.playClick(); }}
            className={`px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wide transition-all cursor-pointer flex items-center gap-2 ${
              vocabTab === 'full-list'
                ? 'bg-[#78c222] text-[#560e51] border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51]'
                : 'text-[#560e51] hover:bg-white/60 border-2 border-transparent'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>📜 Full Vocabulary List</span>
          </button>
        </div>
      </div>

      {/* --- TAB 1: INTERACTIVE FLASHCARDS --- */}
      {vocabTab === 'flashcards' && (
        <>
          {/* Intro section */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-slate-950 flex items-center justify-center gap-2 uppercase tracking-tight">
              <span>🎴</span> Interactive Review Flashcards
            </h2>
            <p className="text-sm font-semibold text-slate-650 mt-1.5">
              Flip cards to study spelling, definitions, target grammar, and contextual sentence examples!
            </p>
          </div>

          {/* Filter panel */}
          <div className="bg-white rounded-[32px] p-6 shadow-[6px_6px_0px_0px_#0f172a] border-4 border-slate-900 mb-8">
            
            {/* Category Scroll Filter */}
            <div className="flex space-x-2 overflow-x-auto py-1.5 no-scrollbar">
              {categories
                .filter(cat => cat.id === 'all' || FLASHCARDS.filter(c => selectedUnit === 'all' || c.unit === selectedUnit).some(c => c.category === cat.id))
                .map((cat) => {
                  const isSel = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      id={`filter-cat-${cat.id}`}
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setCurrentIndex(0);
                        setIsFlipped(false);
                        sound.playClick();
                      }}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-tight whitespace-nowrap cursor-pointer transition-all border-2 ${
                        isSel 
                          ? 'bg-amber-400 border-slate-900 text-slate-950 shadow-[2px_2px_0px_0px_#0f172a]' 
                          : 'bg-white border-slate-900 text-slate-700 hover:bg-slate-50 shadow-[2px_2px_0px_0px_#0f172a]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
            </div>
          </div>

          {/* Main Flashcard View */}
          {filteredCards.length > 0 && activeCard ? (
            <div className="flex flex-col items-center">
              
              {/* Deck Counter */}
              <div className="w-full max-w-2xl flex justify-between items-center px-1 mb-3 text-xs text-slate-500 font-mono font-black">
                <span>DECK: {selectedCategory === 'all' ? 'Vocabulary Complete' : categories.find(c => c.id === selectedCategory)?.label}</span>
                <span className="bg-slate-200 border-2 border-slate-900 text-slate-900 px-2.5 py-1 rounded-lg">CARD {currentIndex + 1} OF {filteredCards.length}</span>
              </div>

              {/* Flashcard Component */}
              <div 
                id={`flashcard-${activeCard.id}`}
                onClick={handleFlip}
                className="w-full max-w-3xl h-[420px] md:h-[480px] relative cursor-pointer group mb-4"
                style={{ perspective: '1200px' }}
              >
                <div 
                  className={`w-full h-full relative transition-all duration-500 rounded-[40px] border-4 border-slate-900 transform-gpu shadow-[8px_8px_0px_0px_#0f172a] ${isFlipped ? 'rotate-y-180' : ''}`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  
                  {/* CARD FRONT */}
                  <div 
                    className="absolute inset-0 w-full h-full p-8 rounded-[36px] flex flex-col justify-between bg-white text-slate-950 backface-hidden"
                  >
                    <div className="flex justify-between items-center">
                      <span className={`px-5 py-2 rounded-full text-xs font-black border-2 uppercase tracking-wider ${getCategoryThemeClass(activeCard.category)}`}>
                        {activeCard.category.replace('-', ' ')}
                      </span>
                      <button
                        onClick={(e) => { e.stopPropagation(); speakWord(activeCard.word); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-[#fdf2fe] border-2 border-[#560e51] hover:bg-fuchsia-200 text-[#560e51] rounded-xl text-xs font-black"
                        title="Pronounce word"
                      >
                        <Volume2 className="h-4 w-4" /> Listen
                      </button>
                    </div>

                    <div className="flex-1 flex flex-col justify-center items-center text-center py-4">
                      <h3 className={`font-black tracking-tight text-slate-950 uppercase font-sans select-none leading-tight ${
                        activeCard.word.length > 18
                          ? 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl'
                          : activeCard.word.length > 12
                          ? 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl'
                          : 'text-4xl sm:text-5xl md:text-7xl lg:text-8xl'
                      }`}>
                        {activeCard.word}
                      </h3>
                      {genAlphaMode && ALPHAZ_LINGO[activeCard.word] && (
                        <span className="mt-4 px-4 py-1.5 bg-purple-100 text-purple-700 animate-pulse border-2 border-purple-350 text-xs sm:text-sm rounded-full font-black uppercase font-mono shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                          ⚡ Aura definition available inside!
                        </span>
                      )}
                      {activeCard.category === 'grammar-verb' && !genAlphaMode && (
                        <div className="mt-4 px-4 py-2 text-xs sm:text-sm font-mono font-black bg-indigo-50 text-indigo-700 rounded-xl border-2 border-indigo-200 animate-pulse-slow">
                          HINT: Verb patterns! (e.g. want to try / like doing)
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center text-sm text-slate-500 font-bold border-t-2 border-slate-100 pt-4">
                      <span className="flex items-center gap-1.5"><Eye className="h-5 w-5 text-indigo-500" /> Click to view Bahasa translation</span>
                      <span className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 text-slate-950 px-4 py-2 rounded-2xl transition-all font-mono font-black select-none"><RefreshCw className="h-4 w-4" /> FLIP</span>
                    </div>
                  </div>

                  {/* CARD BACK */}
                  <div 
                    className={`absolute inset-0 w-full h-full p-8 rounded-[36px] flex flex-col justify-between text-white rotate-y-180 backface-hidden ${genAlphaMode ? 'bg-[#9333ea]' : 'bg-[#4f46e5]'}`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black bg-white/25 border-2 border-white/40 text-[#facc15] px-5 py-2 rounded-full uppercase tracking-widest">
                        {genAlphaMode ? '🧠 AURA DECODED' : '🇮🇩 BAHAZA INDONESIA'}
                      </span>
                      <button
                        onClick={(e) => { e.stopPropagation(); speakWord(activeCard.example); }}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 hover:bg-white/30 border border-white/40 rounded-xl text-xs font-black text-white"
                        title="Listen to example sentence"
                      >
                        <Volume2 className="h-4 w-4" /> Read Sentence
                      </button>
                    </div>

                    <div className="flex-1 flex flex-col justify-center items-center text-center py-2">
                      {genAlphaMode && ALPHAZ_LINGO[activeCard.word] ? (
                        <>
                          <p className="text-xs font-black uppercase tracking-wider text-purple-200">
                            Aura Definition & Pairing:
                          </p>
                          <h4 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#facc15] tracking-tight mt-1 mb-2 uppercase select-none">
                            {ALPHAZ_LINGO[activeCard.word].slang}
                          </h4>
                          <p className="text-xs font-black uppercase tracking-wider text-purple-200 mt-1">
                            Indonesian Translation (Arti Kata):
                          </p>
                          <span className="inline-block mt-0.5 mb-2 px-4 py-1.5 bg-white/20 hover:bg-white/30 border-2 border-white/30 rounded-2xl text-white font-black text-sm md:text-base transition">
                            🇮🇩 {activeCard.translation}
                          </span>
                        </>
                      ) : (
                        <>
                          <p className="text-xs font-black uppercase tracking-wider text-blue-200">
                            Indonesian Translation (Arti Kata):
                          </p>
                          <h4 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-[#facc15] tracking-tight mt-1 mb-4 uppercase select-none">
                            {activeCard.translation}
                          </h4>
                        </>
                      )}
                      
                      <div className="w-full max-w-xl bg-black/30 p-4 rounded-2xl border-2 border-indigo-400 text-sm md:text-base">
                        <p className="text-indigo-200 text-xs font-black uppercase tracking-wider text-left font-mono">
                          {genAlphaMode ? 'Aura explanation:' : 'Example in sentence:'}
                        </p>
                        <p className="text-white text-center font-bold italic mt-1.5 leading-relaxed text-sm sm:text-base md:text-lg">
                          {genAlphaMode && ALPHAZ_LINGO[activeCard.word]
                            ? `"${ALPHAZ_LINGO[activeCard.word].desc}"`
                            : `"${activeCard.example}"`}
                        </p>
                        {genAlphaMode && ALPHAZ_LINGO[activeCard.word] && (
                          <div className="mt-3 border-t border-white/10 pt-2.5 text-left">
                            <span className="text-[#facc15] text-[10px] sm:text-xs font-black uppercase tracking-wider font-mono">Example:</span>
                            <p className="text-white text-xs sm:text-sm font-semibold mt-0.5 italic">"{ALPHAZ_LINGO[activeCard.word].eg}"</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-xs sm:text-sm text-indigo-200 font-bold border-t border-indigo-500 pt-3 select-none">
                      <span>Click anywhere to hide translation</span>
                      <span className={`flex items-center gap-1.5 text-white px-3 py-1.5 rounded-xl font-mono font-bold ${genAlphaMode ? 'bg-purple-700' : 'bg-[#4338ca]'}`}><RefreshCw className="h-4 w-4 animate-spin-slow" /> FLIP BACK</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Card Control Panel */}
              <div className="flex items-center justify-between w-full max-w-md mt-6 gap-4">
                <button
                  id="btn-prev-card"
                  onClick={handlePrev}
                  className="w-14 h-14 bg-white border-4 border-slate-900 text-slate-900 rounded-full flex items-center justify-center hover:bg-slate-50 shadow-[4px_4px_0px_0px_#0f172a] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0f172a] transition-all cursor-pointer shrink-0"
                  title="Previous Word"
                >
                  <ChevronLeft className="h-6 w-6 stroke-[3px]" />
                </button>

                {/* Tap to flip button */}
                <button
                  id="btn-flip-card"
                  onClick={handleFlip}
                  className="flex-1 bg-orange-400 text-slate-950 font-black text-sm uppercase tracking-tight py-4 px-4 rounded-2xl hover:bg-orange-350 transition-all border-4 border-slate-900 shadow-[4px_4px_0px_0px_#0f172a] active:translate-y-[2px] active:hover:translate-y-[2px] cursor-pointer flex items-center justify-center gap-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Reveal / Flip Card</span>
                </button>

                <button
                  id="btn-next-card"
                  onClick={handleNext}
                  className="w-14 h-14 bg-white border-4 border-slate-900 text-slate-900 rounded-full flex items-center justify-center hover:bg-slate-50 shadow-[4px_4px_0px_0px_#0f172a] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#0f172a] transition-all cursor-pointer shrink-0"
                  title="Next Word"
                >
                  <ChevronRight className="h-6 w-6 stroke-[3px]" />
                </button>
              </div>

              {/* Self-Study Mastery Tracker Button */}
              {!isTeacherMode && (
                <div className="mt-8 bg-[#fefaf0] border-4 border-slate-900 rounded-3xl p-5 w-full max-w-md text-center shadow-[4px_4px_0px_0px_#0f172a] flex flex-col items-center">
                  <span className="text-xs font-black uppercase tracking-wider text-indigo-650 font-mono mb-1">Self-Mastery Check</span>
                  <p className="text-xs font-bold text-slate-600 mb-4">Do you know this spelling & meaning by heart?</p>
                  
                  <button
                    id={`btn-toggle-mastered-${activeCard.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMastery(activeCard.id, activeCard.unit);
                    }}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-black uppercase tracking-tight flex items-center justify-center gap-2 border-2 transition-all cursor-pointer ${
                      isCurrentMastered
                        ? 'bg-emerald-400 border-slate-900 text-slate-950 shadow-[2px_2px_0px_0px_#0f172a]'
                        : 'bg-white border-slate-900 text-slate-700 hover:bg-slate-50 shadow-[2px_2px_0px_0px_#0f1000]'
                    }`}
                  >
                    {isCurrentMastered ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-slate-950 block" />
                        <span>Mastered! (Saved to Stamp Book)</span>
                      </>
                    ) : (
                      <>
                        <Circle className="h-5 w-5 text-slate-400 block" />
                        <span>Still Practicing (Mark Mastered)</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Teacher presentation advice prompt */}
              {isTeacherMode && (
                <div className="mt-8 bg-amber-100 border-4 border-slate-900 rounded-[30px] p-5 w-full max-w-2xl text-slate-900 text-xs shadow-[4px_4px_0px_0px_#0f172a]">
                  <span className="font-extrabold text-amber-800 uppercase tracking-widest text-[10px] block mb-1.5 font-mono">👨‍🏫 Teacher Review Activity Idea</span>
                  Show the card spelling. Ask kids to define or translate the word as a team to score team points on the Board! Then click anywhere to verify.
                </div>
              )}

            </div>
          ) : (
            <div className="text-center bg-white border-4 border-slate-900 rounded-[32px] p-12 max-w-2xl mx-auto shadow-[6px_6px_0px_0px_#0f172a]">
              <BookOpen className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-900 font-extrabold uppercase">No words match the selected filters</p>
              <button
                onClick={() => { setSelectedCategory('all'); setSelectedUnit('all'); sound.playClick(); }}
                className="mt-4 px-4 py-2 bg-amber-400 border-2 border-slate-900 font-black rounded-xl text-xs uppercase hover:bg-amber-350 cursor-pointer text-slate-950"
              >
                Reset Filters
              </button>
            </div>
          )}
        </>
      )}

      {/* --- TAB 2: FULL VOCABULARY LIST BY CATEGORY --- */}
      {vocabTab === 'full-list' && (
        <div className="space-y-8">
          
          {/* List Header & Search Bar */}
          <div className="bg-white border-4 border-[#560e51] p-6 rounded-[28px] shadow-[6px_6px_0px_0px_#560e51] space-y-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b-2 border-fuchsia-200 pb-4">
              <div>
                <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Unit 1 Complete Lexicon</span>
                <h2 className="text-2xl font-black uppercase text-[#560e51] flex items-center gap-2">
                  <span>📜 Full Vocabulary Directory</span>
                </h2>
                <p className="text-xs font-bold text-slate-600 mt-1">
                  Categorized word list with optional meanings/translations, target grammar patterns, audio pronunciation, and interactive mastery checks.
                </p>
              </div>

              {/* Controls: Mode Toggle & Search Bar */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => { setShowMeanings(!showMeanings); sound.playClick(); }}
                  className={`px-4 py-2.5 rounded-xl border-2 border-[#560e51] font-black text-xs uppercase tracking-tight flex items-center gap-2 transition-all cursor-pointer ${
                    showMeanings
                      ? 'bg-[#fdf2fe] text-[#560e51] hover:bg-fuchsia-200'
                      : 'bg-amber-400 text-[#560e51] hover:bg-amber-500 shadow-[2px_2px_0px_0px_#560e51]'
                  }`}
                  title={showMeanings ? "Click to hide meanings and test yourself" : "Click to show all meanings"}
                >
                  {showMeanings ? <Eye className="h-4 w-4 text-[#9b2c98]" /> : <EyeOff className="h-4 w-4 text-[#560e51]" />}
                  <span>{showMeanings ? 'Meanings: Visible' : 'Meanings: Hidden (Word Only)'}</span>
                </button>

                {/* Search Bar */}
                <div className="relative min-w-[220px] md:min-w-[260px]">
                  <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    placeholder="Search word..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#fefaf0] border-2 border-[#560e51] rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#9b2c98]"
                  />
                </div>
              </div>
            </div>

            {/* Quick Category Jump Buttons */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar text-xs">
              <span className="font-mono font-black uppercase text-slate-500 shrink-0 text-[11px]">Jump to:</span>
              {allCategoriesKeys.map(catKey => {
                const info = CATEGORY_MAP[catKey];
                const count = FLASHCARDS.filter(c => c.category === catKey).length;
                return (
                  <a
                    key={catKey}
                    href={`#cat-section-${catKey}`}
                    onClick={() => sound.playClick()}
                    className={`px-3 py-1.5 rounded-xl border-2 border-[#560e51] font-black uppercase text-[11px] whitespace-nowrap transition-all hover:bg-fuchsia-100 ${info.bg} ${info.text}`}
                  >
                    {info.icon} {info.label} ({count})
                  </a>
                );
              })}
            </div>
          </div>

          {/* CATEGORIZED SECTIONS */}
          {allCategoriesKeys.map(catKey => {
            const catInfo = CATEGORY_MAP[catKey];
            const cardsInCategory = searchFilteredCards.filter(c => c.category === catKey);

            if (cardsInCategory.length === 0 && searchQuery) {
              return null; // hide empty categories during search
            }

            const totalInCat = FLASHCARDS.filter(c => c.category === catKey).length;
            const masteredInCat = FLASHCARDS.filter(c => c.category === catKey && (progress.unit7VocabReviewed.includes(c.id) || progress.unit8VocabReviewed.includes(c.id))).length;

            return (
              <div
                key={catKey}
                id={`cat-section-${catKey}`}
                className="bg-white border-4 border-[#560e51] rounded-[28px] p-6 shadow-[6px_6px_0px_0px_#560e51] space-y-4"
              >
                
                {/* Category Banner */}
                <div className={`p-4 rounded-2xl border-2 border-[#560e51] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${catInfo.bg}`}>
                  <div className="flex items-start gap-3">
                    <span className="text-3xl p-2 bg-white rounded-xl border border-[#560e51] shadow-[2px_2px_0px_0px_#560e51]">{catInfo.icon}</span>
                    <div>
                      <h3 className="text-lg font-black uppercase text-[#560e51] flex items-center gap-2">
                        {catInfo.label}
                      </h3>
                      <p className="text-xs font-bold text-slate-700 mt-0.5 max-w-xl">{catInfo.desc}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 bg-white border border-[#560e51] px-3 py-1.5 rounded-xl text-xs font-mono font-black text-[#560e51] shrink-0 self-start sm:self-auto">
                    <span>Mastered: {masteredInCat} / {totalInCat}</span>
                    <span className="text-[#78c222]">({Math.round((masteredInCat / (totalInCat || 1)) * 100)}%)</span>
                  </div>
                </div>

                {/* Cards Grid for Category */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cardsInCategory.map(card => {
                    const isMastered = progress.unit7VocabReviewed.includes(card.id) || progress.unit8VocabReviewed.includes(card.id);
                    const lingo = ALPHAZ_LINGO[card.word];
                    const isRevealed = revealedWordIds.includes(card.id);
                    const isMeaningVisible = showMeanings || isRevealed;

                    return (
                      <div
                        key={card.id}
                        className={`border-2 border-[#560e51] rounded-2xl p-4 transition-all relative flex flex-col justify-between ${
                          isMastered ? 'bg-[#f4fbf0] border-emerald-700' : 'bg-[#fefaf0] hover:bg-white'
                        }`}
                      >
                        <div>
                          {/* Top Card Bar */}
                          <div className="flex items-start justify-between gap-2 border-b border-fuchsia-200 pb-2 mb-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-lg font-black text-[#560e51] tracking-tight">{card.word}</h4>
                                <button
                                  onClick={() => speakWord(card.word)}
                                  className="p-1 text-[#9b2c98] hover:bg-fuchsia-100 rounded-lg cursor-pointer transition-all"
                                  title="Pronounce Word"
                                >
                                  <Volume2 className="h-4 w-4" />
                                </button>
                              </div>
                              {isMeaningVisible && (
                                <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded border border-amber-300 inline-block mt-1">
                                  🇮🇩 {card.translation}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              {!showMeanings && (
                                <button
                                  onClick={() => toggleRevealWord(card.id)}
                                  className="p-1.5 rounded-xl border border-[#560e51] bg-[#fdf2fe] hover:bg-fuchsia-200 text-[#560e51] text-xs font-black flex items-center gap-1 cursor-pointer"
                                  title={isRevealed ? "Hide Meaning" : "Reveal Meaning"}
                                >
                                  {isRevealed ? <EyeOff className="h-3.5 w-3.5 text-[#9b2c98]" /> : <Eye className="h-3.5 w-3.5 text-[#9b2c98]" />}
                                  <span className="text-[10px] uppercase">{isRevealed ? 'Hide' : 'Reveal'}</span>
                                </button>
                              )}

                              <button
                                onClick={() => toggleMastery(card.id, card.unit)}
                                className={`p-1.5 rounded-xl border border-[#560e51] text-xs font-mono font-black flex items-center gap-1 cursor-pointer transition-all ${
                                  isMastered 
                                    ? 'bg-[#78c222] text-[#560e51] shadow-[1px_1px_0px_0px_#560e51]' 
                                    : 'bg-white text-slate-500 hover:text-slate-900'
                                }`}
                                title={isMastered ? 'Marked as Mastered' : 'Mark as Mastered'}
                              >
                                <CheckCircle2 className={`h-4 w-4 ${isMastered ? 'text-[#560e51]' : 'text-slate-300'}`} />
                                <span className="text-[10px] uppercase">{isMastered ? 'Mastered' : 'Check'}</span>
                              </button>
                            </div>
                          </div>

                          {/* Meaning & Example Sentence / Hidden Placeholder */}
                          {isMeaningVisible ? (
                            <div className="text-xs text-slate-700 font-medium space-y-1 mt-2">
                              <div className="flex items-start justify-between gap-1">
                                <p className="italic leading-relaxed font-semibold">
                                  <span className="font-mono font-black uppercase text-[10px] text-[#9b2c98] not-italic block">Example:</span>
                                  "{card.example}"
                                </p>
                                <button
                                  onClick={() => speakWord(card.example)}
                                  className="p-1 text-slate-500 hover:text-[#560e51] rounded cursor-pointer shrink-0"
                                  title="Listen to example sentence"
                                >
                                  <Volume2 className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              {genAlphaMode && lingo && (
                                <div className="bg-purple-100 border border-purple-300 p-2 rounded-xl mt-2 space-y-0.5">
                                  <div className="flex items-center justify-between text-[10px] font-mono font-black text-purple-900 uppercase">
                                    <span>⚡ Aura Definition: {lingo.slang}</span>
                                  </div>
                                  <p className="text-[11px] text-purple-950 font-medium italic">"{lingo.desc}"</p>
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="mt-2 py-2 px-3 bg-white/60 border border-dashed border-[#560e51]/30 rounded-xl flex items-center justify-between text-xs text-slate-500">
                              <span className="font-mono font-extrabold text-[11px] italic">
                                🙈 Meaning & example hidden
                              </span>
                              <button
                                onClick={() => toggleRevealWord(card.id)}
                                className="text-[10px] font-black uppercase text-[#9b2c98] underline hover:text-[#560e51] cursor-pointer"
                              >
                                Tap to test memory
                              </button>
                            </div>
                          )}
                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>
            );
          })}

          {/* No search results fallback */}
          {searchFilteredCards.length === 0 && (
            <div className="text-center bg-white border-4 border-[#560e51] rounded-[28px] p-12 max-w-2xl mx-auto shadow-[6px_6px_0px_0px_#560e51]">
              <BookOpen className="h-12 w-12 text-[#9b2c98] mx-auto mb-4" />
              <p className="text-[#560e51] font-extrabold uppercase">No words matching "{searchQuery}"</p>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-4 px-4 py-2 bg-[#78c222] border-2 border-[#560e51] font-black rounded-xl text-xs uppercase cursor-pointer text-[#560e51]"
              >
                Clear Search
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
}

