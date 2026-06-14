import React, { useState, useEffect, useRef } from "react";
import { Heart, Flame, Star, Volume2, Check, X, ChevronLeft, Crown, Lock } from "lucide-react";

/* ---------- Paleta (bandeira polaca + âmbar do Báltico) ---------- */
const C = {
  paper: "#FBF4E6",
  paper2: "#F3E8D0",
  ink: "#3A2A1F",
  sub: "#8A7A63",
  red: "#D7263D",
  redDark: "#A81729",
  amber: "#E8A33D",
  amberDark: "#C9821F",
  green: "#4C9A6A",
  greenDark: "#3B7A53",
  greenBg: "#E4F3E9",
  redBg: "#FBE3E6",
  white: "#FFFFFF",
  line: "#E7DAC0",
  locked: "#D8CDB8",
  lockedDark: "#BCB096",
};

const DISPLAY = "'Baloo 2', system-ui, sans-serif";
const BODY = "'Nunito', system-ui, sans-serif";

/* ---------- Conteúdo do curso ---------- */
const COURSE = [
  {
    id: "ola", title: "Cześć!", subtitle: "Saudações", emoji: "👋", color: C.red, colorDark: C.redDark,
    words: [
      { pl: "cześć", pt: "olá (informal)" },
      { pl: "dzień dobry", pt: "bom dia / olá (formal)" },
      { pl: "dziękuję", pt: "obrigada" },
      { pl: "proszę", pt: "por favor / de nada" },
      { pl: "tak", pt: "sim" },
      { pl: "nie", pt: "não" },
      { pl: "do widzenia", pt: "adeus" },
    ],
    phrases: [
      { pl: "dziękuję bardzo", pt: "muito obrigada" },
      { pl: "dzień dobry", pt: "bom dia" },
    ],
  },
  {
    id: "sou", title: "Jestem...", subtitle: "Apresentações", emoji: "🙋‍♀️", color: C.amber, colorDark: C.amberDark,
    words: [
      { pl: "jestem", pt: "eu sou / estou" },
      { pl: "miło mi", pt: "muito prazer" },
      { pl: "studentka", pt: "estudante (f)" },
      { pl: "Polska", pt: "Polónia" },
      { pl: "Portugalia", pt: "Portugal" },
      { pl: "imię", pt: "nome próprio" },
    ],
    phrases: [
      { pl: "mam na imię Ana", pt: "chamo-me Ana" },
      { pl: "jestem z Portugalii", pt: "sou de Portugal" },
    ],
  },
  {
    id: "frases", title: "Zwroty", subtitle: "Frases essenciais", emoji: "💬", color: C.green, colorDark: C.greenDark,
    words: [
      { pl: "przepraszam", pt: "desculpa / com licença" },
      { pl: "nie wiem", pt: "não sei" },
      { pl: "może", pt: "talvez" },
      { pl: "jasne", pt: "claro / combinado" },
      { pl: "dobrze", pt: "está bem / bem" },
      { pl: "oczywiście", pt: "claro que sim" },
    ],
    phrases: [
      { pl: "mówię trochę po polsku", pt: "falo um pouco de polaco" },
      { pl: "proszę powtórzyć", pt: "repita, por favor" },
    ],
  },
  {
    id: "cafe", title: "W kawiarni", subtitle: "No café", emoji: "☕", color: C.green, colorDark: C.greenDark,
    words: [
      { pl: "kawa", pt: "café" },
      { pl: "herbata", pt: "chá" },
      { pl: "woda", pt: "água" },
      { pl: "piwo", pt: "cerveja" },
      { pl: "chleb", pt: "pão" },
      { pl: "poproszę", pt: "queria (a pedir)" },
    ],
    phrases: [
      { pl: "poproszę kawę", pt: "queria um café" },
      { pl: "smacznego", pt: "bom apetite" },
    ],
  },
  {
    id: "comida", title: "Jedzenie", subtitle: "Comida", emoji: "🍎", color: C.red, colorDark: C.redDark,
    words: [
      { pl: "jabłko", pt: "maçã" },
      { pl: "ser", pt: "queijo" },
      { pl: "zupa", pt: "sopa" },
      { pl: "mięso", pt: "carne" },
      { pl: "ryż", pt: "arroz" },
      { pl: "jajko", pt: "ovo" },
    ],
    phrases: [
      { pl: "jestem głodna", pt: "tenho fome" },
      { pl: "poproszę menu", pt: "queria a ementa" },
    ],
  },
  {
    id: "restaurante", title: "Restauracja", subtitle: "No restaurante", emoji: "🍴", color: C.amber, colorDark: C.amberDark,
    words: [
      { pl: "stolik", pt: "mesa" },
      { pl: "kelner", pt: "empregado de mesa" },
      { pl: "rachunek", pt: "a conta" },
      { pl: "smaczne", pt: "saboroso" },
      { pl: "napój", pt: "bebida" },
      { pl: "na zdrowie", pt: "saúde! (brinde)" },
    ],
    phrases: [
      { pl: "poproszę rachunek", pt: "a conta, por favor" },
      { pl: "dla mnie woda", pt: "para mim, água" },
    ],
  },
  {
    id: "numeros", title: "Liczby", subtitle: "Números 0–10", emoji: "🔢", color: C.red, colorDark: C.redDark,
    words: [
      { pl: "zero", pt: "zero" },
      { pl: "jeden", pt: "um" },
      { pl: "dwa", pt: "dois" },
      { pl: "trzy", pt: "três" },
      { pl: "cztery", pt: "quatro" },
      { pl: "pięć", pt: "cinco" },
      { pl: "dziesięć", pt: "dez" },
    ],
    phrases: [
      { pl: "dwa piwa poproszę", pt: "queria duas cervejas" },
    ],
  },
  {
    id: "compras", title: "Zakupy", subtitle: "Compras", emoji: "🛒", color: C.amber, colorDark: C.amberDark,
    words: [
      { pl: "sklep", pt: "loja" },
      { pl: "pieniądze", pt: "dinheiro" },
      { pl: "złoty", pt: "zloti (moeda)" },
      { pl: "drogo", pt: "caro" },
      { pl: "tanio", pt: "barato" },
      { pl: "kasa", pt: "caixa" },
    ],
    phrases: [
      { pl: "ile to kosztuje", pt: "quanto custa" },
      { pl: "płacę kartą", pt: "pago com cartão" },
    ],
  },
  {
    id: "tempo", title: "Dni tygodnia", subtitle: "Dias da semana", emoji: "📅", color: C.green, colorDark: C.greenDark,
    words: [
      { pl: "poniedziałek", pt: "segunda-feira" },
      { pl: "wtorek", pt: "terça-feira" },
      { pl: "środa", pt: "quarta-feira" },
      { pl: "czwartek", pt: "quinta-feira" },
      { pl: "piątek", pt: "sexta-feira" },
      { pl: "sobota", pt: "sábado" },
      { pl: "niedziela", pt: "domingo" },
    ],
    phrases: [
      { pl: "do zobaczenia jutro", pt: "até amanhã" },
      { pl: "miłego dnia", pt: "tenha um bom dia" },
    ],
  },
  {
    id: "transporte", title: "Transport", subtitle: "Transportes", emoji: "🚌", color: C.red, colorDark: C.redDark,
    words: [
      { pl: "autobus", pt: "autocarro" },
      { pl: "tramwaj", pt: "elétrico" },
      { pl: "pociąg", pt: "comboio" },
      { pl: "bilet", pt: "bilhete" },
      { pl: "dworzec", pt: "estação" },
      { pl: "lotnisko", pt: "aeroporto" },
    ],
    phrases: [
      { pl: "poproszę bilet", pt: "queria um bilhete" },
      { pl: "gdzie jest przystanek", pt: "onde é a paragem" },
    ],
  },
  {
    id: "uni", title: "Uniwersytet", subtitle: "Na universidade", emoji: "🎓", color: C.amber, colorDark: C.amberDark,
    words: [
      { pl: "uniwersytet", pt: "universidade" },
      { pl: "wykład", pt: "aula / palestra" },
      { pl: "egzamin", pt: "exame" },
      { pl: "książka", pt: "livro" },
      { pl: "biblioteka", pt: "biblioteca" },
      { pl: "sala", pt: "sala" },
    ],
    phrases: [
      { pl: "mam egzamin", pt: "tenho exame" },
      { pl: "gdzie jest sala", pt: "onde é a sala" },
    ],
  },
  {
    id: "cidade", title: "W mieście", subtitle: "Pela cidade", emoji: "🧭", color: C.green, colorDark: C.greenDark,
    words: [
      { pl: "na lewo", pt: "à esquerda" },
      { pl: "na prawo", pt: "à direita" },
      { pl: "prosto", pt: "em frente" },
      { pl: "przystanek", pt: "paragem" },
      { pl: "toaleta", pt: "casa de banho" },
      { pl: "nie rozumiem", pt: "não percebo" },
    ],
    phrases: [
      { pl: "gdzie jest toaleta", pt: "onde é a casa de banho" },
      { pl: "mówisz po angielsku", pt: "falas inglês" },
    ],
  },
  {
    id: "pessoas", title: "Ludzie", subtitle: "Pessoas & família", emoji: "👪", color: C.red, colorDark: C.redDark,
    words: [
      { pl: "mama", pt: "mãe" },
      { pl: "tata", pt: "pai" },
      { pl: "przyjaciel", pt: "amigo" },
      { pl: "kobieta", pt: "mulher" },
      { pl: "mężczyzna", pt: "homem" },
      { pl: "dziecko", pt: "criança" },
    ],
    phrases: [
      { pl: "to mój przyjaciel", pt: "este é o meu amigo" },
      { pl: "jak się masz", pt: "como estás" },
    ],
  },
  {
    id: "emergencia", title: "Pomoc", subtitle: "Emergências & saúde", emoji: "🆘", color: C.amber, colorDark: C.amberDark,
    words: [
      { pl: "pomocy", pt: "socorro" },
      { pl: "lekarz", pt: "médico" },
      { pl: "apteka", pt: "farmácia" },
      { pl: "szpital", pt: "hospital" },
      { pl: "policja", pt: "polícia" },
      { pl: "boli", pt: "dói" },
    ],
    phrases: [
      { pl: "potrzebuję pomocy", pt: "preciso de ajuda" },
      { pl: "gdzie jest apteka", pt: "onde é a farmácia" },
    ],
  },
];

/* ---------- Utilidades ---------- */
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const sample = (arr, n) => shuffle(arr).slice(0, n);

function speak(text) {
  try {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "pl-PL";
    u.rate = 0.85;
    const voices = window.speechSynthesis.getVoices();
    const pl = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("pl"));
    if (pl) u.voice = pl;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

/* Gera a sequência de exercícios de uma lição */
function buildExercises(unit) {
  const w = unit.words;
  const ex = [];
  const distractorsPt = (correct) => sample(w.filter((x) => x.pt !== correct.pt).map((x) => x.pt), 3);
  const distractorsPl = (correct) => sample(w.filter((x) => x.pl !== correct.pl).map((x) => x.pl), 3);

  const choosePL2PT = (word) => ({
    type: "choose", dir: "pl2pt", word,
    question: `O que significa “${word.pl}”?`,
    options: shuffle([word.pt, ...distractorsPt(word)]),
    answer: word.pt,
  });
  const choosePT2PL = (word) => ({
    type: "choose", dir: "pt2pl", word,
    question: `Como se diz “${word.pt}” em polaco?`,
    options: shuffle([word.pl, ...distractorsPl(word)]),
    answer: word.pl,
  });
  const listen = (word) => ({
    type: "listen", word,
    options: shuffle([word.pl, ...distractorsPl(word)]),
    answer: word.pl,
  });

  w.slice(0, 2).forEach((word) => ex.push(choosePL2PT(word)));
  if (w[2]) ex.push(listen(w[2]));
  w.slice(2, 4).forEach((word) => ex.push(choosePT2PL(word)));
  w.slice(4).forEach((word) => ex.push(choosePL2PT(word)));
  ex.push({ type: "match", pairs: w.slice(0, Math.min(5, w.length)) });
  (unit.phrases || []).forEach((p) =>
    ex.push({
      type: "build", phrase: p,
      tokens: p.pl.split(" "),
      bank: shuffle(p.pl.split(" ")),
      question: `Constrói: “${p.pt}”`,
    })
  );
  return ex;
}

/* ---------- Armazenamento persistente ---------- */
const store = {
  async get(k) {
    try { const r = await window.storage.get(k); return r ? JSON.parse(r.value) : null; } catch (e) { return null; }
  },
  async set(k, v) {
    try { await window.storage.set(k, JSON.stringify(v)); } catch (e) {}
  },
};

/* ---------- Cegonha (mascote) ---------- */
function Cegonha({ size = 96, mood = "happy" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      {/* pernas vermelhas */}
      <rect x="42" y="68" width="3.5" height="22" rx="1.5" fill={C.red} />
      <rect x="55" y="68" width="3.5" height="22" rx="1.5" fill={C.red} />
      <path d="M42 90 h-7 M55.5 90 h7" stroke={C.red} strokeWidth="3.5" strokeLinecap="round" />
      {/* corpo */}
      <ellipse cx="50" cy="55" rx="22" ry="18" fill={C.white} stroke={C.line} strokeWidth="2" />
      {/* asa preta */}
      <path d="M58 48 q16 4 12 20 q-12 2 -16 -10 Z" fill={C.ink} opacity="0.85" />
      {/* pescoço + cabeça */}
      <path d="M40 44 q-4 -18 6 -24" stroke={C.white} strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx="47" cy="20" r="10" fill={C.white} stroke={C.line} strokeWidth="2" />
      {/* olho */}
      <circle cx="50" cy="18" r="2.2" fill={C.ink} />
      {/* bico vermelho-laranja comprido */}
      <path d="M56 19 l24 -3 l-24 7 Z" fill={C.amberDark} />
      {/* sorriso/bochecha */}
      {mood === "happy" && <path d="M44 24 q3 3 6 1" stroke={C.red} strokeWidth="1.6" fill="none" strokeLinecap="round" />}
    </svg>
  );
}

/* ---------- Ícone da app (logo) ---------- */
function LogoBadge({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-label="Polski">
      <defs>
        <linearGradient id="lbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E23148" /><stop offset="1" stopColor="#B5182F" />
        </linearGradient>
        <radialGradient id="lsun" cx="0.5" cy="0.40" r="0.62">
          <stop offset="0" stopColor="#F4C873" /><stop offset="1" stopColor="#E29A2E" />
        </radialGradient>
        <linearGradient id="lbeak" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F4912E" /><stop offset="1" stopColor="#E2622A" />
        </linearGradient>
      </defs>
      <rect x="16" y="16" width="480" height="480" rx="116" fill="url(#lbg)" />
      <circle cx="256" cy="232" r="142" fill="url(#lsun)" />
      <ellipse cx="244" cy="438" rx="86" ry="14" fill="#8E1325" opacity="0.35" />
      <path d="M224 352 L 220 420 M 262 352 L 266 420" stroke="#C2122A" strokeWidth="11" strokeLinecap="round" />
      <path d="M220 420 l-18 8 M220 420 l16 7 M266 420 l-16 7 M266 420 l18 8" stroke="#C2122A" strokeWidth="8" strokeLinecap="round" />
      <path d="M178 296 L 112 268 L 168 322 Z" fill="#FBF9F2" />
      <path d="M118 271 L 150 292 L 132 300 Z" fill="#2B3340" />
      <ellipse cx="244" cy="298" rx="84" ry="62" fill="#FBF9F2" />
      <path d="M192 286 C 252 268 312 286 318 332 C 280 350 224 346 196 328 C 184 314 184 298 192 286 Z" fill="#2B3340" />
      <path d="M206 290 C 252 278 296 292 304 322 C 274 332 234 330 212 318 Z" fill="#FBF9F2" />
      <path d="M286 272 C 302 224 308 198 324 176" stroke="#FBF9F2" strokeWidth="30" fill="none" strokeLinecap="round" />
      <circle cx="330" cy="166" r="33" fill="#FBF9F2" />
      <path d="M354 158 L 438 150 L 356 180 Z" fill="url(#lbeak)" />
      <circle cx="334" cy="155" r="5.5" fill="#2B1A12" />
    </svg>
  );
}

/* ---------- Botão tátil ---------- */
function Push({ children, onClick, disabled, bg, fg, border, style, full }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        fontFamily: DISPLAY, fontWeight: 800, fontSize: 16, letterSpacing: 0.3,
        color: disabled ? C.sub : fg || C.white,
        background: disabled ? C.paper2 : bg || C.red,
        border: "none",
        borderBottom: `4px solid ${disabled ? C.line : border || C.redDark}`,
        borderRadius: 16, padding: "14px 18px", cursor: disabled ? "default" : "pointer",
        width: full ? "100%" : "auto", transition: "transform .05s, filter .1s",
        textTransform: "uppercase", ...style,
      }}
      onMouseDown={(e) => !disabled && (e.currentTarget.style.transform = "translateY(2px)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "translateY(0)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      {children}
    </button>
  );
}

/* ---------- App ---------- */
export default function App() {
  const [screen, setScreen] = useState("home");
  const [progress, setProgress] = useState({ xp: 0, completed: {}, streak: 0, lastDay: null });
  const [loaded, setLoaded] = useState(false);

  // lição activa
  const [unit, setUnit] = useState(null);
  const [exercises, setExercises] = useState([]);
  const [idx, setIdx] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [lessonXp, setLessonXp] = useState(0);
  const [perfect, setPerfect] = useState(true);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;600;700;800;900&display=swap";
    document.head.appendChild(link);
    try { window.speechSynthesis && window.speechSynthesis.getVoices(); } catch (e) {}
  }, []);

  useEffect(() => {
    (async () => {
      const p = await store.get("polski_progress");
      if (p) setProgress(p);
      setLoaded(true);
    })();
  }, []);

  const save = (p) => { setProgress(p); store.set("polski_progress", p); };

  const isUnlocked = (i) => i === 0 || progress.completed[COURSE[i - 1].id];

  const startLesson = (u) => {
    setUnit(u);
    setExercises(buildExercises(u));
    setIdx(0);
    setHearts(5);
    setLessonXp(0);
    setPerfect(true);
    setScreen("lesson");
  };

  const onCorrect = () => setLessonXp((x) => x + 10);
  const onWrong = () => { setHearts((h) => h - 1); setPerfect(false); };

  const nextOrFinish = () => {
    if (idx + 1 < exercises.length) {
      setIdx(idx + 1);
    } else {
      finishLesson();
    }
  };

  const finishLesson = () => {
    const bonus = perfect ? 15 : 0;
    const earned = lessonXp + bonus;
    const today = new Date().toDateString();
    let streak = progress.streak || 0;
    if (progress.lastDay !== today) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      streak = progress.lastDay === y.toDateString() ? streak + 1 : 1;
    }
    if (streak === 0) streak = 1;
    const np = {
      ...progress,
      xp: (progress.xp || 0) + earned,
      completed: { ...progress.completed, [unit.id]: true },
      streak, lastDay: today,
    };
    save(np);
    setLessonXp(earned);
    setScreen("complete");
  };

  const outOfHearts = hearts <= 0;

  if (!loaded) {
    return (
      <div style={{ fontFamily: BODY, background: C.paper, minHeight: "100vh", display: "grid", placeItems: "center" }}>
        <Cegonha size={80} />
      </div>
    );
  }

  return (
    <div style={{ fontFamily: BODY, background: C.paper, minHeight: "100vh", color: C.ink }}>
      <div style={{ maxWidth: 440, margin: "0 auto", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        {screen === "home" && (
          <Home progress={progress} startLesson={startLesson} isUnlocked={isUnlocked} />
        )}
        {screen === "lesson" && !outOfHearts && (
          <Lesson
            unit={unit} exercises={exercises} idx={idx} hearts={hearts}
            onCorrect={onCorrect} onWrong={onWrong} next={nextOrFinish}
            quit={() => setScreen("home")}
          />
        )}
        {screen === "lesson" && outOfHearts && (
          <NoHearts unit={unit} retry={() => startLesson(unit)} home={() => setScreen("home")} />
        )}
        {screen === "complete" && (
          <Complete unit={unit} xp={lessonXp} streak={progress.streak} home={() => setScreen("home")} />
        )}
      </div>
    </div>
  );
}

/* ---------- Ecrã: Mapa ---------- */
function Home({ progress, startLesson, isUnlocked }) {
  const offsets = [0, 46, 70, 46, 0, -46, -70, -46];
  return (
    <>
      {/* topo de estatísticas */}
      <div style={{ position: "sticky", top: 0, zIndex: 5, background: C.paper, borderBottom: `2px solid ${C.line}`, padding: "14px 18px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <LogoBadge size={42} />
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 22, color: C.red, letterSpacing: 0.5 }}>
            Polski<span style={{ color: C.amber }}>!</span>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 14, alignItems: "center", fontFamily: DISPLAY, fontWeight: 700 }}>
            <Stat icon={<Flame size={20} color={C.amber} />} value={progress.streak || 0} />
            <Stat icon={<Star size={20} color={C.amberDark} fill={C.amber} />} value={progress.xp || 0} />
          </div>
        </div>
      </div>

      {/* faixa de boas-vindas */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "16px 18px 4px" }}>
        <Cegonha size={64} />
        <div>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 18 }}>Witaj! 👋</div>
          <div style={{ fontSize: 14, color: C.sub, lineHeight: 1.35 }}>
            5 meses até à Polónia. Uma lição por dia e chegas a falar!
          </div>
        </div>
      </div>

      {/* caminho de lições */}
      <div style={{ padding: "10px 0 40px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        {COURSE.map((u, i) => {
          const unlocked = isUnlocked(i);
          const done = progress.completed[u.id];
          const dx = offsets[i % offsets.length];
          return (
            <div key={u.id} style={{ transform: `translateX(${dx}px)`, display: "flex", flexDirection: "column", alignItems: "center", padding: "6px 0" }}>
              <button
                onClick={() => unlocked && startLesson(u)}
                disabled={!unlocked}
                title={u.subtitle}
                style={{
                  width: 80, height: 80, borderRadius: "50%", border: "none",
                  background: !unlocked ? C.locked : u.color,
                  borderBottom: `6px solid ${!unlocked ? C.lockedDark : u.colorDark}`,
                  cursor: unlocked ? "pointer" : "default",
                  display: "grid", placeItems: "center", position: "relative",
                  boxShadow: "0 4px 0 rgba(0,0,0,0.04)",
                }}
              >
                <span style={{ fontSize: 32, filter: unlocked ? "none" : "grayscale(1) opacity(.6)" }}>{u.emoji}</span>
                {!unlocked && (
                  <span style={{ position: "absolute", bottom: -2, right: -2, background: C.white, borderRadius: "50%", padding: 4, border: `2px solid ${C.line}` }}>
                    <Lock size={14} color={C.lockedDark} />
                  </span>
                )}
                {done && (
                  <span style={{ position: "absolute", top: -6, right: -6, background: C.amber, borderRadius: "50%", padding: 4, border: `2px solid ${C.white}` }}>
                    <Crown size={16} color={C.white} fill={C.white} />
                  </span>
                )}
              </button>
              <div style={{ marginTop: 8, textAlign: "center" }}>
                <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 16, color: unlocked ? C.ink : C.sub }}>{u.title}</div>
                <div style={{ fontSize: 12, color: C.sub }}>{u.subtitle}</div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Stat({ icon, value }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
      {icon}<span style={{ fontSize: 16 }}>{value}</span>
    </span>
  );
}

/* ---------- Ecrã: Lição ---------- */
function Lesson({ unit, exercises, idx, hearts, onCorrect, onWrong, next, quit }) {
  const ex = exercises[idx];
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  // build
  const [chosen, setChosen] = useState([]);
  // match
  const [leftSel, setLeftSel] = useState(null);
  const [matched, setMatched] = useState({});
  const [wrongPair, setWrongPair] = useState(null);

  useEffect(() => {
    setSelected(null); setChecked(false); setIsCorrect(false);
    setChosen([]); setLeftSel(null); setMatched({}); setWrongPair(null);
    if (ex && ex.type === "listen") setTimeout(() => speak(ex.answer), 350);
  }, [idx]);

  const progressPct = Math.round((idx / exercises.length) * 100);

  const commit = (correct) => {
    setChecked(true);
    setIsCorrect(correct);
    if (correct) onCorrect(); else onWrong();
  };

  const check = () => {
    if (ex.type === "choose" || ex.type === "listen") commit(selected === ex.answer);
    else if (ex.type === "build") commit(chosen.join(" ") === ex.tokens.join(" "));
  };

  /* MATCH é auto-validado */
  const handleRight = (rightPt, leftPl) => {
    if (!leftSel) return;
    if (leftSel === leftPl) {
      const m = { ...matched, [leftPl]: true };
      setMatched(m); setLeftSel(null);
      if (Object.keys(m).length === ex.pairs.length) {
        onCorrect(); setTimeout(next, 500);
      }
    } else {
      setWrongPair(rightPt); onWrong();
      setTimeout(() => { setWrongPair(null); setLeftSel(null); }, 600);
    }
  };

  const canCheck =
    (ex.type === "choose" || ex.type === "listen") ? selected != null :
    ex.type === "build" ? chosen.length === ex.tokens.length : false;

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* topo: sair, barra, vidas */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px" }}>
        <button onClick={quit} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <ChevronLeft size={28} color={C.sub} />
        </button>
        <div style={{ flex: 1, height: 14, background: C.paper2, borderRadius: 10, overflow: "hidden" }}>
          <div style={{ width: `${progressPct}%`, height: "100%", background: C.green, borderRadius: 10, transition: "width .3s" }} />
        </div>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontFamily: DISPLAY, fontWeight: 800, color: C.red }}>
          <Heart size={20} color={C.red} fill={C.red} />{hearts}
        </span>
      </div>

      <div style={{ flex: 1, padding: "8px 20px 20px" }}>
        {(ex.type === "choose" || ex.type === "listen") && (
          <>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 22, margin: "8px 0 4px" }}>
              {ex.type === "listen" ? "O que ouviste?" : ex.question}
            </h2>
            {ex.type === "listen" && (
              <button onClick={() => speak(ex.answer)}
                style={{ margin: "14px 0", display: "inline-flex", alignItems: "center", gap: 10, background: C.amber, color: C.white, border: "none", borderBottom: `4px solid ${C.amberDark}`, borderRadius: 16, padding: "16px 22px", cursor: "pointer", fontFamily: DISPLAY, fontWeight: 800 }}>
                <Volume2 size={26} /> Ouvir de novo
              </button>
            )}
            {ex.dir === "pl2pt" && (
              <button onClick={() => speak(ex.word.pl)}
                style={{ margin: "6px 0 4px", display: "inline-flex", alignItems: "center", gap: 8, background: "none", border: `2px solid ${C.line}`, borderRadius: 12, padding: "8px 12px", cursor: "pointer", color: C.sub, fontFamily: DISPLAY, fontWeight: 700 }}>
                <Volume2 size={18} /> {ex.word.pl}
              </button>
            )}

            <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
              {ex.options.map((opt) => {
                const sel = selected === opt;
                const showRight = checked && opt === ex.answer;
                const showWrong = checked && sel && opt !== ex.answer;
                return (
                  <button key={opt} disabled={checked}
                    onClick={() => { setSelected(opt); if (ex.type !== "listen" && ex.dir === "pt2pl") speak(opt); }}
                    style={{
                      textAlign: "left", padding: "16px 18px", borderRadius: 16, cursor: checked ? "default" : "pointer",
                      fontFamily: BODY, fontWeight: 700, fontSize: 17,
                      background: showRight ? C.greenBg : showWrong ? C.redBg : C.white,
                      color: showRight ? C.greenDark : showWrong ? C.redDark : C.ink,
                      border: `2px solid ${showRight ? C.green : showWrong ? C.red : sel ? C.amber : C.line}`,
                      borderBottom: `4px solid ${showRight ? C.green : showWrong ? C.red : sel ? C.amberDark : C.line}`,
                    }}>
                    {opt}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {ex.type === "build" && (
          <>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 22, margin: "8px 0 16px" }}>{ex.question}</h2>
            {/* linha de resposta */}
            <div style={{ minHeight: 58, borderBottom: `2px solid ${C.line}`, display: "flex", flexWrap: "wrap", gap: 8, paddingBottom: 10, marginBottom: 18 }}>
              {chosen.map((t, i) => (
                <button key={i} disabled={checked}
                  onClick={() => setChosen(chosen.filter((_, j) => j !== i))}
                  style={tile(C.white, C.line)}>{t}</button>
              ))}
            </div>
            {/* banco de palavras */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {ex.bank.map((t, i) => {
                const used = chosen.filter((c) => c === t).length >= ex.bank.filter((b) => b === t).length - 0 && false;
                const countUsed = chosen.filter((c) => c === t).length;
                const countBank = ex.bank.filter((b) => b === t).length;
                const disabled = checked || countUsed >= countBank;
                return (
                  <button key={i} disabled={disabled}
                    onClick={() => { setChosen([...chosen, t]); speak(t); }}
                    style={{ ...tile(C.paper, C.line), opacity: disabled && !checked ? 0.25 : 1 }}>
                    {t}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {ex.type === "match" && (
          <>
            <h2 style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 22, margin: "8px 0 16px" }}>Liga os pares</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ display: "grid", gap: 12 }}>
                {ex.pairs.map((p) => {
                  const done = matched[p.pl];
                  const sel = leftSel === p.pl;
                  return (
                    <button key={p.pl} disabled={done}
                      onClick={() => { setLeftSel(p.pl); speak(p.pl); }}
                      style={matchTile(done, sel, false)}>{p.pl}</button>
                  );
                })}
              </div>
              <div style={{ display: "grid", gap: 12 }}>
                {shuffleStable(ex.pairs.map((p) => p)).map((p) => {
                  const done = matched[p.pl];
                  const wrong = wrongPair === p.pt;
                  return (
                    <button key={p.pt} disabled={done}
                      onClick={() => handleRight(p.pt, p.pl)}
                      style={matchTile(done, false, wrong)}>{p.pt}</button>
                  );
                })}
              </div>
            </div>
            <p style={{ color: C.sub, fontSize: 13, marginTop: 16, textAlign: "center" }}>
              Toca numa palavra polaca e depois no significado.
            </p>
          </>
        )}
      </div>

      {/* rodapé de verificação */}
      {ex.type !== "match" && (
        <div style={{
          padding: "16px 20px 24px",
          background: checked ? (isCorrect ? C.greenBg : C.redBg) : C.paper,
          borderTop: `2px solid ${checked ? (isCorrect ? C.green : C.red) : C.line}`,
        }}>
          {checked && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span style={{ background: isCorrect ? C.green : C.red, borderRadius: "50%", padding: 6, display: "grid", placeItems: "center" }}>
                {isCorrect ? <Check size={20} color={C.white} /> : <X size={20} color={C.white} />}
              </span>
              <div style={{ fontFamily: DISPLAY, fontWeight: 800, color: isCorrect ? C.greenDark : C.redDark }}>
                {isCorrect ? "Świetnie! Boa!" : `Resposta: ${ex.answer}`}
              </div>
            </div>
          )}
          {!checked ? (
            <Push full disabled={!canCheck} onClick={check}
              bg={C.green} border={C.greenDark}>Verificar</Push>
          ) : (
            <Push full onClick={next}
              bg={isCorrect ? C.green : C.red} border={isCorrect ? C.greenDark : C.redDark}>Continuar</Push>
          )}
        </div>
      )}
    </div>
  );
}

const tile = (bg, border) => ({
  fontFamily: BODY, fontWeight: 700, fontSize: 16, color: C.ink,
  background: bg, border: `2px solid ${border}`, borderBottom: `4px solid ${border}`,
  borderRadius: 12, padding: "10px 14px", cursor: "pointer",
});
const matchTile = (done, sel, wrong) => ({
  fontFamily: BODY, fontWeight: 700, fontSize: 15,
  background: done ? C.greenBg : wrong ? C.redBg : sel ? "#FCEFD3" : C.white,
  color: done ? C.greenDark : C.ink,
  border: `2px solid ${done ? C.green : wrong ? C.red : sel ? C.amber : C.line}`,
  borderBottom: `4px solid ${done ? C.green : wrong ? C.red : sel ? C.amberDark : C.line}`,
  borderRadius: 12, padding: "14px 10px", cursor: done ? "default" : "pointer",
  opacity: done ? 0.55 : 1,
});

/* embaralha mas mantém estável durante o render do match */
let _matchCache = null, _matchKey = null;
function shuffleStable(pairs) {
  const key = pairs.map((p) => p.pl).join("|");
  if (_matchKey !== key) { _matchKey = key; _matchCache = shuffle(pairs); }
  return _matchCache;
}

/* ---------- Ecrã: sem vidas ---------- */
function NoHearts({ unit, retry, home }) {
  return (
    <div style={{ flex: 1, display: "grid", placeItems: "center", padding: 30, textAlign: "center" }}>
      <div>
        <div style={{ filter: "grayscale(.3)" }}><Cegonha size={110} mood="sad" /></div>
        <h2 style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 24, marginTop: 8 }}>Ficaste sem vidas!</h2>
        <p style={{ color: C.sub, maxWidth: 280, margin: "8px auto 22px" }}>
          Sem stress — os erros fazem parte. Tenta a lição “{unit.subtitle}” outra vez.
        </p>
        <div style={{ display: "grid", gap: 12, maxWidth: 280, margin: "0 auto" }}>
          <Push full onClick={retry} bg={C.red} border={C.redDark}>Tentar de novo</Push>
          <Push full onClick={home} bg={C.white} fg={C.sub} border={C.line}>Voltar ao mapa</Push>
        </div>
      </div>
    </div>
  );
}

/* ---------- Ecrã: lição completa ---------- */
function Complete({ unit, xp, streak, home }) {
  return (
    <div style={{ flex: 1, display: "grid", placeItems: "center", padding: 30, textAlign: "center" }}>
      <div>
        <Cegonha size={120} />
        <h2 style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 26, marginTop: 6, color: C.green }}>Brawo! 🎉</h2>
        <p style={{ color: C.sub, marginBottom: 22 }}>Completaste “{unit.subtitle}”.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 26 }}>
          <Badge label="XP ganho" value={`+${xp}`} color={C.amber} icon={<Star size={22} color={C.white} fill={C.white} />} />
          <Badge label="Streak" value={`${streak} 🔥`} color={C.red} icon={<Flame size={22} color={C.white} />} />
        </div>
        <div style={{ maxWidth: 280, margin: "0 auto" }}>
          <Push full onClick={home} bg={C.green} border={C.greenDark}>Continuar</Push>
        </div>
      </div>
    </div>
  );
}

function Badge({ label, value, color, icon }) {
  return (
    <div style={{ background: C.white, border: `2px solid ${C.line}`, borderRadius: 18, padding: "14px 18px", minWidth: 110 }}>
      <div style={{ background: color, width: 40, height: 40, borderRadius: "50%", display: "grid", placeItems: "center", margin: "0 auto 8px" }}>{icon}</div>
      <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 20 }}>{value}</div>
      <div style={{ fontSize: 12, color: C.sub }}>{label}</div>
    </div>
  );
}
