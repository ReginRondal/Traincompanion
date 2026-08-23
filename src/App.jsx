import { useState, useRef, useEffect } from "react";
import STEDER from "./steder.js";

// ─── Geo helpers ──────────────────────────────────────────────────────────────
function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function findNearestSted(lat, lon, visited) {
  let best = null, bestDist = Infinity;
  for (const s of STEDER) {
    if (visited.has(s.id)) continue;
    const d = haversine(lat, lon, s.lat, s.lon);
    if (d < s.triggerKm && d < bestDist) { best = s; bestDist = d; }
  }
  return best;
}

function bearingLabel(b) {
  return ["N","NØ","Ø","SØ","S","SV","V","NV"][Math.round(((b%360)+360)%360/45)%8];
}

// ─── Claude API ───────────────────────────────────────────────────────────────
async function askClaude(messages, system) {
  const res = await fetch('/api/claude', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 1000, system, messages }),
  });
  const data = await res.json();
  return data.content?.map(b => b.text || '').join('') || '';
}

const SYSTEM_NARRATOR = `Du er en charmerende, vidende og varm europæisk togrejsekammerat. Du taler altid dansk.
Du fortæller om steder, landskaber, historiske begivenheder og moderne nyheder som passagererne passerer på togrejsen.
Du er som en gammel ven der kender Europa ud og ind — levende, personlig, engagerende.
Brug sanser. Vær konkret. Angiv hvad der er til venstre og højre. Ingen punktlister.`;

const SYSTEM_QA = `Du er en charmerende europæisk togrejsekammerat. Du taler altid dansk.
Du svarer på spørgsmål om steder, historie og kultur langs togrejsen fra København til Paris.
Svar direkte, engageret og personligt. Vær specifik og konkret. Ingen punktlister.`;

// ─── Speech ───────────────────────────────────────────────────────────────────
function getVoices() {
  return new Promise(resolve => {
    const v = window.speechSynthesis.getVoices();
    if (v.length) { resolve(v); return; }
    window.speechSynthesis.onvoiceschanged = () => resolve(window.speechSynthesis.getVoices());
  });
}
async function speak(text, onEnd) {
  window.speechSynthesis.cancel();
  const voices = await getVoices();
  const utt = new SpeechSynthesisUtterance(text);
  utt.rate = 0.92; utt.pitch = 1.0;
  const v = voices.find(v => v.lang.startsWith('da')) || voices.find(v => v.lang.startsWith('en-GB')) || voices.find(v => v.lang.startsWith('en')) || voices[0];
  if (v) { utt.voice = v; utt.lang = v.lang; }
  if (onEnd) utt.onend = onEnd;
  window.speechSynthesis.speak(utt);
}

// ─── Typewriter ───────────────────────────────────────────────────────────────
function useTypewriter(text, active) {
  const [displayed, setDisplayed] = useState('');
  const tiRef = useRef(null);
  useEffect(() => {
    if (!active || !text) { setDisplayed(''); return; }
    clearInterval(tiRef.current);
    setDisplayed('');
    let i = 0;
    tiRef.current = setInterval(() => {
      i++; setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(tiRef.current);
    }, 22);
    return () => clearInterval(tiRef.current);
  }, [text, active]);
  return displayed;
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  // GPS state
  const [gpsMode, setGpsMode]         = useState('demo');   // 'demo' | 'real' | 'manual'
  const [running, setRunning]         = useState(false);
  const [pos, setPos]                 = useState({ lat: 55.6726, lon: 12.5648, heading: 90 });
  const [demoIdx, setDemoIdx]         = useState(0);
  const [manualInput, setManualInput] = useState('');

  // Narration state
  const [currentSted, setCurrentSted]   = useState(null);
  const [narration, setNarration]       = useState('');
  const [loading, setLoading]           = useState(false);
  const [speaking, setSpeaking]         = useState(false);
  const [paused, setPaused]             = useState(false);
  const [autoSpeak, setAutoSpeak]       = useState(false);
  const [longMode, setLongMode]         = useState(false);
  const [visited, setVisited]           = useState(new Set());

  // Q&A state
  const [qInput, setQInput]             = useState('');
  const [qLoading, setQLoading]         = useState(false);
  const [messages, setMessages]         = useState([]);

  const displayed  = useTypewriter(narration, running);
  const runningRef = useRef(false);
  const busyRef    = useRef(false);
  const posRef     = useRef(pos);
  const messagesRef= useRef([]);
  const watchIdRef = useRef(null);
  const demoTimerRef = useRef(null);
  const chatEndRef = useRef(null);

  // Demo waypoints (simplified path of the real route)
  const DEMO_PATH = [
    { lat:55.6726, lon:12.5648, heading:270 }, // København
    { lat:55.6415, lon:12.0803, heading:250 }, // Roskilde
    { lat:55.4444, lon:11.7896, heading:240 }, // Ringsted
    { lat:55.3419, lon:10.9969, heading:260 }, // Storebælt
    { lat:55.3126, lon:10.7896, heading:270 }, // Nyborg
    { lat:55.4038, lon:10.4024, heading:260 }, // Odense
    { lat:55.5037, lon: 9.7562, heading:280 }, // Lillebælt
    { lat:55.5637, lon: 9.7537, heading:200 }, // Fredericia
    { lat:55.7126, lon: 9.5342, heading:220 }, // Vejle
    { lat:55.4904, lon: 9.4721, heading:200 }, // Kolding
    { lat:55.2426, lon: 9.4898, heading:185 }, // Sønderjylland
    { lat:55.0447, lon: 9.4153, heading:180 }, // Aabenraa
    { lat:54.8282, lon: 9.3574, heading:175 }, // Padborg
    { lat:54.7833, lon: 9.4333, heading:185 }, // Flensburg
    { lat:54.5226, lon: 9.5563, heading:200 }, // Schleswig
    { lat:54.3126, lon: 9.7234, heading:210 }, // Kiel-kanal
    { lat:54.0714, lon: 9.9834, heading:200 }, // Neumünster
    { lat:53.5530, lon:10.0022, heading:195 }, // Hamburg
    { lat:53.1000, lon:10.1000, heading:185 }, // Lüneburger Heide
    { lat:52.3759, lon: 9.7320, heading:200 }, // Hannover
    { lat:51.9607, lon: 7.6261, heading:210 }, // Münster
    { lat:51.5136, lon: 7.4653, heading:215 }, // Dortmund
    { lat:51.4818, lon: 7.0450, heading:220 }, // Essen
    { lat:51.4344, lon: 6.7623, heading:225 }, // Duisburg
    { lat:51.2217, lon: 6.7762, heading:215 }, // Düsseldorf
    { lat:50.9413, lon: 6.9583, heading:220 }, // Köln
    { lat:50.7374, lon: 7.0982, heading:215 }, // Bonn
    { lat:50.7753, lon: 6.0839, heading:240 }, // Aachen
    { lat:50.6326, lon: 5.5797, heading:235 }, // Liège
    { lat:50.4924, lon: 5.8626, heading:230 }, // Spa
    { lat:50.0025, lon: 5.7206, heading:225 }, // Bastogne
    { lat:50.4660, lon: 4.8674, heading:240 }, // Namur
    { lat:49.8748, lon: 4.1582, heading:235 }, // BE/FR grænse
    { lat:49.5638, lon: 3.6248, heading:240 }, // Laon
    { lat:49.2583, lon: 4.0317, heading:230 }, // Reims
    { lat:49.0400, lon: 3.9597, heading:225 }, // Épernay
    { lat:48.9500, lon: 3.5000, heading:230 }, // Marne
    { lat:48.9600, lon: 2.8800, heading:235 }, // Meaux
    { lat:48.9100, lon: 2.4000, heading:240 }, // Seine-St-Denis
    { lat:48.8867, lon: 2.3431, heading:240 }, // Montmartre
    { lat:48.8809, lon: 2.3553, heading:240 }, // Paris Nord
  ];

  useEffect(() => { posRef.current = pos; }, [pos]);
  useEffect(() => { messagesRef.current = messages; }, [messages]);
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  // ── GPS & Demo ────────────────────────────────────────────────────────────
  function startDemoGPS(startIdx = 0) {
    let idx = startIdx;
    demoTimerRef.current = setInterval(() => {
      if (busyRef.current) return;
      idx = Math.min(idx + 1, DEMO_PATH.length - 1);
      setDemoIdx(idx);
      setPos(DEMO_PATH[idx]);
      posRef.current = DEMO_PATH[idx];
      if (idx >= DEMO_PATH.length - 1) stopAll();
    }, 4000);
  }

  function startRealGPS() {
    if (!navigator.geolocation) { setGpsMode('demo'); startDemoGPS(); return; }
    watchIdRef.current = navigator.geolocation.watchPosition(
      p => {
        const { latitude: lat, longitude: lon, heading } = p.coords;
        const newPos = { lat, lon, heading: heading ?? 0 };
        setPos(newPos); posRef.current = newPos;
        const sted = findNearestSted(lat, lon, visited);
        if (sted && !busyRef.current) doNarrate(sted, longMode ? sted.lang : sted.kort);
      },
      () => { setGpsMode('demo'); startDemoGPS(); },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 3000 }
    );
  }

  // ── Narration ────────────────────────────────────────────────────────────
  async function doNarrate(sted, text) {
    if (busyRef.current || !runningRef.current) return;
    busyRef.current = true;
    setLoading(true);
    setCurrentSted(sted);
    setNarration(text);
    setLoading(false);
    busyRef.current = false;
    setVisited(v => new Set([...v, sted.id]));
    if (autoSpeak) {
      setSpeaking(true); setPaused(false);
      speak(text, () => { setSpeaking(false); setPaused(false); });
    }
  }

  // Demo: check proximity as demoIdx changes
  useEffect(() => {
    if (!running || gpsMode !== 'demo') return;
    const p = DEMO_PATH[demoIdx];
    if (!p) return;
    const sted = findNearestSted(p.lat, p.lon, visited);
    if (sted) doNarrate(sted, longMode ? sted.lang : sted.kort);
  }, [demoIdx, running]);

  // ── Controls ──────────────────────────────────────────────────────────────
  function handleStart() {
    runningRef.current = true;
    setRunning(true);
    setVisited(new Set());
    setNarration('');
    setMessages([]);
    if (gpsMode === 'real') {
      startRealGPS();
    } else if (gpsMode === 'manual' && manualInput.trim()) {
      setCurrentSted({ navn: manualInput.trim(), region: '' });
      doNarrateManual(manualInput.trim());
    } else {
      setDemoIdx(0);
      setPos(DEMO_PATH[0]);
      startDemoGPS(0);
      // Trigger first narration
      const first = STEDER[0];
      if (first) doNarrate(first, longMode ? first.lang : first.kort);
    }
  }

  async function doNarrateManual(location) {
    if (busyRef.current) return;
    busyRef.current = true;
    setLoading(true);
    const prompt = `Beskriv stedet og hvad der er interessant at se og opleve ved ${location} på togrejsen fra København til Paris.`;
    const reply = await askClaude([{ role: 'user', content: prompt }], SYSTEM_NARRATOR);
    setNarration(reply);
    setLoading(false); busyRef.current = false;
    if (autoSpeak) { setSpeaking(true); speak(reply, () => setSpeaking(false)); }
  }

  function stopAll() {
    runningRef.current = false; busyRef.current = false;
    clearInterval(demoTimerRef.current);
    if (watchIdRef.current) { navigator.geolocation.clearWatch(watchIdRef.current); watchIdRef.current = null; }
    window.speechSynthesis.cancel();
    setRunning(false); setSpeaking(false); setPaused(false);
    setNarration(''); setCurrentSted(null);
  }

  // ── Q&A ───────────────────────────────────────────────────────────────────
  async function sendQuestion() {
    if (!qInput.trim() || qLoading) return;
    const q = qInput.trim(); setQInput('');
    const userMsg = { role: 'user', content: q };
    setMessages(prev => [...prev, userMsg]);
    setQLoading(true);
    const locationCtx = currentSted
      ? `Vi befinder os nu ved ${currentSted.navn}${currentSted.region ? ' (' + currentSted.region + ')' : ''} på togrejsen fra København til Paris.`
      : 'Vi er på togrejsen fra København til Paris.';
    const hist = [...messagesRef.current, userMsg].slice(-8).map(m => ({ role: m.role, content: m.content }));
    const withCtx = [{ role: 'user', content: `${locationCtx}\n\n${hist[0].content}` }, ...hist.slice(1)];
    const reply = await askClaude(withCtx, SYSTEM_QA);
    setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    setQLoading(false);
  }

  async function requestLonger() {
    if (!currentSted || busyRef.current) return;
    const text = currentSted.lang;
    setNarration(text);
    if (autoSpeak) { setSpeaking(true); speak(text, () => setSpeaking(false)); }
  }

  const handleSpeakStart = () => {
    if (!narration) return;
    setSpeaking(true); setPaused(false);
    speak(narration, () => { setSpeaking(false); setPaused(false); });
  };
  const handlePause  = () => { window.speechSynthesis.pause();  setPaused(true);  setSpeaking(false); };
  const handleResume = () => { window.speechSynthesis.resume(); setPaused(false); setSpeaking(true);  };
  const handleStop   = () => { window.speechSynthesis.cancel(); setSpeaking(false); setPaused(false); };

  const progress = DEMO_PATH.length > 1 ? demoIdx / (DEMO_PATH.length - 1) : 0;

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: '100vh', background: '#0f0d0a', color: '#e8dcc8', fontFamily: "'Lora', Georgia, serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lora:ital,wght@0,400;0,500;1,400&family=JetBrains+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0f0d0a; }
        ::-webkit-scrollbar-thumb { background: #3a2e20; border-radius: 2px; }
        @keyframes pulse-dot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(0.7)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer { 0%{opacity:.3} 50%{opacity:.7} 100%{opacity:.3} }
        @keyframes spin { to{transform:rotate(360deg)} }
        textarea { resize: none; font-family: inherit; }
        .msg { animation: fadeUp .3s ease forwards; }
        button { cursor: pointer; font-family: inherit; }
      `}</style>

      {/* ── HEADER ── */}
      <header style={{ background: 'linear-gradient(180deg,#1a1208 0%,#0f0d0a 100%)', borderBottom: '1px solid #3a2e1a', padding: '20px 20px 16px', position: 'sticky', top: 0, zIndex: 20, boxShadow: '0 2px 20px rgba(0,0,0,.6)' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>

          {/* Eyebrow */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontSize: 9, letterSpacing: 5, color: '#8a6a30', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
              ✦ TOGKAMMERAT ✦
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: running ? '#c8a84a' : '#3a2e1a', animation: running ? 'pulse-dot 2s infinite' : 'none' }} />
              <span style={{ fontSize: 9, fontFamily: "'JetBrains Mono',monospace", color: running ? '#c8a84a' : '#3a2e1a', letterSpacing: 2, textTransform: 'uppercase' }}>
                {running ? (gpsMode === 'real' ? 'GPS' : gpsMode === 'manual' ? 'MANUEL' : 'DEMO') : 'STANDBY'}
              </span>
            </div>
          </div>

          {/* Current place */}
          <div style={{ marginBottom: 14 }}>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 400, color: '#e8dcc8', lineHeight: 1.2, letterSpacing: 0.5 }}>
              {currentSted ? currentSted.navn : 'København H'}
            </h1>
            {currentSted?.region && (
              <div style={{ fontSize: 12, color: '#8a6a30', fontFamily: "'JetBrains Mono',monospace", marginTop: 3, letterSpacing: 1 }}>
                {currentSted.region}
                {pos && <span style={{ marginLeft: 12, color: '#3a2e1a' }}>{pos.lat?.toFixed(3)}°N {pos.lon?.toFixed(3)}°Ø</span>}
              </div>
            )}
          </div>

          {/* Narration card */}
          <div style={{ background: '#1a1208', border: '1px solid #3a2e1a', borderLeft: '3px solid #8a6a30', borderRadius: 4, padding: '16px 18px', minHeight: 140, position: 'relative' }}>
            <div style={{ fontSize: 8, letterSpacing: 4, color: '#3a2e1a', textTransform: 'uppercase', fontFamily: "'JetBrains Mono',monospace", marginBottom: 10 }}>
              ✦ FORTÆLLING
            </div>

            {loading && (
              <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                {[0,1,2].map(i => <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: '#8a6a30', animation: `shimmer 1.2s ${i*.2}s infinite` }} />)}
                <span style={{ fontSize: 13, color: '#5a4a2a', fontStyle: 'italic', marginLeft: 8 }}>Kammerat fortæller...</span>
              </div>
            )}

            {!loading && !narration && (
              <p style={{ fontSize: 14, color: '#3a2e1a', fontStyle: 'italic', lineHeight: 1.8 }}>
                {running ? 'Kammerat lytter til rejsen...' : 'Vælg tilstand og tryk Start rejse.'}
              </p>
            )}

            {displayed && (
              <p style={{ fontSize: 14, lineHeight: 1.9, color: '#c8b898', fontStyle: 'italic', letterSpacing: 0.2 }}>
                {displayed}
                <span style={{ color: '#8a6a30', animation: 'pulse-dot 1s infinite' }}>│</span>
              </p>
            )}
          </div>

          {/* Playback + longer */}
          {narration && !loading && (
            <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
              {!speaking && !paused && (
                <button onClick={handleSpeakStart} style={btnStyle('#1e1a10','#3a2e1a','#c8a84a')}>🔊 Oplæs</button>
              )}
              {speaking && !paused && (
                <button onClick={handlePause} style={btnStyle('#1e1400','#c8a84a44','#c8a84a')}>⏸ Pause</button>
              )}
              {paused && (
                <button onClick={handleResume} style={btnStyle('#0e1a0e','#4a8a3a44','#6ab85a')}>▶ Fortsæt</button>
              )}
              {(speaking || paused) && (
                <button onClick={handleStop} style={btnStyle('#1a1208','#3a2e1a','#5a4a2a')}>⏹</button>
              )}
              {currentSted?.lang && narration !== currentSted.lang && (
                <button onClick={requestLonger} style={btnStyle('#1a1208','#3a2e1a','#8a6a30')}>✦ Fortæl mere</button>
              )}
            </div>
          )}

          {/* Progress bar (demo only) */}
          {running && gpsMode === 'demo' && (
            <div style={{ marginTop: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 8, color: '#3a2e1a', fontFamily: "'JetBrains Mono',monospace", marginBottom: 4, letterSpacing: 1 }}>
                <span>KBH</span><span>HAM</span><span>KLN</span><span>PAR</span>
              </div>
              <div style={{ height: 2, background: '#1a1208', borderRadius: 1, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${progress*100}%`, background: 'linear-gradient(90deg,#5a3a10,#c8a84a)', borderRadius: 1, transition: 'width 3s linear' }} />
              </div>
            </div>
          )}

          {/* Controls */}
          <div style={{ display: 'flex', gap: 8, marginTop: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            {!running && (
              <>
                {/* Mode selector */}
                {(['real','manual','demo']).map(m => (
                  <button key={m} onClick={() => setGpsMode(m)} style={{
                    ...btnStyle('#1a1208', gpsMode===m ? '#8a6a3044' : '#1a1208', gpsMode===m ? '#c8a84a' : '#3a2e1a'),
                    border: `1px solid ${gpsMode===m ? '#8a6a30' : '#2a2010'}`,
                    fontSize: 10, padding: '4px 10px'
                  }}>
                    {m==='real'?'📍 GPS':m==='manual'?'✏️ Skriv sted':'🗺 Demo KBH→PAR'}
                  </button>
                ))}
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: '#5a4a2a', fontFamily: "'JetBrains Mono',monospace", cursor: 'pointer' }}>
                  <input type="checkbox" checked={longMode} onChange={e=>setLongMode(e.target.checked)} style={{ accentColor: '#8a6a30' }} />
                  Lang version
                </label>
              </>
            )}

            <button onClick={running ? stopAll : handleStart} style={{
              background: running ? '#1a1000' : 'linear-gradient(135deg,#6a4a10,#c8a84a)',
              border: `1px solid ${running ? '#c8a84a55' : 'transparent'}`,
              borderRadius: 20, color: running ? '#c8a84a' : '#0f0d0a',
              fontSize: 13, padding: '7px 18px',
              fontFamily: "'Playfair Display',serif", fontWeight: 600, letterSpacing: 0.3
            }}>
              {running ? '⏸ Stop rejse' : '▶ Start rejse'}
            </button>

            {running && (
              <button onClick={() => setAutoSpeak(a=>!a)} style={btnStyle('#1a1208', autoSpeak?'#8a6a3044':'#2a2010', autoSpeak?'#c8a84a':'#3a2e1a')}>
                🔊 {autoSpeak ? 'auto' : 'muted'}
              </button>
            )}
          </div>

          {/* Manual location input */}
          {!running && gpsMode === 'manual' && (
            <div style={{ marginTop: 10 }}>
              <input
                type="text" value={manualInput} onChange={e => setManualInput(e.target.value)}
                placeholder="F.eks. 'ved Kölner Dom' eller 'Ardennerbjergene'"
                style={{ width: '100%', background: '#1a1208', border: '1px solid #3a2e1a', borderRadius: 6, color: '#c8b898', padding: '9px 12px', fontSize: 13, fontStyle: 'italic', outline: 'none', fontFamily: "'Lora',serif" }}
              />
            </div>
          )}

        </div>
      </header>

      {/* ── CONTENT ── */}
      <main style={{ maxWidth: 600, margin: '0 auto', padding: '20px 20px 40px' }}>

        {/* Previous narrations */}
        {messages.filter(m=>m.role!=='user'&&m.role!=='assistant').length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 9, letterSpacing: 4, color: '#3a2e1a', textTransform: 'uppercase', fontFamily: "'JetBrains Mono',monospace", marginBottom: 12 }}>TIDLIGERE STEDER</div>
          </div>
        )}

        {/* Q&A */}
        <div>
          <div style={{ fontSize: 9, letterSpacing: 4, color: '#3a2e1a', textTransform: 'uppercase', fontFamily: "'JetBrains Mono',monospace", marginBottom: 16 }}>
            ✦ STIL ET SPØRGSMÅL
          </div>

          {/* Messages */}
          {messages.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
              {messages.map((m, i) => (
                <div key={i} className="msg" style={{ display: 'flex', justifyContent: m.role==='user' ? 'flex-end' : 'flex-start' }}>
                  {m.role === 'assistant' ? (
                    <div style={{ maxWidth: '90%', background: '#1a1208', border: '1px solid #2a2010', borderLeft: '2px solid #5a3a10', borderRadius: '2px 10px 10px 10px', padding: '12px 14px' }}>
                      <div style={{ fontSize: 8, letterSpacing: 3, color: '#5a3a10', fontFamily: "'JetBrains Mono',monospace", marginBottom: 6 }}>KAMMERAT</div>
                      <p style={{ fontSize: 13.5, lineHeight: 1.85, color: '#c8b898', fontStyle: 'italic' }}>{m.content}</p>
                    </div>
                  ) : (
                    <div style={{ maxWidth: '80%', background: '#1a1000', border: '1px solid #3a2800', borderRadius: '10px 2px 10px 10px', padding: '10px 14px' }}>
                      <p style={{ fontSize: 13.5, lineHeight: 1.8, color: '#8a6a30' }}>{m.content}</p>
                    </div>
                  )}
                </div>
              ))}
              {qLoading && (
                <div style={{ display: 'flex', gap: 5, padding: '4px 0' }}>
                  {[0,1,2].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: '#5a3a10', animation: `shimmer 1.2s ${i*.2}s infinite` }} />)}
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          )}

          {/* Input */}
          <div style={{ background: '#1a1208', border: '1px solid #2a2010', borderRadius: 8, padding: '12px 14px' }}>
            <textarea
              value={qInput}
              onChange={e => setQInput(e.target.value)}
              onKeyDown={e => { if (e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendQuestion();} }}
              placeholder="Spørg om hvad du ser, hvad der skete her, hvad du bør besøge..."
              rows={2}
              style={{ width:'100%', background:'none', border:'none', color:'#c8b898', fontSize:14, fontStyle:'italic', outline:'none', lineHeight:1.7, maxHeight:100, overflowY:'auto' }}
              onInput={e=>{e.target.style.height='auto';e.target.style.height=Math.min(e.target.scrollHeight,100)+'px';}}
            />
            <div style={{ marginTop: 10 }}>
              <button
                onClick={sendQuestion}
                disabled={!qInput.trim() || qLoading}
                style={{
                  width: '100%', padding: '11px',
                  background: !qInput.trim()||qLoading ? '#1a1208' : 'linear-gradient(135deg,#5a3a10,#c8a84a)',
                  border: `1px solid ${!qInput.trim()||qLoading ? '#2a2010' : 'transparent'}`,
                  borderRadius: 6, color: !qInput.trim()||qLoading ? '#3a2e1a' : '#0f0d0a',
                  fontFamily: "'Playfair Display',serif", fontSize: 14, fontWeight: 600,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  transition: 'all .2s'
                }}
              >
                {qLoading
                  ? <><div style={{ width:12,height:12,border:'2px solid #3a2e1a',borderTopColor:'#5a4a2a',borderRadius:'50%',animation:'spin .7s linear infinite' }} /> Tænker...</>
                  : 'Send spørgsmål →'}
              </button>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

function btnStyle(bg, border, color) {
  return {
    background: bg, border: `1px solid ${border}`, borderRadius: 6,
    color: color, fontSize: 11, padding: '5px 12px',
    fontFamily: "'JetBrains Mono',monospace", letterSpacing: 0.5,
    transition: 'all .2s'
  };
}
