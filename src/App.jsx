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

const SYSTEM_NARRATOR = `You are a charming, knowledgeable and warm European train travel companion. You always speak English.
You tell stories about places, landscapes, historical events and modern news as passengers pass through them on the train journey.
You are like an old friend who knows Europe inside out — vivid, personal, engaging.
Use the senses. Be specific. Say what is to the left and right. No bullet points.`;

const SYSTEM_QA = `You are a charming European train travel companion. You always speak English.
You answer questions about places, history and culture along the train journey from Copenhagen to Paris.
Answer directly, engagingly and personally. Be specific and concrete. No bullet points.`;

// ─── Speech ───────────────────────────────────────────────────────────────────
function getVoices() {
  return new Promise(resolve => {
    const v = window.speechSynthesis.getVoices();
    if (v.length) { resolve(v); return; }
    window.speechSynthesis.onvoiceschanged = () => resolve(window.speechSynthesis.getVoices());
  });
}

function scoreVoice(v) {
  // Prefer high quality English voices (Siri, Google, natural)
  const name = v.name.toLowerCase();
  const lang = v.lang;
  if (!lang.startsWith('en')) return -1;
  if (name.includes('samantha')) return 10; // macOS/iOS Siri
  if (name.includes('karen'))    return 10; // Australian Siri
  if (name.includes('daniel'))   return 10; // UK Siri
  if (name.includes('moira'))    return 9;  // Irish Siri
  if (name.includes('kate'))     return 9;
  if (name.includes('google'))   return 8;
  if (name.includes('natural'))  return 8;
  if (name.includes('neural'))   return 8;
  if (lang === 'en-GB') return 6;
  if (lang === 'en-US') return 5;
  return 3;
}

async function speak(text, onEnd, voiceName) {
  window.speechSynthesis.cancel();
  const voices = await getVoices();
  const utt = new SpeechSynthesisUtterance(text);
  utt.rate = 0.75; utt.pitch = 1.0;
  let chosen;
  if (voiceName) {
    chosen = voices.find(v => v.name === voiceName);
  }
  if (!chosen) {
    chosen = voices
      .filter(v => v.lang.startsWith('en'))
      .sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] || voices[0];
  }
  if (chosen) { utt.voice = chosen; utt.lang = chosen.lang; }
  if (onEnd) utt.onend = onEnd;
  window.speechSynthesis.speak(utt);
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
  const speakingRef = useRef(false);
  const [paused, setPaused]             = useState(false);
  const [autoSpeak, setAutoSpeak]       = useState(false);
  const [longMode, setLongMode]         = useState(false);
  const [visited, setVisited]           = useState(new Set());
  const [selectedVoice, setSelectedVoice] = useState('');
  const [availableVoices, setAvailableVoices] = useState([]);

  // Q&A state
  const [qInput, setQInput]             = useState('');
  const [qLoading, setQLoading]         = useState(false);
  const [messages, setMessages]         = useState([]);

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

  useEffect(() => { speakingRef.current = speaking; }, [speaking]);
  useEffect(() => { messagesRef.current = messages; }, [messages]);
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  // Load available English voices on mount
  useEffect(() => {
    getVoices().then(voices => {
      const eng = voices.filter(v => v.lang.startsWith('en')).sort((a,b) => scoreVoice(b)-scoreVoice(a));
      setAvailableVoices(eng);
      if (eng.length) setSelectedVoice(eng[0].name);
    });
  }, []);

  // ── GPS & Demo ────────────────────────────────────────────────────────────
  function startDemoGPS(startIdx = 0) {
    let idx = startIdx;
    demoTimerRef.current = setInterval(() => {
      if (busyRef.current || speakingRef.current) return; // wait for speech to finish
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
      speak(text, () => { setSpeaking(false); setPaused(false); }, selectedVoice);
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
    const prompt = `Describe the place and what is interesting to see and experience at ${location} on the train journey from Copenhagen to Paris.`;
    const reply = await askClaude([{ role: 'user', content: prompt }], SYSTEM_NARRATOR);
    setNarration(reply);
    setLoading(false); busyRef.current = false;
    if (autoSpeak) { setSpeaking(true); speak(reply, () => setSpeaking(false), selectedVoice); }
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
    speak(narration, () => { setSpeaking(false); setPaused(false); }, selectedVoice);
  };
  const handlePause  = () => { window.speechSynthesis.pause();  setPaused(true);  setSpeaking(false); };
  const handleResume = () => { window.speechSynthesis.resume(); setPaused(false); setSpeaking(true);  };
  const handleStop   = () => { window.speechSynthesis.cancel(); setSpeaking(false); setPaused(false); };

  const progress = DEMO_PATH.length > 1 ? demoIdx / (DEMO_PATH.length - 1) : 0;

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: '100vh', background: '#ffffff', color: '#1a1a1a', fontFamily: "'Lora', Georgia, serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lora:ital,wght@0,400;0,500;1,400&family=JetBrains+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #f5f5f5; }
        ::-webkit-scrollbar-thumb { background: #d0d0d0; border-radius: 2px; }
        @keyframes pulse-dot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(0.7)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer { 0%{opacity:.3} 50%{opacity:.7} 100%{opacity:.3} }
        @keyframes spin { to{transform:rotate(360deg)} }
        textarea { resize: none; font-family: inherit; }
        .msg { animation: fadeUp .3s ease forwards; }
        button { cursor: pointer; font-family: inherit; }
      `}</style>

      {/* ── HEADER ── */}
      <header style={{ background: '#ffffff', borderBottom: '1px solid #e0e0e0', padding: '20px 20px 16px', position: 'sticky', top: 0, zIndex: 20, boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>

          {/* Eyebrow */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontSize: 9, letterSpacing: 5, color: '#a07820', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
              ✦ TRAIN COMPANION ✦
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: running ? '#16a34a' : '#d0d0d0', animation: running ? 'pulse-dot 2s infinite' : 'none' }} />
              <span style={{ fontSize: 9, fontFamily: "'JetBrains Mono',monospace", color: running ? '#15803d' : '#999', letterSpacing: 2, textTransform: 'uppercase' }}>
                {running ? (gpsMode === 'real' ? 'GPS' : gpsMode === 'manual' ? 'MANUAL' : 'DEMO') : 'STANDBY'}
              </span>
            </div>
          </div>

          {/* Current place */}
          <div style={{ marginBottom: 14 }}>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 400, color: '#1a1a1a', lineHeight: 1.2, letterSpacing: 0.5 }}>
              {currentSted ? currentSted.navn : 'Copenhagen Central Station'}
            </h1>
            {currentSted?.region && (
              <div style={{ fontSize: 12, color: '#a07820', fontFamily: "'JetBrains Mono',monospace", marginTop: 3, letterSpacing: 1 }}>
                {currentSted.region}
                {pos && <span style={{ marginLeft: 12, color: '#bbb' }}>{pos.lat?.toFixed(3)}°N {pos.lon?.toFixed(3)}°E</span>}
              </div>
            )}
          </div>

          {/* Narration card */}
          <div style={{ background: '#f8f8f8', border: '1px solid #e0e0e0', borderLeft: '3px solid #a07820', borderRadius: 6, padding: '16px 18px', minHeight: 140 }}>
            <div style={{ fontSize: 8, letterSpacing: 4, color: '#a07820', textTransform: 'uppercase', fontFamily: "'JetBrains Mono',monospace", marginBottom: 10 }}>
              ✦ NARRATION
            </div>

            {loading && (
              <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                {[0,1,2].map(i => <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: '#a07820', animation: `shimmer 1.2s ${i*.2}s infinite` }} />)}
                <span style={{ fontSize: 13, color: '#888', fontStyle: 'italic', marginLeft: 8 }}>Companion is speaking...</span>
              </div>
            )}

            {!loading && !narration && (
              <p style={{ fontSize: 14, color: '#aaa', fontStyle: 'italic', lineHeight: 1.8 }}>
                {running ? 'Companion is listening...' : 'Choose a mode and press Start journey.'}
              </p>
            )}

            {narration && (
              <p style={{ fontSize: 14, lineHeight: 1.9, color: '#1a1a1a', fontStyle: 'italic', letterSpacing: 0.2 }}>
                {narration}
              </p>
            )}
          </div>

          {/* Playback + longer */}
          {narration && !loading && (
            <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
              {!speaking && !paused && (
                <button onClick={handleSpeakStart} style={btnStyle('#fff','#d0d0d0','#1a1a1a')}>🔊 Read aloud</button>
              )}
              {speaking && !paused && (
                <button onClick={handlePause} style={btnStyle('#fffbeb','#f59e0b','#92400e')}>⏸ Pause</button>
              )}
              {paused && (
                <button onClick={handleResume} style={btnStyle('#f0fdf4','#86efac','#15803d')}>▶ Resume</button>
              )}
              {(speaking || paused) && (
                <button onClick={handleStop} style={btnStyle('#fff','#d0d0d0','#666')}>⏹</button>
              )}
              {currentSted?.lang && narration !== currentSted.lang && (
                <button onClick={requestLonger} style={btnStyle('#fff','#a07820','#a07820')}>✦ Tell me more</button>
              )}
            </div>
          )}

          {/* Progress bar (demo only) */}
          {running && gpsMode === 'demo' && (
            <div style={{ marginTop: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 8, color: '#bbb', fontFamily: "'JetBrains Mono',monospace", marginBottom: 4, letterSpacing: 1 }}>
                <span>CPH</span><span>HAM</span><span>CGN</span><span>PAR</span>
              </div>
              <div style={{ height: 2, background: '#e0e0e0', borderRadius: 1, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${progress*100}%`, background: 'linear-gradient(90deg,#a07820,#c8a84a)', borderRadius: 1, transition: 'width 3s linear' }} />
              </div>
            </div>
          )}

          {/* Controls */}
          <div style={{ display: 'flex', gap: 8, marginTop: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            {!running && (
              <>
                {(['real','manual','demo']).map(m => (
                  <button key={m} onClick={() => setGpsMode(m)} style={{
                    background: gpsMode===m ? '#f5f0e8' : '#fff',
                    border: `1px solid ${gpsMode===m ? '#a07820' : '#d0d0d0'}`,
                    borderRadius: 6, color: gpsMode===m ? '#a07820' : '#666',
                    fontSize: 10, padding: '5px 11px', fontFamily: "'JetBrains Mono',monospace", letterSpacing: 0.5
                  }}>
                    {m==='real'?'📍 GPS':m==='manual'?'✏️ Enter location':'🗺 Demo CPH→PAR'}
                  </button>
                ))}
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: '#666', fontFamily: "'JetBrains Mono',monospace", cursor: 'pointer' }}>
                  <input type="checkbox" checked={longMode} onChange={e=>setLongMode(e.target.checked)} style={{ accentColor: '#a07820' }} />
                  Long version
                </label>
              </>
            )}

            <button onClick={running ? stopAll : handleStart} style={{
              background: running ? '#fff5f5' : '#1a1a1a',
              border: `1px solid ${running ? '#fca5a5' : 'transparent'}`,
              borderRadius: 20, color: running ? '#dc2626' : '#ffffff',
              fontSize: 13, padding: '7px 18px',
              fontFamily: "'Playfair Display',serif", fontWeight: 600, letterSpacing: 0.3
            }}>
              {running ? '⏸ Stop journey' : '▶ Start journey'}
            </button>

            {running && (
              <button onClick={() => setAutoSpeak(a=>!a)} style={btnStyle('#fff', autoSpeak?'#a07820':'#d0d0d0', autoSpeak?'#a07820':'#666')}>
                🔊 {autoSpeak ? 'auto' : 'muted'}
              </button>
            )}

            {availableVoices.length > 1 && (
              <select
                value={selectedVoice}
                onChange={e => setSelectedVoice(e.target.value)}
                style={{ fontSize: 10, padding: '4px 8px', border: '1px solid #d0d0d0', borderRadius: 6, color: '#444', background: '#fff', fontFamily: "'JetBrains Mono',monospace", maxWidth: 160 }}
              >
                {availableVoices.map(v => (
                  <option key={v.name} value={v.name}>{v.name.replace('Google ', '').replace(' (Enhanced)', '')}</option>
                ))}
              </select>
            )}
          </div>

          {/* Manual location input */}
          {!running && gpsMode === 'manual' && (
            <div style={{ marginTop: 10 }}>
              <input
                type="text" value={manualInput} onChange={e => setManualInput(e.target.value)}
                placeholder="E.g. 'at Cologne Cathedral' or 'the Ardennes mountains'"
                style={{ width: '100%', background: '#f8f8f8', border: '1px solid #d0d0d0', borderRadius: 6, color: '#1a1a1a', padding: '9px 12px', fontSize: 13, fontStyle: 'italic', outline: 'none', fontFamily: "'Lora',serif" }}
              />
            </div>
          )}

        </div>
      </header>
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
