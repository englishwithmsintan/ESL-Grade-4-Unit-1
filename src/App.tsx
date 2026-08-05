import React, { useState, useEffect } from 'react';
import { StudentProgress, ClassroomScores } from './types';
import Header from './components/Header';
import FlashcardModule from './components/FlashcardModule';
import GrammarPractice from './components/GrammarPractice';
import ClassroomGames from './components/ClassroomGames';
import SATMockExam from './components/SATMockExam';
import RemedialWordDetective from './components/RemedialWordDetective';
import RemedialNotebookKey from './components/RemedialNotebookKey';
import ProgressTracker from './components/ProgressTracker';
import { sound } from './components/SoundManager';
import { FLASHCARDS } from './data/reviewData';
import { 
  ClipboardList, 
  Trophy, 
  Layers 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const INITIAL_PROGRESS: StudentProgress = {
  unit7VocabReviewed: [],
  unit8VocabReviewed: [],
  grammarAccuracy: {},
  mockExamScore: null,
  mockExamCompleted: false,
  gamesPlayed: [],
  unlockedBadges: []
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isTeacherMode, setIsTeacherMode] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  
  // Aura Mode state
  const [genAlphaMode, setGenAlphaMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('sekolah_auliya_alpha_mode');
      return saved === 'true';
    } catch {
      return false;
    }
  });
  
  // Progress tracker backed by localStorage
  const [progress, setProgress] = useState<StudentProgress>(() => {
    try {
      const saved = localStorage.getItem('sekolah_auliya_review_progress');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('LocalStorage load failed', e);
    }
    return INITIAL_PROGRESS;
  });

  // Classroom team scores for presentation
  const [teamScores, setTeamScores] = useState<ClassroomScores>({ teamA: 0, teamB: 0 });

  // Header collapsed/expanded state for presentation view size
  const [isHeaderCollapsed, setIsHeaderCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('sekolah_auliya_header_collapsed') === 'true';
    } catch {
      return false;
    }
  });

  // Sync state to local storage
  useEffect(() => {
    try {
      localStorage.setItem('sekolah_auliya_review_progress', JSON.stringify(progress));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem('sekolah_auliya_alpha_mode', String(genAlphaMode));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [genAlphaMode]);

  useEffect(() => {
    try {
      localStorage.setItem('sekolah_auliya_header_collapsed', String(isHeaderCollapsed));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [isHeaderCollapsed]);

  // Hide remedial tabs from student mode & redirect if switched while active
  useEffect(() => {
    if (!isTeacherMode && (activeTab === 'remedial-cases' || activeTab === 'remedial-notebook')) {
      setActiveTab('dashboard');
    }
  }, [isTeacherMode, activeTab]);

  const handleMarkReviewed = (cardId: string, unit: 7 | 8, mastered: boolean) => {
    setProgress(prev => {
      const field = unit === 7 ? 'unit7VocabReviewed' : 'unit8VocabReviewed';
      const array = [...prev[field]];
      
      if (mastered) {
        if (!array.includes(cardId)) {
          array.push(cardId);
        }
      } else {
        const index = array.indexOf(cardId);
        if (index > -1) {
          array.splice(index, 1);
        }
      }

      return {
        ...prev,
        [field]: array
      };
    });
  };

  const handleSaveMockScore = (score: number) => {
    setProgress(prev => ({
      ...prev,
      mockExamScore: score,
      mockExamCompleted: true
    }));
  };

  const handleGamePlayed = (gameKey: string) => {
    setProgress(prev => {
      if (!prev.gamesPlayed.includes(gameKey)) {
        return {
          ...prev,
          gamesPlayed: [...prev.gamesPlayed, gameKey]
        };
      }
      return prev;
    });
  };

  const handleResetProgress = () => {
    setProgress(INITIAL_PROGRESS);
    setTeamScores({ teamA: 0, teamB: 0 });
  };

  const handleUpdateAccuracy = (category: string, accuracy: number) => {
    setProgress(prev => ({
      ...prev,
      grammarAccuracy: {
        ...prev.grammarAccuracy,
        [category]: accuracy
      }
    }));
  };

  // Mastery percentage calculation
  const calcMasteryPercentage = () => {
    const totalVocab = FLASHCARDS.length;
    const masteredCount = progress.unit7VocabReviewed.length + progress.unit8VocabReviewed.length;

    const vocabPart = totalVocab > 0 ? (masteredCount / totalVocab) * 70 : 0;
    const examPart = progress.mockExamCompleted ? 30 : (progress.gamesPlayed.length > 0 ? 10 : 0);

    return Math.min(100, Math.round(vocabPart + examPart));
  };

  const masteryPercent = calcMasteryPercentage();

  const agendaItems = [
    {
      id: 'agenda-u1',
      title: 'Vocabulary: Family & Community 🏡',
      desc: 'Practice words about family, community helpers, sports, and activities.',
      tab: 'flashcards-u7',
      difficulty: 'Core Vocab'
    },
    {
      id: 'agenda-grammar',
      title: 'Grammar Labs ⚙️',
      desc: 'Master verb + infinitive (e.g. teach to bake), prepositions, and adverbs.',
      tab: 'grammar',
      difficulty: 'Grammar Rules'
    },
    {
      id: 'agenda-games',
      title: 'Classroom Games 🎮',
      desc: 'Play interactive review games like Spin-the-Wheel and Hot Seat!',
      tab: 'arcade',
      difficulty: 'Review Games'
    },
    {
      id: 'agenda-testprep',
      title: 'Unit 1 ESL Grade 4 Test 📝',
      desc: 'Take the full 21-question exam (Listening, Vocab, Reading, Grammar, Writing).',
      tab: 'mock-sat',
      difficulty: 'Exam Paper'
    },
    {
      id: 'agenda-remedial1',
      title: 'Word Detective: Case Files 🔎 (Remedial 1)',
      desc: 'Interactive remedial practice for listening details, helper vocabulary matching, and sentence building.',
      tab: 'remedial-cases',
      difficulty: 'Remedial 1',
      teacherOnly: true
    },
    {
      id: 'agenda-remedial2',
      title: 'Word Detective Notebook: Guided Writing 📜 (Remedial 2)',
      desc: 'Interactive student notebook & printable layout focused on Parts A–E: Suitcase Planning, Target Sentence Structures, Writing 4–6 Sentences, Peer Feedback, and Reflection.',
      tab: 'remedial-notebook',
      difficulty: 'Remedial 2',
      teacherOnly: true
    }
  ].filter(item => !item.teacherOnly || isTeacherMode);

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-900 font-sans antialiased pb-12 selection:bg-fuchsia-300">
      
      {/* Header */}
      <Header
        isTeacherMode={isTeacherMode}
        setIsTeacherMode={setIsTeacherMode}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        masteryPercentage={masteryPercent}
        genAlphaMode={genAlphaMode}
        setGenAlphaMode={setGenAlphaMode}
        isHeaderCollapsed={isHeaderCollapsed}
        setIsHeaderCollapsed={setIsHeaderCollapsed}
      />

      {/* Main Container */}
      <main className="py-6 md:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="space-y-8"
            >
              
              {/* School Welcome Banner */}
              <div className="bg-[#560e51] text-white rounded-[28px] p-8 relative overflow-hidden border-4 border-[#3d0839] shadow-[8px_8px_0px_0px_#560e51]">
                <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                  <span className="text-10xl">🏫</span>
                </div>
                
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div>
                    <span className="text-xs uppercase font-extrabold tracking-widest text-[#78c222] font-mono bg-[#3d0839]/80 px-3 py-1.5 rounded-lg border border-[#78c222]/40">
                      SEKOLAH AULIYA · GRADE 4 ENGLISH
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black font-sans tracking-tight text-white mt-4 leading-tight uppercase">
                      Classroom Review Terminal
                    </h2>
                    <p className="text-base text-fuchsia-100 mt-3 max-w-xl leading-relaxed font-medium">
                      Welcome! Practice vocabulary, grammar, and exam questions for your upcoming Unit 1 ESL Grade 4 Test.
                    </p>
                  </div>
                  
                  {/* Floating scoreboard or Progress */}
                  {isTeacherMode ? (
                    <div className="bg-white text-slate-950 border-4 border-[#560e51] p-5 rounded-2xl md:w-80 shadow-[4px_4px_0px_0px_#560e51]">
                      <div className="flex items-center justify-between text-xs font-black text-[#560e51] mb-3">
                        <span className="uppercase tracking-widest font-mono text-sm">CLASS SCOREBOARD</span>
                        <Trophy className="h-5 w-5 text-[#9b2c98] animate-bounce" />
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div className="bg-[#f1fbe5] border-2 border-[#560e51] p-3 rounded-xl">
                          <p className="text-xs text-[#560e51] font-extrabold uppercase font-mono">TEAM A</p>
                          <p className="text-3xl font-black text-[#560e51] mt-1">{teamScores.teamA}</p>
                        </div>
                        <div className="bg-[#fdf2fe] border-2 border-[#560e51] p-3 rounded-xl">
                          <p className="text-xs text-[#560e51] font-extrabold uppercase font-mono">TEAM B</p>
                          <p className="text-3xl font-black text-[#560e51] mt-1">{teamScores.teamB}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#fefaf0] text-[#560e51] border-4 border-[#560e51] p-6 rounded-2xl md:w-80 shadow-[4px_4px_0px_0px_#560e51]">
                      <div className="flex items-center justify-between text-xs font-black text-[#560e51] mb-2 font-mono">
                        <span className="uppercase tracking-wider font-extrabold text-sm">REWARD PROGRESS</span>
                        <span className="bg-[#78c222] text-[#560e51] px-2.5 py-1 rounded-md text-xs border-2 border-[#560e51] font-black">{masteryPercent}%</span>
                      </div>
                      <p className="text-xs text-[#560e51] leading-relaxed font-semibold mt-2">
                        Complete vocabulary cards and practice exams to raise your score!
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Agenda checklist */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Agenda list */}
                <div className="lg:col-span-8 bg-white border-4 border-[#560e51] p-6 md:p-8 rounded-[28px] shadow-[6px_6px_0px_0px_#560e51]">
                  <div className="flex items-center justify-between pb-4 border-b-2 border-fuchsia-200 mb-6 font-sans">
                    <h3 className="text-xl font-black text-[#560e51] flex items-center gap-2 uppercase tracking-tight">
                      <ClipboardList className="h-6 w-6 text-[#9b2c98]" />
                      <span>Review Agenda</span>
                    </h3>
                    <span className="text-xs font-black uppercase tracking-widest text-[#9b2c98] font-mono border-2 border-[#560e51] px-3 py-1 rounded-full bg-[#fdf2fe]">Grade 4</span>
                  </div>

                  <div className="flex flex-col gap-4">
                    {agendaItems.map((agenda, index) => {
                      return (
                        <div
                          key={agenda.id}
                          onClick={() => {
                            setActiveTab(agenda.tab);
                            sound.playClick();
                          }}
                          className="p-5 rounded-2xl bg-[#fefaf0] border-2 border-[#560e51] transition-all flex items-start gap-4 cursor-pointer group hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_#560e51]"
                        >
                          <div className="bg-[#78c222] text-[#560e51] w-11 h-11 rounded-xl font-mono font-black text-center flex items-center justify-center border-2 border-[#560e51] text-base shrink-0 shadow-[2px_2px_0px_0px_#560e51]">
                            {index + 1}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex justify-between items-start flex-wrap gap-2">
                              <h4 className="text-base font-black text-[#560e51] group-hover:text-[#9b2c98] transition tracking-normal">
                                {agenda.title}
                              </h4>
                              <span className="text-xs font-black uppercase tracking-wider font-mono text-[#560e51] py-1 px-3 border-2 border-[#560e51] bg-white rounded-lg">
                                {agenda.difficulty}
                              </span>
                            </div>
                            <p className="text-sm text-slate-700 font-semibold leading-relaxed mt-1.5">
                              {agenda.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right column: Progress */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                  
                  {/* Badges Locker */}
                  <div className="bg-white border-4 border-[#560e51] rounded-[28px] p-6 shadow-[6px_6px_0px_0px_#560e51]">
                    <h4 className="text-xs font-black uppercase tracking-widest text-[#9b2c98] mb-4 flex items-center gap-2 font-mono">
                      <Layers className="h-5 w-5 text-[#9b2c98]" /> BADGES LOCKER
                    </h4>
                    
                    <ProgressTracker
                      progress={progress}
                      onResetProgress={handleResetProgress}
                      isTeacherMode={isTeacherMode}
                      teamScores={teamScores}
                    />
                  </div>

                </div>

              </div>

            </motion.div>
          )}

          {/* TAB 2: FLASHCARDS VOCABULARY */}
          {activeTab === 'flashcards-u7' && (
            <motion.div
              key="flashcards-u7-tab"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
            >
              <FlashcardModule
                key="u7"
                forceUnit={7}
                progress={progress}
                onMarkReviewed={handleMarkReviewed}
                isTeacherMode={isTeacherMode}
                genAlphaMode={genAlphaMode}
              />
            </motion.div>
          )}

          {/* TAB 3: GRAMMAR LABS */}
          {activeTab === 'grammar' && (
            <motion.div
              key="grammar-tab"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
            >
              <GrammarPractice
                progress={progress}
                onUpdateAccuracy={handleUpdateAccuracy}
                isTeacherMode={isTeacherMode}
                genAlphaMode={genAlphaMode}
              />
            </motion.div>
          )}

          {/* TAB 4: CLASSROOM ARCADE */}
          {activeTab === 'arcade' && (
            <motion.div
              key="arcade-tab"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
            >
              <ClassroomGames
                isTeacherMode={isTeacherMode}
                onGamePlayed={handleGamePlayed}
                teamScores={teamScores}
                setTeamScores={setTeamScores}
                genAlphaMode={genAlphaMode}
              />
            </motion.div>
          )}

          {/* TAB 5: MOCK SAT EXAM */}
          {activeTab === 'mock-sat' && (
            <motion.div
              key="mock-sat-tab"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
            >
              <SATMockExam
                progress={progress}
                onSaveMockScore={handleSaveMockScore}
                isTeacherMode={isTeacherMode}
                genAlphaMode={genAlphaMode}
              />
            </motion.div>
          )}

          {/* TAB 6: REMEDIAL 1 - WORD DETECTIVE CASES */}
          {activeTab === 'remedial-cases' && (
            <motion.div
              key="remedial-cases-tab"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
            >
              <RemedialWordDetective
                isTeacherMode={isTeacherMode}
                genAlphaMode={genAlphaMode}
              />
            </motion.div>
          )}

          {/* TAB 7: REMEDIAL 2 - REMEDIAL NOTEBOOK & TEACHER KEY */}
          {activeTab === 'remedial-notebook' && (
            <motion.div
              key="remedial-notebook-tab"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
            >
              <RemedialNotebookKey
                isTeacherMode={isTeacherMode}
                genAlphaMode={genAlphaMode}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer credit */}
      <footer className="mt-16 bg-white border-t-4 border-[#560e51] py-8 text-[#560e51] text-xs text-center shadow-[0px_-4px_0px_0px_#560e51]">
        <div className="max-w-7xl mx-auto px-4 leading-relaxed font-bold">
          <p className="uppercase tracking-wide text-sm font-black">Sekolah Auliya Elementary School English Academy · Revision Hub</p>
          <p className="mt-1.5 text-xs text-[#9b2c98] font-mono font-semibold">Academic Year 2026/2027 · Unit 1 ESL Grade 4 Test Terminal</p>
          <div className="mt-4 pt-4 border-t-2 border-dashed border-fuchsia-200 flex flex-col items-center justify-center gap-2">
            <span className="text-xs uppercase font-mono tracking-widest text-[#9b2c98] font-black">Created For Sekolah Auliya</span>
            <span className="text-sm sm:text-base font-black text-[#560e51] bg-[#78c222] border-2 border-[#560e51] px-4 py-2 rounded-xl shadow-[2px_2px_0px_0px_#560e51]">
              👩‍🏫 Made by Ms. Nat
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
