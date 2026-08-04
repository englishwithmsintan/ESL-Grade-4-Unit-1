import React, { useState, useEffect, useRef } from 'react';
import { MOCK_SAT_QUESTIONS, STORIES } from '../data/reviewData';
import { SATQuestion } from '../types';
import { sound } from './SoundManager';
import { Award, Clock, ChevronRight, ChevronLeft, RefreshCw, HelpCircle, Volume2, Play, Pause, RotateCcw, Eye, EyeOff } from 'lucide-react';

interface SATMockExamProps {
  progress: { mockExamScore: number | null; mockExamCompleted: boolean };
  onSaveMockScore: (score: number) => void;
  isTeacherMode: boolean;
  genAlphaMode?: boolean;
}

export default function SATMockExam({
  progress,
  onSaveMockScore,
  isTeacherMode,
  genAlphaMode = false
}: SATMockExamProps) {
  const [examMode, setExamMode] = useState<'practice' | 'exam' | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qNum: number]: string | boolean }>({});
  const [submitted, setSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(1500); // 25 minutes
  const [timerActive, setTimerActive] = useState(false);
  const [examFinished, setExamFinished] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const EMBEDDED_AUDIO_PATH = '/audio/listening.mp3';
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Stop audio on question change or component update
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlayingAudio(false);
  }, [currentQuestionIndex]);

  const playSpeechSynthesis = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(STORIES.listeningMia.text);
    utterance.rate = 0.88; // Grade 4 ESL pace
    utterance.pitch = 1.0;
    utterance.lang = 'en-US';

    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v => v.lang.startsWith('en'));
    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.onstart = () => setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.speak(utterance);
  };

  const togglePlayAudio = () => {
    if (audioRef.current) {
      if (isPlayingAudio) {
        audioRef.current.pause();
        setIsPlayingAudio(false);
      } else {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
        audioRef.current.play()
          .then(() => setIsPlayingAudio(true))
          .catch((err) => {
            console.warn('Audio element play failed, falling back to speech synthesizer:', err);
            setIsPlayingAudio(false);
            playSpeechSynthesis();
          });
      }
      return;
    }

    if (isPlayingAudio) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlayingAudio(false);
    } else {
      playSpeechSynthesis();
    }
  };

  const replayAudio = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play()
        .then(() => setIsPlayingAudio(true))
        .catch(() => playSpeechSynthesis());
      return;
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      setTimeout(() => playSpeechSynthesis(), 100);
    }
  };

  // Filter or list all questions
  const totalQuestions = MOCK_SAT_QUESTIONS.length;
  const currentQuestion: SATQuestion = MOCK_SAT_QUESTIONS[currentQuestionIndex];

  // Timer logic for real exam mode
  useEffect(() => {
    let interval: any = null;
    if (timerActive && countdown > 0 && !examFinished) {
      interval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            setExamFinished(true);
            setSubmitted(true);
            sound.playWrong();
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerActive, countdown, examFinished]);

  const startExam = (mode: 'practice' | 'exam') => {
    sound.playCorrect();
    setExamMode(mode);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setSubmitted(false);
    setExamFinished(false);
    setCountdown(1500); // 25 mins
    if (mode === 'exam') {
      setTimerActive(true);
    } else {
      setTimerActive(false);
    }
  };

  const selectAnswer = (answer: string | boolean) => {
    if (submitted) return; // Locked after selection
    
    sound.playClick();
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion.number]: answer
    });

    // Submit answer instantly with feedback in both practice & timed test mode
    setSubmitted(true);
    const isCorrect = String(answer).toLowerCase() === String(currentQuestion.correctAnswer).toLowerCase();
    if (isCorrect) {
      sound.playCorrect();
    } else {
      sound.playWrong();
    }
  };

  const handleNext = () => {
    sound.playClick();
    if (currentQuestionIndex < totalQuestions - 1) {
      const nextIdx = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIdx);
      setSubmitted(selectedAnswers[MOCK_SAT_QUESTIONS[nextIdx].number] !== undefined);
    }
  };

  const handlePrev = () => {
    sound.playClick();
    if (currentQuestionIndex > 0) {
      const prevIdx = currentQuestionIndex - 1;
      setCurrentQuestionIndex(prevIdx);
      setSubmitted(selectedAnswers[MOCK_SAT_QUESTIONS[prevIdx].number] !== undefined);
    }
  };

  const finishExam = () => {
    sound.playFanfare();
    setTimerActive(false);
    setExamFinished(true);
    setSubmitted(true);

    // Calculate score
    let correctCount = 0;
    MOCK_SAT_QUESTIONS.forEach(q => {
      const playerAns = selectedAnswers[q.number];
      const targetAns = q.correctAnswer;
      if (playerAns !== undefined && String(playerAns).toLowerCase() === String(targetAns).toLowerCase()) {
        correctCount++;
      }
    });

    onSaveMockScore(correctCount);
  };

  // Score Calculations
  const calcExamScore = () => {
    let correctCount = 0;
    MOCK_SAT_QUESTIONS.forEach(q => {
      const playerAns = selectedAnswers[q.number];
      const targetAns = q.correctAnswer;
      if (playerAns !== undefined && String(playerAns).toLowerCase() === String(targetAns).toLowerCase()) {
        correctCount++;
      }
    });
    return correctCount;
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m < 10 ? `0${m}` : m}:${s < 10 ? `0${s}` : s}`;
  };

  const getReportGrade = (score: number) => {
    const accuracy = (score / totalQuestions) * 100;
    if (genAlphaMode) {
      if (accuracy >= 90) return { letter: '🏆 SIGMA+', color: 'text-emerald-600', note: '🔥 W COOKING! Bro has infinite aura and 1000% academic rizz. Absolutely certified sigma, fr fr!' };
      if (accuracy >= 80) return { letter: '⚡ RIZZLER', color: 'text-indigo-500', note: '⚡ Bro is locking in with max spelling rizz and pure brain aura. Absolute gigachad energy!' };
      if (accuracy >= 70) return { letter: '🍳 COOKING', color: 'text-indigo-600', note: '🍳 Let him cook! A little bit more mewing and you will unlock ultimate sigma rank, no cap!' };
      if (accuracy >= 55) return { letter: '😐 NPC STATUS', color: 'text-amber-600', note: '😐 Average NPC behavior detected. Bro needs to escape the Ohio lobby and review card decks, fr.' };
      return { letter: '💀 COOKED L', color: 'text-rose-500', note: '💀 SKIBIDI DEBUFF! Direct ticket to the Ohio swamp. Go re-mew, lock in, and save your negative aura!' };
    }

    if (accuracy >= 90) return { letter: 'A+', color: 'text-emerald-600', note: 'Perfect score! You are extremely prepared for the final test!' };
    if (accuracy >= 80) return { letter: 'A', color: 'text-teal-600', note: 'Excellent review! SDIT AULIYA is proud of you!' };
    if (accuracy >= 70) return { letter: 'B', color: 'text-indigo-600', note: 'Good job! A couple of revisions and you will get a perfect A.' };
    if (accuracy >= 55) return { letter: 'C', color: 'text-amber-600', note: 'Passable. Check flashcards and grammar practice to strengthen your basics.' };
    return { letter: 'F', color: 'text-rose-500', note: 'Keep practicing! Review the vocabulary and try the test simulator again!' };
  };

  const getSubCategoryTitle = (cat: string) => {
    switch (cat) {
      case 'listening': return 'Section 1: Listening Comprehension (Q1-5)';
      case 'vocabulary': return 'Section 2: Vocabulary & Definitions (Q6-10)';
      case 'reading': return 'Section 3: Reading Passages (Q11-25)';
      case 'grammar-verbs': return 'Section 4: Grammar & Verb Patterns (Q26-30)';
      case 'writing': return 'Section 5: Writing & Sentence Scramble (Q31-35)';
      default: return 'Unit 1 ESL Grade 4 Test';
    }
  };

  const getStoryForQuestion = (qNum: number) => {
    if (qNum >= 11 && qNum <= 15) return STORIES.communityProfiles;
    return STORIES.communitySportsDay;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      
      {/* Intro Home Selector */}
      {examMode === null && (
        <div className="bg-white rounded-[32px] border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] p-8 max-w-3xl mx-auto text-center">
          <div className="w-20 h-20 bg-[#fdf2fe] rounded-3xl flex items-center justify-center mx-auto mb-5 border-3 border-[#560e51] shadow-[3px_3px_0px_0px_#560e51]">
            <Award className="h-10 w-10 text-[#9b2c98]" />
          </div>
          <span className="text-sm font-black uppercase tracking-widest text-[#560e51] font-mono bg-[#fdf2fe] px-4 py-1.5 rounded-full border-2 border-[#560e51]">
            Sekolah Auliya · Grade 4 English
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-950 mt-4 uppercase tracking-tight">
            Unit 1 ESL Grade 4 Test
          </h2>
          <p className="text-base md:text-lg text-slate-700 mt-3 leading-relaxed font-bold">
            Master your Grade 4 English Exam with listening comprehension, vocabulary unscrambles, community reading texts, and grammar verb patterns!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
            <button
              id="btn-sat-practice"
              onClick={() => startExam('practice')}
              className="p-6 border-4 border-[#560e51] bg-[#fdf2fe] hover:bg-fuchsia-100 text-[#560e51] rounded-2xl flex flex-col items-center gap-2 transition text-center cursor-pointer shadow-[4px_4px_0px_0px_#560e51] active:translate-y-[2px] active:shadow-none"
            >
              <span className="text-4xl">✏️</span>
              <span className="font-black text-[#560e51] text-base md:text-lg uppercase">Practice Track</span>
              <span className="text-xs md:text-sm text-[#9b2c98] leading-snug font-bold mt-1">
                Instant check, detailed clues, and answer explanations revealed after each choice.
              </span>
            </button>

            <button
              id="btn-sat-exam"
              onClick={() => startExam('exam')}
              className="p-6 border-4 border-[#560e51] bg-[#f1fbe5] hover:bg-lime-200 text-[#560e51] rounded-2xl flex flex-col items-center gap-2 transition text-center cursor-pointer shadow-[4px_4px_0px_0px_#560e51] active:translate-y-[2px] active:shadow-none"
            >
              <span className="text-4xl">⏳</span>
              <span className="font-black text-[#560e51] text-base md:text-lg uppercase">Timed Test Trial</span>
              <span className="text-xs md:text-sm text-[#43780a] leading-snug font-bold mt-1">
                25-minute timer version of the test. Complete all questions and hand in your paper to receive your Grade Report!
              </span>
            </button>
          </div>

          {progress.mockExamCompleted && (
            <div className="mt-8 pt-6 border-t-2 border-slate-200 flex items-center justify-between text-sm text-slate-700 font-mono">
              <span>PREVIOUS EXAM SCORE:</span>
              <span className="bg-[#78c222] text-[#560e51] font-black border-2 border-[#560e51] px-4 py-1.5 rounded-lg shadow-[2px_2px_0px_0px_#560e51]">
                ACCURACY SCORE: {progress.mockExamScore} / {totalQuestions}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Main Practice / Exam Area */}
      {examMode !== null && !examFinished && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 animate-fade-in">
          
          {/* LEFT COLUMN: Passage / Context Panel for Listening, Reading, Grammar */}
          {(currentQuestion.category === 'listening' || currentQuestion.category === 'reading' || currentQuestion.category === 'grammar-verbs') && (
            <div className="lg:col-span-5 bg-white border-4 border-[#560e51] p-5 sm:p-6 rounded-[28px] h-[24rem] lg:h-[38rem] overflow-y-auto shadow-[6px_6px_0px_0px_#560e51]">
              {currentQuestion.category === 'listening' ? (
                <>
                  <span className="p-1.5 px-3.5 bg-fuchsia-200 text-[#560e51] border-2 border-[#560e51] text-xs sm:text-sm rounded-full font-black uppercase tracking-wider font-mono block mb-3 w-fit">
                    🎧 Part 1: Listening Audio Track
                  </span>
                  
                  <h4 className="text-lg font-black text-[#560e51] mb-3 tracking-tight uppercase">
                    {STORIES.listeningMia.title}
                  </h4>

                  {/* HIDDEN HTML5 AUDIO ELEMENT */}
                  <audio
                    ref={audioRef}
                    src={EMBEDDED_AUDIO_PATH}
                    onEnded={() => setIsPlayingAudio(false)}
                    onPause={() => setIsPlayingAudio(false)}
                    onPlay={() => setIsPlayingAudio(true)}
                  />

                  {/* AUDIO DECK BOX */}
                  <div className="bg-[#fdf2fe] border-3 border-[#560e51] p-4 sm:p-5 rounded-2xl mb-4 shadow-[3px_3px_0px_0px_#560e51] space-y-3.5">
                    <div className="flex items-center justify-between gap-1 flex-wrap">
                      <span className="text-xs font-black uppercase tracking-widest text-[#9b2c98] font-mono flex items-center gap-1.5 truncate">
                        <Volume2 className="h-4 w-4 shrink-0" />
                        Summative Listening Track 01
                      </span>
                      <span className={`text-[10px] font-black uppercase font-mono px-2 py-0.5 rounded border ${isPlayingAudio ? 'bg-[#78c222] text-[#560e51] border-[#560e51] animate-pulse' : 'bg-white text-slate-600 border-slate-300'}`}>
                        {isPlayingAudio ? 'PLAYING' : 'READY'}
                      </span>
                    </div>

                    {/* Main Play / Pause Button */}
                    <button
                      onClick={togglePlayAudio}
                      className={`w-full py-3.5 px-4 rounded-xl font-black text-sm uppercase tracking-wide border-2 border-[#560e51] flex items-center justify-center gap-2 cursor-pointer transition-all shadow-[2px_2px_0px_0px_#560e51] ${
                        isPlayingAudio
                          ? 'bg-amber-400 hover:bg-amber-500 text-[#560e51]'
                          : 'bg-[#78c222] hover:bg-lime-500 text-[#560e51]'
                      }`}
                    >
                      {isPlayingAudio ? (
                        <>
                          <Pause className="h-5 w-5 fill-current" /> Pause Audio
                        </>
                      ) : (
                        <>
                          <Play className="h-5 w-5 fill-current" /> Play Audio Track 🔊
                        </>
                      )}
                    </button>

                    {/* Animated Sound Wave Equalizer */}
                    <div className="flex items-center justify-center gap-1.5 py-2 bg-white border-2 border-[#560e51] rounded-xl px-3">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((bar) => (
                        <div
                          key={bar}
                          className={`w-1.5 rounded-full transition-all duration-300 ${
                            isPlayingAudio ? 'bg-[#9b2c98] animate-bounce' : 'bg-fuchsia-200 h-2'
                          }`}
                          style={{
                            height: isPlayingAudio ? `${(bar % 4 + 1) * 6 + 4}px` : '8px',
                            animationDelay: `${bar * 0.08}s`
                          }}
                        />
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        onClick={replayAudio}
                        className="flex-1 py-2 px-3 bg-white hover:bg-fuchsia-50 border-2 border-[#560e51] text-[#560e51] font-black text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-[1px_1px_0px_0px_#560e51]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" /> Replay
                      </button>

                      <button
                        onClick={() => {
                          setShowTranscript(!showTranscript);
                          sound.playClick();
                        }}
                        className="flex-1 py-2 px-3 bg-white hover:bg-fuchsia-50 border-2 border-[#560e51] text-[#560e51] font-black text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-[1px_1px_0px_0px_#560e51]"
                      >
                        {showTranscript ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5 text-[#9b2c98]" /> Hide Script
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5 text-[#9b2c98]" /> View Script
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Example 0 Card */}
                  <div className="mb-4 p-3 bg-amber-50 border-2 border-amber-500 rounded-xl font-sans text-xs">
                    <span className="font-mono font-black text-amber-900 uppercase text-[11px] block mb-1">
                      📌 EXAMPLE 0 (Sample Question):
                    </span>
                    <p className="font-black text-slate-800 mb-1.5">
                      Where does the girl's grandma live?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-[11px] font-bold">
                      <span className="px-2 py-1 bg-amber-200 border border-amber-600 rounded text-amber-950 flex items-center gap-1 font-black">
                        ✓ a. in a small flat
                      </span>
                      <span className="px-2 py-1 bg-white border border-slate-300 rounded text-slate-500 line-through">
                        b. in a big house
                      </span>
                      <span className="px-2 py-1 bg-white border border-slate-300 rounded text-slate-500 line-through">
                        c. on a farm
                      </span>
                    </div>
                  </div>

                  {/* Collapsible Script Box */}
                  {showTranscript ? (
                    <div className="animate-fade-in border-t-2 border-fuchsia-200 pt-3">
                      <span className="text-[10px] font-black uppercase font-mono text-[#9b2c98] block mb-1">SCRIPT TRANSCRIPT TEXT:</span>
                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-bold whitespace-pre-wrap select-text bg-[#fefaf0] p-3 border-2 border-[#560e51] rounded-xl">
                        {STORIES.listeningMia.text}
                      </p>
                    </div>
                  ) : (
                    <div className="p-3 bg-fuchsia-50 border-2 border-dashed border-[#560e51]/30 rounded-xl text-center">
                      <p className="text-xs font-bold text-[#560e51]">
                        🎧 Script hidden for realistic practice! Press <span className="font-black">Play Audio Track 🔊</span> above to listen and answer Q1–5.
                      </p>
                    </div>
                  )}
                </>
              ) : currentQuestion.category === 'reading' ? (
                <>
                  <span className="p-1.5 px-3.5 bg-emerald-200 text-emerald-950 border-2 border-emerald-950 text-xs sm:text-sm rounded-full font-black uppercase tracking-wider font-mono block mb-3 w-fit">
                    📖 Part 3: Reading Passages
                  </span>
                  
                  <h4 className="text-lg font-black text-emerald-950 mb-3 tracking-tight uppercase">
                    {STORIES.communityProfiles.title}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-bold whitespace-pre-wrap select-text border-t-2 border-emerald-200 pt-3">
                    {STORIES.communityProfiles.text}
                  </p>
                </>
              ) : (
                <>
                  <span className="p-1.5 px-3.5 bg-purple-200 text-purple-950 border-2 border-purple-950 text-xs sm:text-sm rounded-full font-black uppercase tracking-wider font-mono block mb-3 w-fit">
                    ⚙️ Part 4: Grammar Paragraph Context
                  </span>
                  
                  <h4 className="text-lg font-black text-purple-950 mb-3 tracking-tight uppercase">
                    {STORIES.communitySportsDay.title}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-bold whitespace-pre-wrap select-text border-t-2 border-purple-200 pt-3">
                    {STORIES.communitySportsDay.text}
                  </p>
                </>
              )}
            </div>
          )}

          {/* RIGHT COLUMN: Question MCQ panel */}
          <div className={`${(currentQuestion.category === 'listening' || currentQuestion.category === 'reading' || currentQuestion.category === 'grammar-verbs') ? 'lg:col-span-7' : 'lg:col-span-12'} bg-white border-4 border-purple-950 shadow-[8px_8px_0px_0px_#3b0764] rounded-[28px] p-6 sm:p-7 flex flex-col justify-between min-h-[30rem] lg:min-h-[38rem]`}>
            
            {/* Top Tracker Info bar */}
            <div>
              <div className="flex justify-between items-center pb-4 border-b-2 border-fuchsia-200 mb-6 flex-wrap gap-2 text-sm">
                <div>
                  <span className="font-extrabold text-[#9b2c98] font-mono uppercase block text-xs">SEKOLAH AULIYA · UNIT 1 TEST</span>
                  <span className="font-mono text-[#560e51] font-black block sm:inline-block tracking-tight bg-[#fdf2fe] border-2 border-[#560e51] px-3 py-1 rounded-lg shadow-[2px_2px_0px_0px_#560e51] mt-1 text-sm">
                    {getSubCategoryTitle(currentQuestion.category)}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-right">
                  {examMode === 'exam' && (
                    <div className="flex items-center gap-2 bg-[#f1fbe5] border-2 border-[#560e51] p-2 px-3.5 rounded-xl text-[#560e51] font-mono font-black shadow-[2px_2px_0px_0px_#560e51] text-sm">
                      <Clock className="h-5 w-5 text-[#43780a] animate-pulse" />
                      <span>{formatTime(countdown)}</span>
                    </div>
                  )}
                  <span className="bg-[#fefaf0] border-2 border-[#560e51] font-mono font-black px-4 py-2 rounded-xl text-slate-900 shadow-[2px_2px_0px_0px_#560e51] text-sm">
                    Q: {currentQuestion.number} / {totalQuestions}
                  </span>
                </div>
              </div>

              {/* Question text */}
              <div className="mb-6">
                <h3 className="text-xl md:text-2xl font-black text-slate-950 tracking-tight leading-relaxed font-sans select-none whitespace-pre-line">
                  {currentQuestion.question}
                </h3>
              </div>

              {/* Options choices loop or Interactive Writing */}
              {currentQuestion.category === 'writing' ? (
                <div className="space-y-4 bg-[#fefaf0] p-5 border-3 border-purple-950 rounded-2xl">
                  <div className="p-4 bg-purple-100 border-2 border-purple-950 rounded-xl text-purple-950 text-sm font-bold leading-relaxed">
                    💡 <strong>Writing Task:</strong> Choose ONE idea below. Write about it. Try to use some words and phrases from this unit:
                    <ul className="list-disc pl-5 mt-2 space-y-1 text-xs font-semibold">
                      <li>both, too, but</li>
                      <li>adverbs of frequency (never, hardly ever, sometimes, often, usually, always)</li>
                      <li>love/enjoy + -ing</li>
                      <li>hope/want/learn + to...</li>
                    </ul>
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-black uppercase text-purple-950 mb-1">Story Title:</label>
                    <input 
                      type="text"
                      placeholder="e.g., My Aunt Mia and Me / Our Basketball Weekend"
                      className="w-full p-3 border-2 border-purple-950 rounded-xl text-base font-bold bg-white text-slate-950 focus:outline-none focus:ring-2 focus:ring-purple-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-black uppercase text-purple-950 mb-1">Your Paragraph (6-8 Sentences):</label>
                    <textarea 
                      rows={6}
                      placeholder="Write your 6-8 sentences here..."
                      className="w-full p-3 border-2 border-purple-950 rounded-xl text-base font-bold bg-white text-slate-950 focus:outline-none focus:ring-2 focus:ring-purple-600"
                    ></textarea>
                  </div>
                  <button
                    onClick={() => selectAnswer(currentQuestion.options?.[0] || 'Idea A')}
                    className="w-full py-3 bg-[#78c222] hover:bg-lime-500 border-2 border-[#560e51] text-[#560e51] font-black rounded-xl text-base shadow-[3px_3px_0px_0px_#560e51] cursor-pointer uppercase"
                  >
                    Save & Turn In Writing Task ✍️
                  </button>
                </div>
              ) : currentQuestion.options ? (
                <div className="flex flex-col gap-3.5">
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = selectedAnswers[currentQuestion.number] === option;
                    const isCorrect = String(option).toLowerCase() === String(currentQuestion.correctAnswer).toLowerCase();
                    
                    let bgClass = 'bg-white hover:bg-fuchsia-50 border-[#560e51] text-slate-950 shadow-[3px_3px_0px_0px_#560e51]';
                    if (submitted) {
                      if (isCorrect) {
                        bgClass = 'bg-[#78c222] border-[#560e51] text-[#560e51] font-black shadow-[3px_3px_0px_0px_#560e51]';
                      } else if (isSelected) {
                        bgClass = 'bg-rose-400 border-[#560e51] text-slate-950 font-black shadow-[3px_3px_0px_0px_#560e51]';
                      } else {
                        bgClass = 'bg-white border-slate-200 text-slate-400 opacity-50 shadow-none';
                      }
                    } else if (isSelected) {
                      bgClass = 'bg-[#78c222] border-[#560e51] text-[#560e51] font-black shadow-[3px_3px_0px_0px_#560e51]';
                    }

                    return (
                      <button
                        key={idx}
                        id={`btn-sat-opt-${idx}`}
                        disabled={submitted}
                        onClick={() => selectAnswer(option)}
                        className={`w-full text-left p-4 sm:p-5 rounded-2xl border-3 text-sm sm:text-base md:text-lg font-black transition-all cursor-pointer flex items-center justify-between ${bgClass} active:translate-y-[1px]`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span className={`inline-block border-2 border-[#560e51] text-xs sm:text-sm px-2.5 py-1 rounded-lg font-mono font-black ${isSelected ? 'bg-white text-[#560e51]' : 'bg-[#fdf2fe] text-[#9b2c98]'}`}>
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="tracking-normal pr-2 leading-relaxed">{option}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {/* Practice mode study hints */}
              {examMode === 'practice' && submitted && (
                <div className="mt-6 p-5 bg-[#fdf2fe] border-3 border-[#560e51] rounded-2xl animate-fade-in shadow-[3px_3px_0px_0px_#560e51]">
                  <span className="text-xs uppercase font-black text-[#560e51] flex items-center gap-1.5 font-mono">
                    <HelpCircle className="h-5 w-5 text-[#9b2c98]" /> STUDY CLUE:
                  </span>
                  <p className="text-sm md:text-base text-slate-900 font-bold leading-relaxed mt-1.5">
                    {currentQuestion.explanation}
                    <br />
                    <span className="text-[#560e51] font-black bg-white inline-block px-2 py-1 border-2 border-[#560e51] rounded-lg mt-2 text-xs font-mono">
                      EXAM TIP: {currentQuestion.hint}
                    </span>
                  </p>
                </div>
              )}
            </div>

            {/* Navigation block */}
            <div className="flex justify-between items-center pt-6 border-t-2 border-fuchsia-200 mt-8 flex-wrap gap-4">
              <button
                id="btn-sat-prev"
                onClick={handlePrev}
                disabled={currentQuestionIndex === 0}
                className="flex items-center gap-2 px-5 py-3 border-3 border-[#560e51] bg-white hover:bg-fuchsia-100 text-[#560e51] text-sm font-black rounded-xl disabled:opacity-30 cursor-pointer shadow-[3px_3px_0px_0px_#560e51]"
              >
                <ChevronLeft className="h-5 w-5" /> Prev Question
              </button>

              {examMode === 'exam' && currentQuestionIndex === totalQuestions - 1 ? (
                <button
                  id="btn-sat-submit-exam"
                  onClick={() => {
                    const unansweredCount = totalQuestions - Object.keys(selectedAnswers).length;
                    if (unansweredCount > 0) {
                      if (confirm(`You have ${unansweredCount} unanswered questions! Do you still want to hand in your paper?`)) {
                        finishExam();
                      }
                    } else if (confirm('Ready to turn in your exam paper?')) {
                      finishExam();
                    }
                  }}
                  className="px-7 py-3.5 bg-[#78c222] hover:bg-lime-500 border-3 border-[#560e51] text-[#560e51] font-black rounded-xl text-sm md:text-base shadow-[3px_3px_0px_0px_#560e51] cursor-pointer uppercase"
                >
                  Turn In Exam Paper 📝
                </button>
              ) : (
                <button
                  id="btn-sat-next"
                  onClick={handleNext}
                  disabled={currentQuestionIndex === totalQuestions - 1}
                  className="flex items-center gap-2 px-7 py-3.5 bg-purple-950 hover:bg-purple-900 text-white text-sm md:text-base font-black rounded-xl disabled:opacity-30 cursor-pointer shadow-[3px_3px_0px_0px_#000]"
                >
                  Next Question <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

          </div>

        </div>
      )}

      {/* COMPREHENSIVE REPORT CARD */}
      {examMode !== null && examFinished && (
        <div className="bg-white text-slate-900 rounded-[32px] p-8 sm:p-10 max-w-2xl mx-auto border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51] text-center">
          
          <span className="text-xs uppercase font-black tracking-widest text-[#560e51] font-mono bg-[#fdf2fe] border-2 border-[#560e51] p-1.5 px-4 rounded-full">
            Final Results
          </span>
          <h2 className="text-3xl md:text-4xl font-black mt-4 uppercase text-[#560e51]">
            Unit 1 Test Report Card
          </h2>
          
          <div className="my-8 py-6 rounded-3xl bg-[#fdf2fe] border-3 border-[#560e51] inline-block px-12 shadow-[5px_5px_0px_0px_#560e51]">
            <p className="text-xs font-black text-[#9b2c98] uppercase tracking-widest font-mono">Exam Grade Issued</p>
            <h3 className={`text-6xl md:text-7xl font-black font-sans my-3 leading-none ${getReportGrade(calcExamScore()).color}`}>
              {getReportGrade(calcExamScore()).letter}
            </h3>
            <p className="text-base font-black text-[#560e51] tracking-wide font-mono mt-1 uppercase">
              SCORE: {calcExamScore()} / {totalQuestions} Correct
            </p>
            <p className="text-xs font-mono font-black text-[#9b2c98] tracking-wide mt-2">
              ({Math.round((calcExamScore() / totalQuestions) * 100)}% accuracy level)
            </p>
          </div>

          <div className="bg-[#fefaf0] border-3 border-purple-950 p-5 rounded-2xl text-sm md:text-base text-slate-900 max-w-md mx-auto leading-relaxed font-bold">
            Status note: "{getReportGrade(calcExamScore()).note}"
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              id="btn-result-review"
              onClick={() => {
                setExamMode('practice');
                setCurrentQuestionIndex(0);
                setSubmitted(true);
                setExamFinished(false);
                sound.playClick();
              }}
              className="px-7 py-3.5 bg-white border-3 border-purple-950 hover:bg-purple-100 text-purple-950 font-black rounded-xl text-sm md:text-base cursor-pointer shadow-[3px_3px_0px_0px_#3b0764]"
            >
              Review Study Clues
            </button>

            <button
              id="btn-exam-reset"
              onClick={() => {
                setExamMode(null);
                sound.playClick();
              }}
              className="px-7 py-3.5 bg-emerald-500 hover:bg-emerald-600 border-3 border-purple-950 text-white font-black rounded-xl text-sm md:text-base shadow-[3px_3px_0px_0px_#3b0764] cursor-pointer"
            >
              Wipe & Return
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
