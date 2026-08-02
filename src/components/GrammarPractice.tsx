import React, { useState } from 'react';
import { sound } from './SoundManager';
import { Award, CheckCircle, AlertTriangle, RefreshCw, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GrammarPracticeProps {
  progress: { grammarAccuracy: { [key: string]: number } };
  onUpdateAccuracy: (category: string, accuracy: number) => void;
  isTeacherMode: boolean;
  genAlphaMode?: boolean;
}

export default function GrammarPractice({
  progress,
  onUpdateAccuracy,
  isTeacherMode,
  genAlphaMode = false
}: GrammarPracticeProps) {
  const [activeSubTab, setActiveSubTab] = useState<'verbs' | 'adverbs' | 'connectors'>('verbs');

  // --- 1. VERB PATTERNS (-ing vs to...) ---
  const verbScenarios = [
    { text: 'Everyone loves ________ (take) part in the Community Sports Day.', correct: 'taking', options: ['taking', 'to take'], hint: 'love + -ing' },
    { text: 'My little sister wants ________ (try) the sack race.', correct: 'to try', options: ['to try', 'trying'], hint: 'want + to + verb' },
    { text: 'My dad enjoys ________ (coach) the children\'s football team.', correct: 'coaching', options: ['coaching', 'to coach'], hint: 'enjoy + -ing' },
    { text: 'I hope ________ (win) a prize this year.', correct: 'to win', options: ['to win', 'winning'], hint: 'hope + to + verb' },
    { text: 'Ezra wants ________ (learn) how to skateboard better.', correct: 'to learn', options: ['to learn', 'learning'], hint: 'learn + to + verb' },
    { text: 'We enjoy ________ (go) to the library at lunchtime.', correct: 'going', options: ['going', 'to go'], hint: 'enjoy + -ing' }
  ];
  const [verbIndex, setVerbIndex] = useState(0);
  const [verbSelected, setVerbSelected] = useState<string | null>(null);
  const [verbScore, setVerbScore] = useState(0);
  const [verbQuestionsSolved, setVerbQuestionsSolved] = useState(0);

  // --- 2. ADVERBS OF FREQUENCY STATE ---
  const frequencyScenarios = [
    { text: 'Mr. Aziz is ________ smiling when he works. (100% of the time)', answer: 'always', options: ['always', 'usually', 'sometimes', 'never'], translation: 'Selalu tersenyum' },
    { text: 'Ezra is ________ busy playing football at break time. (80% of the time)', answer: 'usually', options: ['always', 'usually', 'sometimes', 'never'], translation: 'Biasanya sibuk' },
    { text: 'I ________ help Mr. Aziz water the plants outside. (50% of the time)', answer: 'sometimes', options: ['always', 'usually', 'sometimes', 'never'], translation: 'Kadang-kadang membantu' },
    { text: 'She ________ forgets to bring her library card. (0% of the time)', answer: 'never', options: ['always', 'usually', 'sometimes', 'never'], translation: 'Tidak pernah lupa' }
  ];
  const [freqIndex, setFreqIndex] = useState(0);
  const [selectedFreq, setSelectedFreq] = useState<string | null>(null);
  const [freqQuestionsSolved, setFreqQuestionsSolved] = useState(0);
  const [freqScore, setFreqScore] = useState(0);

  // --- 3. CONNECTORS (both, too, but) STATE ---
  const connectorScenarios = [
    { text: 'We ________ have two grandmas in our family.', correct: 'both', hint: 'Shows a similarity between 2 people' },
    { text: 'I have a dog. My cousin has a cat, ________ I haven\'t.', correct: 'but', hint: 'Shows a contrast / difference' },
    { text: 'I love playing football, and my friend plays football ________.', correct: 'too', hint: 'Means "juga" at the end of a sentence' },
    { text: 'We ________ enjoy reading comics at lunchtime.', correct: 'both', hint: 'Both of us enjoy it' }
  ];
  const [connIndex, setConnIndex] = useState(0);
  const [selectedConn, setSelectedConn] = useState<'both' | 'too' | 'but' | null>(null);
  const [connQuestionsSolved, setConnQuestionsSolved] = useState(0);
  const [connScore, setConnScore] = useState(0);

  const subTabs = [
    { id: 'verbs', label: 'Verb Patterns (-ing / to...) 📝' },
    { id: 'adverbs', label: 'Adverbs of Frequency ⏱️' },
    { id: 'connectors', label: 'Connectors (both/too/but) 🔗' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-4">
      
      {/* Sub-Tab Selectors Header */}
      <div className="bg-white p-1.5 sm:p-2 rounded-2xl grid grid-cols-2 lg:flex lg:flex-row gap-1.5 sm:gap-2 mb-6 sm:mb-8 border-4 border-[#560e51] shadow-[4px_4px_0px_0px_#560e51]">
        {subTabs.map((tab) => {
          const isSelected = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveSubTab(tab.id as any);
                sound.playClick();
              }}
              className={`lg:flex-1 py-2 sm:py-3 px-2 sm:px-4 rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-tight transition-all text-center cursor-pointer ${
                isSelected 
                  ? 'bg-[#78c222] text-[#560e51] border-2 border-[#560e51] shadow-[2px_2px_0px_0px_#560e51]' 
                  : 'text-slate-600 hover:text-[#560e51] hover:bg-fuchsia-50 border-2 border-transparent'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* --- SUBTAB CONTENT --- */}
      <AnimatePresence mode="wait">
        
        {/* TAB 1: VERB PATTERNS (-ing vs to...) */}
        {activeSubTab === 'verbs' && (
          <motion.div
            key="tab-verbs"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.15 }}
            className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-[#560e51] shadow-[8px_8px_0px_0px_#560e51]"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-2 border-fuchsia-200 pb-4 mb-6 gap-3">
              <div>
                <span className="text-xs font-black text-[#9b2c98] uppercase tracking-widest font-mono">Topic: Verb Patterns</span>
                <h3 className="text-xl font-black text-[#560e51] mt-1 uppercase tracking-tight">Verb Patterns: -ing vs to + infinitive</h3>
              </div>
              <div className="bg-[#78c222] border-2 border-[#560e51] rounded-xl px-4 py-1.5 font-mono text-xs font-black text-[#560e51] shadow-[2px_2px_0px_0px_#560e51]">
                <span>SCORE: {verbScore} / {verbQuestionsSolved}</span>
              </div>
            </div>

            {verbQuestionsSolved < verbScenarios.length ? (
              <div>
                <div className="bg-[#fdf2fe] border-2 border-[#560e51] rounded-2xl p-6 sm:p-8 mb-8 min-h-44 flex flex-col justify-between items-center text-center shadow-[2px_2px_0px_0px_#560e51]">
                  <span className="p-1 px-4 bg-[#f1fbe5] text-[#43780a] text-xs rounded-full font-black uppercase tracking-wider border-2 border-[#560e51] shadow-[1px_1px_0px_0px_#560e51]">Scenario {verbIndex + 1} of {verbScenarios.length}</span>
                  <p className="text-xl sm:text-2xl font-black text-[#560e51] italic max-w-2xl font-sans mt-4 leading-relaxed">
                    "{verbScenarios[verbIndex].text}"
                  </p>
                  <p className="text-xs sm:text-sm text-[#9b2c98] bg-white py-1.5 px-3 border border-fuchsia-300 inline-block rounded-xl font-bold mt-5">💡 Rule: {verbScenarios[verbIndex].hint}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {verbScenarios[verbIndex].options.map((option) => {
                    const isCorrect = verbScenarios[verbIndex].correct === option;
                    const isSelected = verbSelected === option;
                    return (
                      <button
                        key={option}
                        id={`btn-verb-${option}`}
                        disabled={verbSelected !== null}
                        onClick={() => {
                          setVerbSelected(option);
                          setVerbQuestionsSolved(s => s + 1);
                          if (isCorrect) {
                            setVerbScore(s => s + 1);
                            sound.playCorrect();
                            onUpdateAccuracy('verbs', Math.round(((verbScore + 1) / verbScenarios.length) * 100));
                          } else {
                            sound.playWrong();
                          }
                        }}
                        className={`p-6 rounded-2xl font-black cursor-pointer transition-all border-2 flex flex-col items-center gap-2 ${
                          isSelected && isCorrect
                            ? 'bg-[#78c222] border-[#560e51] text-[#560e51] shadow-[2px_2px_0px_0px_#560e51]'
                            : isSelected && !isCorrect
                            ? 'bg-rose-400 border-[#560e51] text-slate-950 shadow-[2px_2px_0px_0px_#560e51]'
                            : 'bg-white hover:bg-fuchsia-50 border-[#560e51] text-[#560e51] shadow-[4px_4px_0px_0px_#560e51] active:translate-y-[2px]'
                        }`}
                      >
                        <span className="text-xl uppercase tracking-wider font-extrabold">{option}</span>
                      </button>
                    );
                  })}
                </div>

                {verbSelected !== null && (
                  <div className="mt-8 text-center animate-fade-in flex flex-col items-center">
                    <p className="text-sm font-black flex items-center justify-center gap-1.5 mb-4">
                      {verbSelected === verbScenarios[verbIndex].correct ? (
                        <span className="text-emerald-600 bg-emerald-100 border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#000]">
                          {genAlphaMode ? "🔥 CHAT IS THIS REAL? Max sigma energy! Correct!" : "🎉 Correct Answer! Excellent Grammar!"}
                        </span>
                      ) : (
                        <span className="text-rose-600 bg-rose-100 border-2 border-slate-900 px-3 py-1 rounded-xl shadow-[2px_2px_0px_0px_#000]">
                          {genAlphaMode ? "💀 ERROR 404: Oh no! Try the next one!" : "⚠️ Oops! Remember: love/enjoy + -ing, want/hope/learn + to..."}
                        </span>
                      )}
                    </p>
                    <button
                      id="btn-verb-next"
                      onClick={() => {
                        setVerbSelected(null);
                        setVerbIndex(s => s + 1);
                        sound.playClick();
                      }}
                      className="px-6 py-3 bg-amber-400 hover:bg-amber-350 border-2 border-slate-900 text-slate-950 font-black rounded-xl text-xs uppercase shadow-[2px_2px_0px_0px_#0f172a] cursor-pointer"
                    >
                      Next Verb Scenario →
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="inline-block p-4 rounded-xl bg-teal-400 text-slate-950 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#000] mb-4 text-3xl">🏆</div>
                <h4 className="text-xl font-black text-slate-900 uppercase">Verb Practice Complete!</h4>
                <p className="text-xs text-gray-600 mt-2 max-w-sm mx-auto font-bold">
                  You successfully solved {verbScore} out of {verbScenarios.length} verb pattern questions!
                </p>
                <div className="mt-6 bg-[#fefaf0] border-2 border-slate-900 p-4 rounded-2xl shadow-[3px_3px_0px_0px_#0f172a] inline-block">
                  <span className="text-xs font-black text-slate-500 font-mono block">FINAL ACCURACY</span>
                  <span className="text-3xl font-black text-indigo-600 font-mono">{Math.round((verbScore / verbScenarios.length) * 100)}%</span>
                </div>
                <div className="mt-8">
                  <button
                    id="btn-verb-restart"
                    onClick={() => {
                      setVerbIndex(0);
                      setVerbSelected(null);
                      setVerbScore(0);
                      setVerbQuestionsSolved(0);
                      sound.playClick();
                    }}
                    className="flex items-center gap-2 mx-auto px-6 py-3 bg-white border-2 border-slate-900 font-black rounded-xl text-xs uppercase shadow-[2px_2px_0px_0px_#0f172a] hover:bg-slate-50 cursor-pointer text-slate-800"
                  >
                    <RefreshCw className="h-4 w-4" /> Restart Verb Practice
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* TAB 2: ADVERBS OF FREQUENCY */}
        {activeSubTab === 'adverbs' && (
          <motion.div
            key="tab-adverbs"
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.15 }}
            className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a]"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-2 border-slate-200 pb-4 mb-6 gap-3">
              <div>
                <span className="text-xs font-black text-rose-600 uppercase tracking-widest font-mono">Topic: Frequency Scale</span>
                <h3 className="text-xl font-black text-slate-900 mt-1 uppercase tracking-tight">Adverbs of Frequency: How often?</h3>
              </div>
              <div className="bg-amber-300 border-2 border-slate-900 rounded-xl px-4 py-1.5 font-mono text-xs font-black text-slate-950 shadow-[2px_2px_0px_0px_#0f172a]">
                <span>SCORE: {freqScore} / {freqQuestionsSolved}</span>
              </div>
            </div>

            {freqQuestionsSolved < frequencyScenarios.length ? (
              <div>
                <div className="bg-[#fefaf0] border-2 border-slate-900 rounded-2xl p-6 mb-6 text-center shadow-[2px_2px_0px_0px_#000]">
                  <span className="p-1 px-3.5 bg-indigo-100 text-[#4f46e5] border-2 border-slate-900 text-[10px] rounded-full font-black uppercase tracking-wider mb-4 inline-block font-mono">Scenario {freqIndex + 1} of {frequencyScenarios.length}</span>
                  <p className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-relaxed max-w-xl mx-auto">
                    "{frequencyScenarios[freqIndex].text}"
                  </p>
                  <p className="text-xs text-slate-500 mt-3 font-bold">
                    📦 Arti: {frequencyScenarios[freqIndex].translation}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4">
                  {frequencyScenarios[freqIndex].options.map((adv) => {
                    const isCorrect = frequencyScenarios[freqIndex].answer === adv;
                    const isSelected = selectedFreq === adv;
                    return (
                      <button
                        key={adv}
                        id={`btn-freq-${adv}`}
                        disabled={selectedFreq !== null}
                        onClick={() => {
                          setSelectedFreq(adv);
                          setFreqQuestionsSolved(s => s + 1);
                          if (isCorrect) {
                            setFreqScore(s => s + 1);
                            sound.playCorrect();
                            onUpdateAccuracy('adverbs', Math.round(((freqScore + 1) / frequencyScenarios.length) * 100));
                          } else {
                            sound.playWrong();
                          }
                        }}
                        className={`py-4 px-3 rounded-2xl text-base font-black uppercase tracking-wider border-2 transition-all cursor-pointer shadow-[3px_3px_0px_0px_#0f172a] active:translate-y-[2px] ${
                          isSelected && isCorrect
                            ? 'bg-emerald-400 border-slate-900 text-slate-950'
                            : isSelected && !isCorrect
                            ? 'bg-rose-400 border-slate-900 text-slate-950'
                            : 'bg-white hover:bg-slate-50 border-slate-900 text-slate-900'
                        }`}
                      >
                        {adv}
                      </button>
                    );
                  })}
                </div>

                {selectedFreq !== null && (
                  <div className="mt-8 text-center animate-fade-in flex flex-col items-center">
                    <div className="p-5 bg-slate-50 border-2 border-slate-900 inline-block rounded-2xl text-xs sm:text-sm font-semibold max-w-md shadow-[3px_3px_0px_0px_#0f172a]">
                      <p className="font-extrabold mb-2">
                        {selectedFreq === frequencyScenarios[freqIndex].answer ? (
                          <span className="text-emerald-600">🎉 Correct! Adverb frequency scale fits!</span>
                        ) : (
                          <span className="text-rose-500 font-extrabold">⚠️ Keep practicing frequency scale: 100% = always, 80% = usually, 50% = sometimes, 0% = never!</span>
                        )}
                      </p>
                    </div>

                    <div className="mt-6">
                      <button
                        id="btn-freq-next"
                        onClick={() => {
                          setSelectedFreq(null);
                          setFreqIndex(s => s + 1);
                          sound.playClick();
                        }}
                        className="px-6 py-3 bg-amber-400 border-2 border-slate-900 text-slate-950 hover:bg-amber-350 font-black rounded-xl text-xs uppercase shadow-[2px_2px_0px_0px_#0f172a] cursor-pointer"
                      >
                        Next Frequency Sentence →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="inline-block p-4 rounded-xl bg-teal-400 text-slate-950 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#000] mb-4 text-3xl">⏱️</div>
                <h4 className="text-xl font-black text-slate-900 uppercase">Adverbs Mastered!</h4>
                <p className="text-xs text-gray-600 mt-2 max-w-sm mx-auto font-bold">
                  You successfully solved {freqScore} out of {frequencyScenarios.length} frequency questions!
                </p>
                <div className="mt-6 bg-[#fefaf0] border-2 border-slate-900 p-4 rounded-2xl inline-block shadow-[3px_3px_0px_0px_#0f172a]">
                  <span className="text-xs font-black text-slate-500 font-mono block">ACCURACY SCORE</span>
                  <span className="text-3xl font-black text-emerald-500 font-mono">{Math.round((freqScore / frequencyScenarios.length) * 100)}%</span>
                </div>
                <div className="mt-8">
                  <button
                    id="btn-freq-restart"
                    onClick={() => {
                      setFreqIndex(0);
                      setSelectedFreq(null);
                      setFreqScore(0);
                      setFreqQuestionsSolved(0);
                      sound.playClick();
                    }}
                    className="flex items-center gap-2 mx-auto px-6 py-3 bg-white border-2 border-slate-900 font-black rounded-xl text-xs uppercase shadow-[2px_2px_0px_0px_#0f172a] hover:bg-slate-50 cursor-pointer text-slate-800"
                  >
                    <RefreshCw className="h-4 w-4" /> Restart Frequency Practice
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* TAB 4: CONNECTORS (both, too, but) */}
        {activeSubTab === 'connectors' && (
          <motion.div
            key="tab-connectors"
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.15 }}
            className="bg-white rounded-[32px] p-6 sm:p-8 border-4 border-slate-900 shadow-[8px_8px_0px_0px_#0f172a]"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-2 border-slate-200 pb-4 mb-6 gap-3">
              <div>
                <span className="text-xs font-black text-emerald-600 uppercase tracking-widest font-mono">Topic: Sentence Linking</span>
                <h3 className="text-xl font-black text-slate-900 mt-1 uppercase tracking-tight">Connectors: both, too, but</h3>
              </div>
              <div className="bg-amber-300 border-2 border-slate-900 rounded-xl px-4 py-1.5 font-mono text-xs font-black text-slate-950 shadow-[2px_2px_0px_0px_#0f172a]">
                <span>SCORE: {connScore} / {connQuestionsSolved}</span>
              </div>
            </div>

            {connQuestionsSolved < connectorScenarios.length ? (
              <div>
                <div className="bg-slate-900 text-white rounded-[24px] border-4 border-slate-900 p-6 sm:p-8 mb-6 text-center shadow-[4px_4px_0px_0px_#000]">
                  <span className="px-4 py-1.5 bg-[#10b981] text-slate-950 border-2 border-slate-900 text-xs rounded-full font-black uppercase tracking-widest mb-4 inline-block">Sentence {connIndex + 1} of {connectorScenarios.length}</span>
                  <p className="text-xl sm:text-2xl font-black text-teal-300 italic max-w-2xl mx-auto leading-relaxed">
                    "{connectorScenarios[connIndex].text}"
                  </p>
                  <p className="text-xs text-indigo-300 font-bold mt-4">💡 Hint: {connectorScenarios[connIndex].hint}</p>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {(['both', 'too', 'but'] as const).map((conn) => {
                    const isSelected = selectedConn === conn;
                    const isCorrect = connectorScenarios[connIndex].correct === conn;

                    return (
                      <button
                        key={conn}
                        id={`btn-conn-${conn}`}
                        disabled={selectedConn !== null}
                        onClick={() => {
                          setSelectedConn(conn);
                          setConnQuestionsSolved(s => s + 1);
                          if (isCorrect) {
                            setConnScore(s => s + 1);
                            sound.playCorrect();
                            onUpdateAccuracy('connectors', Math.round(((connScore + 1) / connectorScenarios.length) * 100));
                          } else {
                            sound.playWrong();
                          }
                        }}
                        className={`py-5 rounded-2xl uppercase font-black text-lg tracking-widest border-2 transition-all cursor-pointer shadow-[4px_4px_0px_0px_#0f172a] ${
                          isSelected && isCorrect
                            ? 'bg-emerald-400 border-slate-900 text-slate-950'
                            : isSelected && !isCorrect
                            ? 'bg-rose-400 border-slate-900 text-slate-950'
                            : 'bg-white hover:bg-slate-50 border-slate-900 text-slate-900'
                        }`}
                      >
                        {conn}
                      </button>
                    );
                  })}
                </div>

                {selectedConn !== null && (
                  <div className="mt-8 text-center animate-fade-in flex flex-col items-center">
                    <div className="p-5 bg-slate-50 border-2 border-slate-900 inline-block rounded-2xl text-xs sm:text-sm font-semibold max-w-md shadow-[3px_3px_0px_0px_#0f172a]">
                      <p className="font-black text-slate-800 mb-2">
                        {selectedConn === connectorScenarios[connIndex].correct ? (
                          <span className="text-emerald-600 font-extrabold">🎉 Excellent connection!</span>
                        ) : (
                          <span className="text-rose-500 font-extrabold">⚠️ Remember: 'both' (2 people together), 'too' (also at end), 'but' (contrast)!</span>
                        )}
                      </p>
                    </div>

                    <div className="mt-6">
                      <button
                        id="btn-conn-next"
                        onClick={() => {
                          setSelectedConn(null);
                          setConnIndex(s => s + 1);
                          sound.playClick();
                        }}
                        className="px-6 py-3 bg-amber-400 border-2 border-slate-900 hover:bg-amber-350 text-slate-900 font-black rounded-xl text-xs uppercase shadow-[2px_2px_0px_0px_#0f172a] cursor-pointer"
                      >
                        Next Connector →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="inline-block p-4 rounded-xl bg-teal-400 text-slate-950 border-2 border-slate-900 shadow-[2px_2px_0px_0px_#000] mb-4 text-3xl">🔗</div>
                <h4 className="text-xl font-black text-slate-800 uppercase">Connectors Practice Complete!</h4>
                <p className="text-xs text-gray-600 mt-2 max-w-sm mx-auto font-bold">
                  You successfully connected {connScore} out of {connectorScenarios.length} sentences!
                </p>
                <div className="mt-6 bg-[#fefaf0] border-2 border-slate-900 p-4 rounded-2xl inline-block shadow-[3px_3px_0px_0px_#0f172a]">
                  <span className="text-xs font-black text-slate-500 font-mono block">ACCURACY SCORE</span>
                  <span className="text-3xl font-black text-emerald-500 font-mono">{Math.round((connScore / connectorScenarios.length) * 100)}%</span>
                </div>
                <div className="mt-8">
                  <button
                    id="btn-conn-restart"
                    onClick={() => {
                      setConnIndex(0);
                      setSelectedConn(null);
                      setConnScore(0);
                      setConnQuestionsSolved(0);
                      sound.playClick();
                    }}
                    className="flex items-center gap-2 mx-auto px-6 py-3 bg-white border-2 border-slate-900 font-black rounded-xl text-xs uppercase shadow-[2px_2px_0px_0px_#0f172a] hover:bg-slate-50 cursor-pointer text-slate-800"
                  >
                    <RefreshCw className="h-4 w-4" /> Restart Connectors
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}

      </AnimatePresence>

      {/* Classroom scorecard projection warning */}
      {isTeacherMode && (
        <div className="mt-8 bg-amber-100 border-4 border-slate-900 rounded-[28px] p-5 text-slate-900 text-xs shadow-[4px_4px_0px_0px_#0f172a]">
          <span className="font-extrabold text-amber-800 uppercase tracking-widest text-[10px] block mb-2 font-mono">👨‍🏫 Teacher Active Screen projection mode</span>
          Projects perfectly on classrooms smartboards. Invite representatives to tap options while team classmates assist by vocalizing the should/shouldn't diagnostics and correct timelines!
        </div>
      )}

    </div>
  );
}
