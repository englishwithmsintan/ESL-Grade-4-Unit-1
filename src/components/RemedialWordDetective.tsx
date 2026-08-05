import React, { useState } from 'react';
import { 
  Search, 
  Volume2, 
  CheckCircle, 
  RefreshCw, 
  Award, 
  Sparkles, 
  HelpCircle,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { sound } from './SoundManager';

interface RemedialWordDetectiveProps {
  isTeacherMode: boolean;
  genAlphaMode: boolean;
}

// Case 1 Data: Keyword Hunt
const CASE1_CLUES = [
  {
    sentence: "My grandma loves gardening every morning.",
    keywords: ["grandma", "gardening"],
    hint: "Listen for WHO the sentence is about and WHAT activity they do."
  },
  {
    sentence: "The librarian helped both my cousin and me find a book.",
    keywords: ["librarian", "book"],
    hint: "Catch the helper's job title and what object was found."
  },
  {
    sentence: "Our headteacher usually plays football and enjoys art.",
    keywords: ["headteacher", "football"],
    hint: "Identify the school leader and their main sport interest."
  },
  {
    sentence: "The caretaker enjoys fixing things around the school.",
    keywords: ["caretaker", "fixing"],
    hint: "Focus on who works at the school building and what action they perform."
  },
  {
    sentence: "My cousin hopes to visit grandma this weekend.",
    keywords: ["cousin", "weekend"],
    hint: "Listen for the family member and the time when it happens."
  }
];

// Case 2 Data: Matching Community Helpers
const CASE2_PAIRS = [
  { a: "grandma", b: "a parent's mother" },
  { a: "cousin", b: "child of your aunt or uncle" },
  { a: "caretaker", b: "looks after the school building" },
  { a: "librarian", b: "looks after books in the library" },
  { a: "headteacher", b: "leads the whole school" }
];

// Case 3 Data: Sentence Builder
const CASE3_ITEMS = [
  {
    before: "My grandma loves ",
    after: " every morning.",
    correct: "gardening",
    options: ["gardening", "gardener", "garden's"],
    explanation: "Verbs like 'love' and 'enjoy' are followed by -ing (gardening)."
  },
  {
    before: "We ",
    after: " enjoy visiting the school library.",
    correct: "both",
    options: ["both", "too", "but"],
    explanation: "Use 'both' before the verb to talk about two people."
  },
  {
    before: "He hopes ",
    after: " see his cousin this weekend.",
    correct: "to",
    options: ["to", "for", "on"],
    explanation: "'hope', 'want', and 'learn' are followed by 'to' + verb."
  },
  {
    before: "Our caretaker ",
    after: " fixes broken chairs in the school library.",
    correct: "usually",
    options: ["usually", "both", "too"],
    explanation: "Use adverbs of frequency (never, hardly ever, sometimes, often, usually, always) before main verbs."
  },
  {
    before: "I like playing football, ",
    after: ".",
    correct: "too",
    options: ["too", "both", "either"],
    explanation: "Use 'too' at the end of a positive sentence to mean 'also'."
  }
];

const RANKS = [
  { min: 0, label: 'Rookie Detective' },
  { min: 3, label: 'Junior Detective 🕵️‍♂️' },
  { min: 6, label: 'Detail Detective 🔍' },
  { min: 10, label: 'Master Word Wizard 🧙‍♂️' }
];

export default function RemedialWordDetective({
  isTeacherMode,
  genAlphaMode
}: RemedialWordDetectiveProps) {
  const [activeCaseTab, setActiveCaseTab] = useState<'case1' | 'case2' | 'case3'>('case1');
  const [score, setScore] = useState<number>(0);

  // --- Case 1 State ---
  const [c1Index, setC1Index] = useState<number>(0);
  const [c1Selected, setC1Selected] = useState<string[]>([]);
  const [c1Checked, setC1Checked] = useState<boolean>(false);
  const [c1Feedback, setC1Feedback] = useState<{ msg: string; isCorrect: boolean } | null>(null);

  // --- Case 2 State ---
  const [c2Deck, setC2Deck] = useState<Array<{ id: string; text: string; pairId: number }>>(() => buildCase2Deck());
  const [c2Flipped, setC2Flipped] = useState<number[]>([]);
  const [c2Matched, setC2Matched] = useState<number[]>([]);
  const [c2Feedback, setC2Feedback] = useState<string | null>(null);

  // --- Case 3 State ---
  const [c3Index, setC3Index] = useState<number>(0);
  const [c3SelectedOption, setC3SelectedOption] = useState<string | null>(null);
  const [c3Submitted, setC3Submitted] = useState<boolean>(false);
  const [c3Feedback, setC3Feedback] = useState<{ msg: string; isCorrect: boolean } | null>(null);

  function buildCase2Deck() {
    const deck: Array<{ id: string; text: string; pairId: number }> = [];
    CASE2_PAIRS.forEach((pair, idx) => {
      deck.push({ id: `a-${idx}`, text: pair.a, pairId: idx });
      deck.push({ id: `b-${idx}`, text: pair.b, pairId: idx });
    });
    // Shuffle
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }

  // Calculate Detective Rank
  const currentRank = [...RANKS].reverse().find(r => score >= r.min) || RANKS[0];

  // TTS Helper
  const speakSentence = (text: string) => {
    sound.playClick();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.88;
      utter.pitch = 1.0;
      window.speechSynthesis.speak(utter);
    }
  };

  // --- Case 1 Handlers ---
  const currentClue = CASE1_CLUES[c1Index % CASE1_CLUES.length];
  const clueWords = currentClue.sentence.replace(/[.,]/g, '').split(' ');

  const handleC1WordClick = (word: string) => {
    if (c1Checked) return;
    sound.playClick();
    const cleanWord = word.toLowerCase();
    if (c1Selected.includes(cleanWord)) {
      setC1Selected(c1Selected.filter(w => w !== cleanWord));
    } else {
      if (c1Selected.length >= 2) return;
      setC1Selected([...c1Selected, cleanWord]);
    }
  };

  const handleC1Check = () => {
    setC1Checked(true);
    const targetKeywords = currentClue.keywords.map(k => k.toLowerCase());
    const isExactMatch = c1Selected.length === 2 && c1Selected.every(w => targetKeywords.includes(w));

    if (isExactMatch) {
      sound.playCorrect();
      setScore(s => s + 1);
      setC1Feedback({
        msg: genAlphaMode ? "🔥 Big W Detective! You caught all main keywords!" : "🎉 Case Solved! Great ears, detective!",
        isCorrect: true
      });
    } else {
      sound.playWrong();
      setC1Feedback({
        msg: "🔍 Close! Look at the highlighted keywords in green.",
        isCorrect: false
      });
    }
  };

  const handleC1Next = () => {
    sound.playClick();
    setC1Index(prev => prev + 1);
    setC1Selected([]);
    setC1Checked(false);
    setC1Feedback(null);
  };

  // --- Case 2 Handlers ---
  const handleC2CardClick = (index: number) => {
    if (c2Flipped.includes(index) || c2Matched.includes(index) || c2Flipped.length >= 2) return;
    
    sound.playClick();
    const newFlipped = [...c2Flipped, index];
    setC2Flipped(newFlipped);

    if (newFlipped.length === 2) {
      const cardA = c2Deck[newFlipped[0]];
      const cardB = c2Deck[newFlipped[1]];

      if (cardA.pairId === cardB.pairId) {
        sound.playCorrect();
        setTimeout(() => {
          const newMatched = [...c2Matched, newFlipped[0], newFlipped[1]];
          setC2Matched(newMatched);
          setC2Flipped([]);
          setScore(s => s + 1);

          if (newMatched.length === c2Deck.length) {
            sound.playFanfare();
            setC2Feedback("🎉 Outstanding! You matched all Community Helpers!");
          }
        }, 500);
      } else {
        sound.playWrong();
        setTimeout(() => {
          setC2Flipped([]);
        }, 900);
      }
    }
  };

  const handleC2Reset = () => {
    sound.playClick();
    setC2Deck(buildCase2Deck());
    setC2Flipped([]);
    setC2Matched([]);
    setC2Feedback(null);
  };

  // --- Case 3 Handlers ---
  const currentC3 = CASE3_ITEMS[c3Index % CASE3_ITEMS.length];

  const handleC3SelectOption = (option: string) => {
    if (c3Submitted) return;
    sound.playClick();
    setC3SelectedOption(option);
    setC3Submitted(true);

    if (option === currentC3.correct) {
      sound.playCorrect();
      setScore(s => s + 1);
      setC3Feedback({
        msg: "✅ Correct grammar structure! Case verified.",
        isCorrect: true
      });
    } else {
      sound.playWrong();
      setC3Feedback({
        msg: `❌ Not quite! The correct answer is "${currentC3.correct}".`,
        isCorrect: false
      });
    }
  };

  const handleC3Next = () => {
    sound.playClick();
    setC3Index(prev => prev + 1);
    setC3SelectedOption(null);
    setC3Submitted(false);
    setC3Feedback(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner Header */}
      <div className="bg-[#560e51] text-white rounded-[28px] p-6 md:p-8 border-4 border-[#3d0839] shadow-[8px_8px_0px_0px_#560e51] relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#78c222] font-mono bg-[#3d0839]/80 px-3 py-1.5 rounded-lg border border-[#78c222]/40">
                REMEDIAL HUB · LESSON MODULE
              </span>
              <span className="bg-[#78c222] text-[#560e51] text-xs font-black px-2.5 py-1 rounded-md border border-[#560e51] uppercase font-mono">
                Remedial 1
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-white mt-3 font-sans tracking-tight">
              Word Detective: Case Files 🔎
            </h2>
            <p className="text-sm md:text-base text-fuchsia-100 mt-2 font-medium max-w-2xl leading-relaxed">
              Targeted remedial practice for Listening for Detail, Community Vocabulary, and Sentence Building.
            </p>
          </div>

          {/* Detective Scoreboard Widget */}
          <div className="bg-[#fefaf0] border-4 border-[#560e51] p-4 rounded-2xl w-full md:w-64 text-[#560e51] shadow-[4px_4px_0px_0px_#560e51]">
            <div className="flex items-center justify-between border-b-2 border-fuchsia-200 pb-2">
              <span className="text-xs font-black uppercase tracking-widest font-mono text-[#9b2c98]">Detective Badge</span>
              <Award className="h-5 w-5 text-[#78c222]" />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-600 font-bold uppercase font-mono">Clues Solved</span>
                <p className="text-3xl font-black text-[#560e51]">{score}</p>
              </div>
              <div className="text-right">
                <span className="text-xs text-[#9b2c98] font-bold uppercase font-mono">Current Rank</span>
                <p className="text-sm font-black text-[#560e51]">{currentRank.label}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Case Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => {
            setActiveCaseTab('case1');
            sound.playClick();
          }}
          className={`flex items-center space-x-2 px-5 py-3 rounded-2xl text-sm font-black uppercase tracking-tight border-3 transition-all cursor-pointer ${
            activeCaseTab === 'case1'
              ? 'bg-[#9b2c98] text-white border-[#560e51] shadow-[4px_4px_0px_0px_#78c222]'
              : 'bg-white text-[#560e51] border-[#560e51] hover:bg-fuchsia-50 shadow-[2px_2px_0px_0px_#560e51]'
          }`}
        >
          <Search className="h-5 w-5" />
          <span>Case 1: Keyword Hunt</span>
        </button>

        <button
          onClick={() => {
            setActiveCaseTab('case2');
            sound.playClick();
          }}
          className={`flex items-center space-x-2 px-5 py-3 rounded-2xl text-sm font-black uppercase tracking-tight border-3 transition-all cursor-pointer ${
            activeCaseTab === 'case2'
              ? 'bg-[#9b2c98] text-white border-[#560e51] shadow-[4px_4px_0px_0px_#78c222]'
              : 'bg-white text-[#560e51] border-[#560e51] hover:bg-fuchsia-50 shadow-[2px_2px_0px_0px_#560e51]'
          }`}
        >
          <Sparkles className="h-5 w-5" />
          <span>Case 2: Match the Helper</span>
        </button>

        <button
          onClick={() => {
            setActiveCaseTab('case3');
            sound.playClick();
          }}
          className={`flex items-center space-x-2 px-5 py-3 rounded-2xl text-sm font-black uppercase tracking-tight border-3 transition-all cursor-pointer ${
            activeCaseTab === 'case3'
              ? 'bg-[#9b2c98] text-white border-[#560e51] shadow-[4px_4px_0px_0px_#78c222]'
              : 'bg-white text-[#560e51] border-[#560e51] hover:bg-fuchsia-50 shadow-[2px_2px_0px_0px_#560e51]'
          }`}
        >
          <CheckCircle className="h-5 w-5" />
          <span>Case 3: Sentence Builder</span>
        </button>
      </div>

      {/* --- CASE 1 CONTENT: KEYWORD HUNT --- */}
      {activeCaseTab === 'case1' && (
        <div className="bg-white border-4 border-[#560e51] rounded-[28px] p-6 md:p-8 shadow-[6px_6px_0px_0px_#560e51] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-fuchsia-200 pb-4">
            <div>
              <span className="text-xs uppercase font-mono font-black text-[#9b2c98] tracking-widest">
                Listening for Detail · Clue {c1Index + 1} of {CASE1_CLUES.length}
              </span>
              <h3 className="text-2xl font-black uppercase text-[#560e51] mt-1">
                Case 1: Catch the Keywords 🔎
              </h3>
            </div>
            <button
              onClick={() => speakSentence(currentClue.sentence)}
              className="flex items-center space-x-2 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] px-4 py-2.5 rounded-xl border-2 border-[#560e51] font-black uppercase text-xs tracking-wider shadow-[2px_2px_0px_0px_#560e51] cursor-pointer"
            >
              <Volume2 className="h-5 w-5" />
              <span>Listen Aloud 🔊</span>
            </button>
          </div>

          <div className="bg-[#fefaf0] border-3 border-dashed border-[#560e51] rounded-2xl p-6 text-center">
            <p className="text-xs font-mono font-extrabold uppercase text-[#9b2c98] mb-3">
              💡 Instructions: Click the TWO words that carry the key details of the sentence!
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 my-4">
              {clueWords.map((word, idx) => {
                const clean = word.toLowerCase();
                const isSelected = c1Selected.includes(clean);
                const isTarget = currentClue.keywords.map(k => k.toLowerCase()).includes(clean);

                let btnStyle = "bg-white border-2 border-[#560e51] text-[#560e51] hover:bg-fuchsia-50 shadow-[2px_2px_0px_0px_#560e51]";
                if (c1Checked) {
                  if (isSelected && isTarget) {
                    btnStyle = "bg-[#78c222] text-[#560e51] border-2 border-[#560e51] font-black shadow-[2px_2px_0px_0px_#560e51]";
                  } else if (isSelected && !isTarget) {
                    btnStyle = "bg-red-400 text-white border-2 border-[#560e51] font-black shadow-[2px_2px_0px_0px_#560e51]";
                  } else if (!isSelected && isTarget) {
                    btnStyle = "bg-[#78c222]/50 text-[#560e51] border-2 border-[#560e51] font-black";
                  }
                } else if (isSelected) {
                  btnStyle = "bg-[#9b2c98] text-white border-2 border-[#560e51] font-black shadow-[3px_3px_0px_0px_#78c222]";
                }

                return (
                  <button
                    key={idx}
                    disabled={c1Checked}
                    onClick={() => handleC1WordClick(word)}
                    className={`px-4 py-2.5 rounded-xl font-bold text-base md:text-lg transition-all cursor-pointer ${btnStyle}`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>

            {/* Hint Box */}
            <div className="mt-4 pt-3 border-t-2 border-fuchsia-200 text-xs font-bold text-slate-700 flex items-center justify-center gap-2">
              <HelpCircle className="h-4 w-4 text-[#9b2c98]" />
              <span>Detective Clue: {currentClue.hint}</span>
            </div>
          </div>

          {c1Feedback && (
            <div className={`p-4 rounded-2xl border-3 font-black text-sm flex items-center justify-between ${
              c1Feedback.isCorrect ? 'bg-[#f1fbe5] border-[#43780a] text-[#43780a]' : 'bg-red-50 border-red-500 text-red-700'
            }`}>
              <span>{c1Feedback.msg}</span>
              <span className="text-xs font-mono font-extrabold uppercase">Target: [{currentClue.keywords.join(', ')}]</span>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <button
              disabled={c1Selected.length !== 2 || c1Checked}
              onClick={handleC1Check}
              className="bg-[#78c222] hover:bg-[#68ab1c] disabled:opacity-40 disabled:cursor-not-allowed text-[#560e51] px-6 py-3 rounded-2xl border-3 border-[#560e51] font-black uppercase text-sm tracking-wide shadow-[3px_3px_0px_0px_#560e51] cursor-pointer"
            >
              Verify Clue Words 🔍
            </button>

            <button
              onClick={handleC1Next}
              className="bg-[#9b2c98] hover:bg-[#832280] text-white px-6 py-3 rounded-2xl border-3 border-[#560e51] font-black uppercase text-sm tracking-wide shadow-[3px_3px_0px_0px_#560e51] flex items-center space-x-2 cursor-pointer"
            >
              <span>Next Clue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* --- CASE 2 CONTENT: MATCH THE HELPER --- */}
      {activeCaseTab === 'case2' && (
        <div className="bg-white border-4 border-[#560e51] rounded-[28px] p-6 md:p-8 shadow-[6px_6px_0px_0px_#560e51] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-fuchsia-200 pb-4">
            <div>
              <span className="text-xs uppercase font-mono font-black text-[#9b2c98] tracking-widest">
                Vocabulary Memory Practice · Pairs: {c2Matched.length / 2} / {CASE2_PAIRS.length}
              </span>
              <h3 className="text-2xl font-black uppercase text-[#560e51] mt-1">
                Case 2: Match the Community Helper 🤝
              </h3>
            </div>

            <button
              onClick={handleC2Reset}
              className="flex items-center space-x-2 bg-fuchsia-100 hover:bg-fuchsia-200 text-[#560e51] px-4 py-2.5 rounded-xl border-2 border-[#560e51] font-black uppercase text-xs tracking-wider shadow-[2px_2px_0px_0px_#560e51] cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Shuffle Cards</span>
            </button>
          </div>

          <p className="text-xs font-mono font-extrabold uppercase text-[#9b2c98]">
            💡 Flip two cards at a time to match each community helper with their definition!
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4">
            {c2Deck.map((card, idx) => {
              const isFlipped = c2Flipped.includes(idx);
              const isMatched = c2Matched.includes(idx);

              let cardStyle = "bg-[#560e51] text-white border-3 border-[#3d0839] shadow-[3px_3px_0px_0px_#560e51] cursor-pointer hover:bg-[#6e1368]";
              if (isMatched) {
                cardStyle = "bg-[#f1fbe5] text-[#560e51] border-3 border-[#560e51] opacity-90 shadow-none font-extrabold";
              } else if (isFlipped) {
                cardStyle = "bg-[#fdf2fe] text-[#560e51] border-3 border-[#560e51] font-black shadow-[3px_3px_0px_0px_#78c222]";
              }

              return (
                <button
                  key={card.id}
                  onClick={() => handleC2CardClick(idx)}
                  className={`aspect-square p-3 rounded-2xl flex items-center justify-center text-center text-xs sm:text-sm font-black transition-all ${cardStyle}`}
                >
                  {isFlipped || isMatched ? card.text : '❓'}
                </button>
              );
            })}
          </div>

          {c2Feedback && (
            <div className="p-4 bg-[#f1fbe5] border-3 border-[#43780a] text-[#43780a] font-black rounded-2xl text-center text-base animate-pulse shadow-[3px_3px_0px_0px_#43780a]">
              {c2Feedback}
            </div>
          )}
        </div>
      )}

      {/* --- CASE 3 CONTENT: SENTENCE BUILDER --- */}
      {activeCaseTab === 'case3' && (
        <div className="bg-white border-4 border-[#560e51] rounded-[28px] p-6 md:p-8 shadow-[6px_6px_0px_0px_#560e51] space-y-6">
          <div className="flex items-center justify-between border-b-2 border-fuchsia-200 pb-4">
            <div>
              <span className="text-xs uppercase font-mono font-black text-[#9b2c98] tracking-widest">
                Target Grammar Structures · Question {c3Index + 1} of {CASE3_ITEMS.length}
              </span>
              <h3 className="text-2xl font-black uppercase text-[#560e51] mt-1">
                Case 3: Build the Sentence ✍️
              </h3>
            </div>
            <button
              onClick={() => speakSentence(`${currentC3.before} ${currentC3.correct} ${currentC3.after}`)}
              className="flex items-center space-x-2 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] px-4 py-2.5 rounded-xl border-2 border-[#560e51] font-black uppercase text-xs tracking-wider shadow-[2px_2px_0px_0px_#560e51] cursor-pointer"
            >
              <Volume2 className="h-5 w-5" />
              <span>Full Sentence 🔊</span>
            </button>
          </div>

          <div className="bg-[#fefaf0] border-3 border-[#560e51] rounded-2xl p-6 text-center space-y-6">
            <div className="text-lg md:text-2xl font-black text-[#560e51] leading-relaxed">
              <span>{currentC3.before}</span>
              <span className="underline bg-white border-2 border-[#560e51] px-3 py-1 rounded-lg text-[#9b2c98] mx-1 inline-block min-w-[100px]">
                {c3SelectedOption || '_______'}
              </span>
              <span>{currentC3.after}</span>
            </div>

            <p className="text-xs font-mono font-extrabold uppercase text-[#9b2c98]">
              Select the correct word to complete the remedial sentence:
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {currentC3.options.map((opt, idx) => {
                const isSelected = c3SelectedOption === opt;
                let btnStyle = "bg-white border-2 border-[#560e51] text-[#560e51] hover:bg-fuchsia-50 shadow-[2px_2px_0px_0px_#560e51]";

                if (c3Submitted) {
                  if (opt === currentC3.correct) {
                    btnStyle = "bg-[#78c222] text-[#560e51] border-2 border-[#560e51] font-black shadow-[2px_2px_0px_0px_#560e51]";
                  } else if (isSelected && opt !== currentC3.correct) {
                    btnStyle = "bg-red-400 text-white border-2 border-[#560e51] font-black";
                  }
                } else if (isSelected) {
                  btnStyle = "bg-[#9b2c98] text-white border-2 border-[#560e51] font-black";
                }

                return (
                  <button
                    key={idx}
                    disabled={c3Submitted}
                    onClick={() => handleC3SelectOption(opt)}
                    className={`px-6 py-3 rounded-2xl text-base md:text-lg font-black transition-all cursor-pointer ${btnStyle}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {c3Feedback && (
            <div className={`p-4 rounded-2xl border-3 font-black text-sm space-y-1 ${
              c3Feedback.isCorrect ? 'bg-[#f1fbe5] border-[#43780a] text-[#43780a]' : 'bg-red-50 border-red-500 text-red-700'
            }`}>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5" />
                <span>{c3Feedback.msg}</span>
              </div>
              <p className="text-xs font-semibold pl-7">{currentC3.explanation}</p>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              onClick={handleC3Next}
              className="bg-[#9b2c98] hover:bg-[#832280] text-white px-6 py-3 rounded-2xl border-3 border-[#560e51] font-black uppercase text-sm tracking-wide shadow-[3px_3px_0px_0px_#560e51] flex items-center space-x-2 cursor-pointer"
            >
              <span>Next Sentence</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
