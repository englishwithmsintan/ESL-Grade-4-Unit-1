import React, { useState, useEffect } from 'react';
import { 
  Printer, 
  Sparkles, 
  Edit3, 
  CheckCircle2,
  Clock,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';
import { sound } from './SoundManager';

interface RemedialNotebookKeyProps {
  isTeacherMode: boolean;
  genAlphaMode: boolean;
}

// 3-Minute Independent Timer Component for Each Part
function PartTimer({ partLabel }: { partLabel: string }) {
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes = 180s
  const [isRunning, setIsRunning] = useState(false);
  const [hasFinished, setHasFinished] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            setHasFinished(true);
            sound.playCorrect();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const toggleTimer = () => {
    sound.playClick();
    if (timeLeft === 0) {
      setTimeLeft(180);
      setHasFinished(false);
      setIsRunning(true);
    } else {
      setIsRunning(!isRunning);
    }
  };

  const resetTimer = () => {
    sound.playClick();
    setIsRunning(false);
    setTimeLeft(180);
    setHasFinished(false);
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="flex items-center gap-2 bg-[#fdf2fe] border-2 border-[#560e51] px-3 py-1.5 rounded-xl text-xs font-mono font-black shadow-sm">
      <Clock className="h-4 w-4 text-[#9b2c98]" />
      <span className="text-slate-600 uppercase text-[10px] hidden sm:inline">{partLabel} Timer:</span>
      <span className={`text-sm tracking-wider font-extrabold ${timeLeft <= 30 && timeLeft > 0 ? 'text-amber-600 animate-pulse' : timeLeft === 0 ? 'text-red-600 font-black' : 'text-[#560e51]'}`}>
        {formattedTime}
      </span>
      <button
        onClick={toggleTimer}
        className={`px-2.5 py-1 rounded-lg border border-[#560e51] font-sans font-bold text-[11px] cursor-pointer flex items-center gap-1.5 transition-all ${
          hasFinished
            ? 'bg-red-500 text-white animate-bounce'
            : isRunning
            ? 'bg-amber-400 text-[#560e51] hover:bg-amber-500'
            : 'bg-[#78c222] text-[#560e51] hover:bg-[#68ab1c]'
        }`}
      >
        {isRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
        <span>{isRunning ? 'Pause' : hasFinished ? 'Time\'s Up! Restart' : 'Start 3m'}</span>
      </button>
      <button
        onClick={resetTimer}
        className="p-1 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-white/80 cursor-pointer"
        title="Reset 3-minute timer"
      >
        <RotateCcw className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

export default function RemedialNotebookKey({
  isTeacherMode,
  genAlphaMode
}: RemedialNotebookKeyProps) {
  const [activeTab, setActiveTab] = useState<'student-notebook' | 'printable'>('student-notebook');

  // Student Notebook Local State
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('4');

  // Writing Planner
  const [planBox1, setPlanBox1] = useState('');
  const [planBox2, setPlanBox2] = useState('');
  const [planBox3, setPlanBox3] = useState('');

  // Writing text
  const [writingText, setWritingText] = useState('');

  // Peer Checklist
  const [peerTitle, setPeerTitle] = useState(false);
  const [peerLinking, setPeerLinking] = useState(false);
  const [peerCount, setPeerCount] = useState(false);
  const [peerClear, setPeerClear] = useState(false);
  const [peerComment, setPeerComment] = useState('');

  // Reflection
  const [listeningTip, setListeningTip] = useState('');
  const [writingTip, setWritingTip] = useState('');

  const handleInsertStarter = (starter: string) => {
    sound.playClick();
    setWritingText(prev => (prev ? `${prev} ${starter}` : starter));
  };

  const handlePrint = () => {
    sound.playClick();
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner Header */}
      <div className="bg-[#560e51] text-white rounded-[28px] p-6 md:p-8 border-4 border-[#3d0839] shadow-[8px_8px_0px_0px_#560e51] relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#78c222] font-mono bg-[#3d0839]/80 px-3 py-1.5 rounded-lg border border-[#78c222]/40">
                REMEDIAL HUB · MEETING 3
              </span>
              <span className="bg-[#78c222] text-[#560e51] text-xs font-black px-2.5 py-1 rounded-md border border-[#560e51] uppercase font-mono">
                Remedial 2
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-white mt-3 font-sans tracking-tight">
              Word Detective Notebook: Guided Writing & Reflection 📜
            </h2>
            <p className="text-sm md:text-base text-fuchsia-100 mt-2 font-medium max-w-2xl leading-relaxed">
              Guided Writing & Reflection · Unit 1: Our Community Remedial Worksheet (Parts A–E).
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center space-x-2 bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] px-5 py-3 rounded-2xl border-3 border-[#560e51] font-black uppercase text-xs tracking-wider shadow-[3px_3px_0px_0px_#560e51] cursor-pointer"
            >
              <Printer className="h-5 w-5" />
              <span>Print Worksheet 🖨️</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => {
            setActiveTab('student-notebook');
            sound.playClick();
          }}
          className={`flex items-center space-x-2 px-5 py-3 rounded-2xl text-sm font-black uppercase tracking-tight border-3 transition-all cursor-pointer ${
            activeTab === 'student-notebook'
              ? 'bg-[#9b2c98] text-white border-[#560e51] shadow-[4px_4px_0px_0px_#78c222]'
              : 'bg-white text-[#560e51] border-[#560e51] hover:bg-fuchsia-50 shadow-[2px_2px_0px_0px_#560e51]'
          }`}
        >
          <Edit3 className="h-5 w-5" />
          <span>Interactive Student Notebook (Parts A–E) ✍️</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('printable');
            sound.playClick();
          }}
          className={`flex items-center space-x-2 px-5 py-3 rounded-2xl text-sm font-black uppercase tracking-tight border-3 transition-all cursor-pointer ${
            activeTab === 'printable'
              ? 'bg-[#9b2c98] text-white border-[#560e51] shadow-[4px_4px_0px_0px_#78c222]'
              : 'bg-white text-[#560e51] border-[#560e51] hover:bg-fuchsia-50 shadow-[2px_2px_0px_0px_#560e51]'
          }`}
        >
          <Printer className="h-5 w-5" />
          <span>Printable Layout Preview 📄</span>
        </button>
      </div>

      {/* --- TAB 1: INTERACTIVE STUDENT NOTEBOOK (PARTS A-E) --- */}
      {activeTab === 'student-notebook' && (
        <div className="bg-white border-4 border-[#560e51] rounded-[28px] p-6 md:p-8 shadow-[6px_6px_0px_0px_#560e51] space-y-8">
          
          {/* Notebook Header Inputs */}
          <div className="bg-[#fdf2fe] border-3 border-[#560e51] p-5 rounded-2xl shadow-[3px_3px_0px_0px_#560e51] grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-mono font-black uppercase text-[#560e51] mb-1">Student Name:</label>
              <input
                type="text"
                placeholder="Enter your full name..."
                value={studentName}
                onChange={e => setStudentName(e.target.value)}
                className="w-full p-2.5 bg-white border-2 border-[#560e51] rounded-xl font-bold text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-mono font-black uppercase text-[#560e51] mb-1">Class Grade:</label>
              <input
                type="text"
                value={studentClass}
                onChange={e => setStudentClass(e.target.value)}
                className="w-full p-2.5 bg-white border-2 border-[#560e51] rounded-xl font-bold text-sm text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-mono font-black uppercase text-[#560e51] mb-1">Date:</label>
              <input
                type="text"
                defaultValue={new Date().toLocaleDateString('en-GB')}
                className="w-full p-2.5 bg-white border-2 border-[#560e51] rounded-xl font-bold text-sm text-slate-900"
              />
            </div>
          </div>

          {/* Part A: Plan Before You Write - Pack Your Suitcase! */}
          <div className="space-y-3">
            <div className="border-b-2 border-fuchsia-200 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Part A</span>
                <h3 className="text-xl font-black uppercase text-[#560e51]">Plan Before You Write — Pack Your Suitcase! 🧳</h3>
                <p className="text-xs font-bold text-slate-600 mt-0.5">Choose a topic: a community helper you know, OR a hobby you share with someone. Fill in the three boxes before you write.</p>
              </div>
              <PartTimer partLabel="Part A" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#fefaf0] border-2 border-[#560e51] p-4 rounded-2xl">
                <label className="block text-xs font-mono font-black uppercase text-[#560e51] mb-1">1️⃣ Who / What + one detail:</label>
                <input
                  type="text"
                  placeholder="e.g. My aunt who is a nurse"
                  value={planBox1}
                  onChange={e => setPlanBox1(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#560e51] rounded-xl font-bold text-xs"
                />
              </div>

              <div className="bg-[#fefaf0] border-2 border-[#560e51] p-4 rounded-2xl">
                <label className="block text-xs font-mono font-black uppercase text-[#560e51] mb-1">2️⃣ Why I like it / What they do:</label>
                <input
                  type="text"
                  placeholder="e.g. Because she loves helping people and usually smiles"
                  value={planBox2}
                  onChange={e => setPlanBox2(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#560e51] rounded-xl font-bold text-xs"
                />
              </div>

              <div className="bg-[#fefaf0] border-2 border-[#560e51] p-4 rounded-2xl">
                <label className="block text-xs font-mono font-black uppercase text-[#560e51] mb-1">3️⃣ One more detail:</label>
                <input
                  type="text"
                  placeholder="e.g. We both enjoy visiting her clinic and want to learn more"
                  value={planBox3}
                  onChange={e => setPlanBox3(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#560e51] rounded-xl font-bold text-xs"
                />
              </div>
            </div>
          </div>

          {/* Part B: Sentence Structure Focus & Starter Bank */}
          <div className="space-y-3">
            <div className="border-b-2 border-fuchsia-200 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Part B</span>
                <h3 className="text-xl font-black uppercase text-[#560e51]">Sentence Structure Focus & Starter Bank 💡</h3>
                <p className="text-xs font-bold text-slate-600 mt-0.5">Choose ONE idea below. Write about it. Try to use some words and phrases from this unit:</p>
              </div>
              <PartTimer partLabel="Part B" />
            </div>

            {/* Target Sentence Structure Instructions */}
            <div className="bg-[#fefaf0] border-2 border-[#560e51] p-4 rounded-2xl space-y-2">
              <p className="text-xs font-mono font-black uppercase text-[#560e51]">Target Sentence Structures:</p>
              <ul className="text-xs font-bold text-slate-800 space-y-1.5 list-disc pl-5">
                <li><strong>both, too, but</strong></li>
                <li><strong>adverbs of frequency</strong> <em>(never, hardly ever, sometimes, often, usually, always)</em></li>
                <li><strong>love / enjoy + -ing</strong></li>
                <li><strong>hope / want / learn + to...</strong></li>
              </ul>
            </div>

            <p className="text-xs font-bold text-slate-600">Click any starter to insert it into your writing box below!</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#fdf2fe] p-4 border-2 border-[#560e51] rounded-2xl">
              <button
                onClick={() => handleInsertStarter('"He / She loves / enjoys _____."')}
                className="p-3 bg-white hover:bg-fuchsia-100 border-2 border-[#560e51] rounded-xl text-left font-bold text-xs text-[#560e51] cursor-pointer transition-all"
              >
                ● "He / She loves / enjoys _____."
              </button>
              <button
                onClick={() => handleInsertStarter('"We both _____ and _____."')}
                className="p-3 bg-white hover:bg-fuchsia-100 border-2 border-[#560e51] rounded-xl text-left font-bold text-xs text-[#560e51] cursor-pointer transition-all"
              >
                ● "We both _____ and _____."
              </button>
              <button
                onClick={() => handleInsertStarter('"I usually / often _____ , but _____."')}
                className="p-3 bg-white hover:bg-fuchsia-100 border-2 border-[#560e51] rounded-xl text-left font-bold text-xs text-[#560e51] cursor-pointer transition-all"
              >
                ● "I usually / often _____ , but _____."
              </button>
              <button
                onClick={() => handleInsertStarter('"I hope / want / learn to _____."')}
                className="p-3 bg-white hover:bg-fuchsia-100 border-2 border-[#560e51] rounded-xl text-left font-bold text-xs text-[#560e51] cursor-pointer transition-all"
              >
                ● "I hope / want / learn to _____."
              </button>
            </div>
            
            <p className="text-xs font-extrabold text-[#78c222] bg-[#3d0839] p-2.5 rounded-xl border border-[#560e51]">
              ⭐ <strong>Stretch challenge (for confident writers):</strong> Try combining two sentences using <em>both, too, but</em> or an adverb of frequency!
            </p>
          </div>

          {/* Part C: Write Your 4-6 Sentences */}
          <div className="space-y-3">
            <div className="border-b-2 border-fuchsia-200 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Part C</span>
                <h3 className="text-xl font-black uppercase text-[#560e51]">Write Your 4–6 Sentences ✍️</h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-black bg-fuchsia-100 px-3 py-1 rounded-full border border-[#560e51]">
                  Word Count: {writingText.trim() ? writingText.trim().split(/\s+/).length : 0} words
                </span>
                <PartTimer partLabel="Part C" />
              </div>
            </div>

            <textarea
              rows={6}
              placeholder="Write your 4 to 6 sentences here using your suitcase plan, target structures (both, too, but | adverbs of frequency | love/enjoy + -ing | hope/want/learn to...), and sentence starters..."
              value={writingText}
              onChange={e => setWritingText(e.target.value)}
              className="w-full p-4 bg-[#fefaf0] border-3 border-[#560e51] rounded-2xl font-serif text-base text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#9b2c98]"
            />
          </div>

          {/* Part D: Peer Feedback Checklist */}
          <div className="space-y-3">
            <div className="border-b-2 border-fuchsia-200 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Part D</span>
                <h3 className="text-xl font-black uppercase text-[#560e51]">Peer Feedback Checklist 👥</h3>
                <p className="text-xs font-bold text-slate-600 mt-0.5">Swap papers with a partner. Read their writing and tick each box.</p>
              </div>
              <PartTimer partLabel="Part D" />
            </div>

            <div className="bg-[#fefaf0] border-2 border-[#560e51] p-4 rounded-2xl space-y-3">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={peerTitle}
                  onChange={e => {
                    setPeerTitle(e.target.checked);
                    sound.playClick();
                  }}
                  className="h-5 w-5 accent-[#78c222] rounded border-2 border-[#560e51]"
                />
                <span className="text-xs font-bold text-slate-900">Does it have a title?</span>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={peerLinking}
                  onChange={e => {
                    setPeerLinking(e.target.checked);
                    sound.playClick();
                  }}
                  className="h-5 w-5 accent-[#78c222] rounded border-2 border-[#560e51]"
                />
                <span className="text-xs font-bold text-slate-900">Is there at least one target structure (both, too, but / adverbs of frequency / love/enjoy + -ing / hope/want/learn to)?</span>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={peerCount}
                  onChange={e => {
                    setPeerCount(e.target.checked);
                    sound.playClick();
                  }}
                  className="h-5 w-5 accent-[#78c222] rounded border-2 border-[#560e51]"
                />
                <span className="text-xs font-bold text-slate-900">Are there 4 or more sentences?</span>
              </label>

              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={peerClear}
                  onChange={e => {
                    setPeerClear(e.target.checked);
                    sound.playClick();
                  }}
                  className="h-5 w-5 accent-[#78c222] rounded border-2 border-[#560e51]"
                />
                <span className="text-xs font-bold text-slate-900">Does it make sense and describe the person or hobby clearly?</span>
              </label>

              <div className="pt-2">
                <label className="block text-xs font-mono font-black uppercase text-[#560e51] mb-1">One thing I liked about your writing:</label>
                <input
                  type="text"
                  placeholder="e.g. I liked how you used 'enjoys gardening' and 'usually'!"
                  value={peerComment}
                  onChange={e => setPeerComment(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#560e51] rounded-xl text-xs font-bold"
                />
              </div>
            </div>
          </div>

          {/* Part E: My Reflection */}
          <div className="space-y-3">
            <div className="border-b-2 border-fuchsia-200 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-mono font-black uppercase text-[#9b2c98]">Part E</span>
                <h3 className="text-xl font-black uppercase text-[#560e51]">My Reflection 💭</h3>
              </div>
              <PartTimer partLabel="Part E" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#fdf2fe] border-2 border-[#560e51] p-4 rounded-2xl">
                <label className="block text-xs font-mono font-black uppercase text-[#560e51] mb-1">🎧 A listening tip I will use:</label>
                <input
                  type="text"
                  placeholder="e.g. Read questions first and underline key words"
                  value={listeningTip}
                  onChange={e => setListeningTip(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#560e51] rounded-xl text-xs font-bold"
                />
              </div>

              <div className="bg-[#fdf2fe] border-2 border-[#560e51] p-4 rounded-2xl">
                <label className="block text-xs font-mono font-black uppercase text-[#560e51] mb-1">✏️ A writing tip I will use:</label>
                <input
                  type="text"
                  placeholder="e.g. Use adverbs of frequency and love/enjoy + -ing"
                  value={writingTip}
                  onChange={e => setWritingTip(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#560e51] rounded-xl text-xs font-bold"
                />
              </div>
            </div>
          </div>

        </div>
      )}

      {/* --- TAB 2: PRINTABLE LAYOUT PREVIEW --- */}
      {activeTab === 'printable' && (
        <div className="bg-[#FAF7EF] border-4 border-[#560e51] rounded-[28px] p-8 text-slate-900 space-y-8 font-sans print:border-none print:p-0">
          
          <div className="flex items-center justify-between border-b-4 border-[#560e51] pb-4">
            <div>
              <h2 className="text-2xl font-black uppercase text-[#560e51]">🔎 Word Detective's Notebook (Parts A–E)</h2>
              <p className="text-xs font-bold text-[#9b2c98]">Meeting 3 Remedial · Guided Writing & Reflection · Unit 1: Our Community</p>
            </div>
            <button
              onClick={handlePrint}
              className="bg-[#78c222] hover:bg-[#68ab1c] text-[#560e51] px-4 py-2 rounded-xl border-2 border-[#560e51] font-black text-xs uppercase cursor-pointer"
            >
              Print 🖨️
            </button>
          </div>

          <div className="border-2 border-[#560e51] p-3 rounded-xl grid grid-cols-3 gap-2 text-xs font-black bg-white">
            <div>Name: _______________________</div>
            <div>Class: 4 ____</div>
            <div>Date: ____________</div>
          </div>

          <div className="space-y-2">
            <h3 className="font-black text-sm uppercase text-[#560e51] border-b border-[#560e51]">Part A · Plan Before You Write — Pack Your Suitcase! (3 mins)</h3>
            <div className="grid grid-cols-3 gap-2 border p-3 rounded-lg bg-white text-xs font-semibold h-20">
              <div>1️⃣ Who / What + detail</div>
              <div>2️⃣ Why I like it</div>
              <div>3️⃣ One more detail</div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-black text-sm uppercase text-[#560e51] border-b border-[#560e51]">Part B & C · Sentence Structures & Writing 4–6 Sentences (3 mins each)</h3>
            <div className="border p-4 rounded-lg bg-white space-y-2 text-xs font-serif min-h-[160px] leading-loose">
              <p className="font-sans font-black text-[11px] text-[#9b2c98]">Target Structures: both, too, but | adverbs of frequency (never, hardly ever, sometimes, often, usually, always) | love/enjoy + -ing | hope/want/learn + to...</p>
              <p className="font-sans font-bold text-[11px] text-slate-700">Use starters: "He/She loves/enjoys...", "We both...", "I usually..., but...", "I hope/want/learn to..."</p>
              <p className="border-b border-dashed border-slate-300 py-2">1. ____________________________________________________________________________________</p>
              <p className="border-b border-dashed border-slate-300 py-2">2. ____________________________________________________________________________________</p>
              <p className="border-b border-dashed border-slate-300 py-2">3. ____________________________________________________________________________________</p>
              <p className="border-b border-dashed border-slate-300 py-2">4. ____________________________________________________________________________________</p>
              <p className="border-b border-dashed border-slate-300 py-2">5. ____________________________________________________________________________________</p>
              <p className="border-b border-dashed border-slate-300 py-2">6. ____________________________________________________________________________________</p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-black text-sm uppercase text-[#560e51] border-b border-[#560e51]">Part D & E · Peer Feedback Checklist & My Reflection (3 mins each)</h3>
            <div className="border p-3 rounded-lg bg-white text-xs space-y-1.5 font-semibold">
              <p>☐ Has title &nbsp;&nbsp;&nbsp; ☐ Target structure used &nbsp;&nbsp;&nbsp; ☐ 4+ sentences &nbsp;&nbsp;&nbsp; ☐ Clear description</p>
              <p>One thing I liked: _______________________________________________________________</p>
              <p className="pt-1">A listening tip: _____________________________ &nbsp;&nbsp;&nbsp; A writing tip: _____________________________</p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

