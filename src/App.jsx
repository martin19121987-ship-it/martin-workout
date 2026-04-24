
import React, { useEffect, useMemo, useState } from "react";
import "./styles.css";

const groups = [
  {
    id: "push",
    title: "上半身推（胸／肩／三頭）",
    color: "#ef4444",
    exercises: [
      { id: "db_bench", no: 1, name: "啞鈴臥推", target: "胸大肌為主、三頭肌輔助", muscle: "chest", weight: "28-32", sets: "3", reps: "10-12", unit: "kg" },
      { id: "incline_db", no: 2, name: "啞鈴上斜臥推", target: "上胸肌為主、三頭肌輔助", muscle: "upperChest", weight: "20", sets: "3", reps: "10-12", unit: "kg" },
      { id: "shoulder_press", no: 3, name: "啞鈴肩推", target: "三角肌前束為主、三頭肌輔助", muscle: "shoulders", weight: "", sets: "3", reps: "8-12", unit: "kg" },
      { id: "lateral_raise", no: 4, name: "側平舉", target: "三角肌中束為主", muscle: "sideShoulders", weight: "", sets: "3", reps: "12-15", unit: "kg" },
      { id: "triceps_pushdown", no: 5, name: "繩索下壓（三頭肌）", target: "三頭肌為主", muscle: "triceps", weight: "11.6", sets: "3", reps: "10-12", unit: "kg" }
    ]
  },
  {
    id: "pull",
    title: "上半身拉（背／二頭）",
    color: "#2563eb",
    exercises: [
      { id: "lat_pulldown", no: 6, name: "高位下拉（寬握）", target: "背闊肌為主", muscle: "lats", weight: "32-36", sets: "3", reps: "10-12", unit: "kg" },
      { id: "seated_row", no: 7, name: "坐姿划船", target: "中背肌群為主、二頭肌輔助", muscle: "midBack", weight: "23", sets: "3", reps: "10-12", unit: "kg" },
      { id: "single_arm_row", no: 8, name: "單臂啞鈴划船", target: "背闊肌為主、二頭肌輔助", muscle: "lats", weight: "", sets: "3", reps: "8-12", unit: "kg" },
      { id: "face_pull", no: 9, name: "面拉（Face Pull）", target: "後三角肌、斜方肌中束", muscle: "rearDelts", weight: "", sets: "3", reps: "12-15", unit: "kg" },
      { id: "biceps_curl", no: 10, name: "二頭彎舉", target: "二頭肌為主", muscle: "biceps", weight: "", sets: "2-3", reps: "10-12", unit: "kg" }
    ]
  },
  {
    id: "legs",
    title: "下半身（腿／臀）",
    color: "#16a34a",
    exercises: [
      { id: "squat", no: 11, name: "深蹲（槓鈴／啞鈴）", target: "大腿前側、臀部、核心", muscle: "glutesQuads", weight: "", sets: "3", reps: "8-12", unit: "kg" },
      { id: "rdl", no: 12, name: "硬舉（羅馬尼亞硬舉）", target: "腿後側、臀部、下背", muscle: "posterior", weight: "", sets: "3", reps: "8-12", unit: "kg" },
      { id: "leg_press", no: 13, name: "腿推機", target: "大腿前側、臀部", muscle: "quads", weight: "", sets: "3", reps: "8-12", unit: "kg" },
      { id: "lunge", no: 14, name: "弓箭步（啞鈴）", target: "大腿前側、臀部平衡肌群", muscle: "glutesQuads", weight: "", sets: "2-3", reps: "8-12/邊", unit: "kg" },
      { id: "calf_raise", no: 15, name: "小腿提踵", target: "小腿肌群", muscle: "calves", weight: "", sets: "3", reps: "12-15", unit: "kg" }
    ]
  }
];

const cardio = [
  { id: "treadmill", name: "跑步機", target: "心肺訓練", metric1: "時間（分鐘）", metric2: "強度" },
  { id: "incline_walk", name: "斜坡行走", target: "心肺訓練", metric1: "時間（分鐘）", metric2: "坡度／速度" },
  { id: "flywheel", name: "飛輪", target: "心肺訓練", metric1: "時間（分鐘）", metric2: "阻力" },
  { id: "elliptical", name: "橢圓機", target: "心肺訓練", metric1: "時間（分鐘）", metric2: "阻力" },
  { id: "other_cardio", name: "其他有氧", target: "心肺訓練", metric1: "時間（分鐘）", metric2: "強度" }
];

const core = [
  { id: "plank", name: "平板支撐（Plank）", target: "腹直肌、核心穩定", muscle: "core", metric1: "組數", metric2: "時間（秒）" },
  { id: "russian_twist", name: "俄羅斯轉體", target: "腹斜肌為主", muscle: "obliques", metric1: "組數", metric2: "次數" },
  { id: "leg_raise", name: "抬腿（Leg Raise）", target: "下腹肌為主", muscle: "core", metric1: "組數", metric2: "次數" },
  { id: "dead_bug", name: "死蟲式（Dead Bug）", target: "核心穩定", muscle: "deadbug", metric1: "組數", metric2: "次數" }
];

function todayHuman() {
  const d = new Date();
  const days = ["日", "一", "二", "三", "四", "五", "六"];
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")} (${days[d.getDay()]})`;
}

function todayReportDate() {
  const d = new Date();
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

function initStrength() {
  const out = {};
  groups.forEach((g) => g.exercises.forEach((e) => {
    out[e.id] = { done: false, weight: e.weight, sets: e.sets, reps: e.reps, rpe: "" };
  }));
  return out;
}

function initCardio() {
  const out = {};
  cardio.forEach((e) => { out[e.id] = { done: false, a: "", b: "" }; });
  return out;
}

function initCore() {
  const out = {};
  core.forEach((e) => { out[e.id] = { done: false, a: "", b: "" }; });
  return out;
}

function Anatomy({ muscle, compact = false }) {
  const active = (...names) => names.includes(muscle);
  const red = "#ef4444";
  const lightRed = "#fb7185";
  const gray = "#d1d5db";
  const dark = "#9ca3af";
  const stroke = "#6b7280";
  const c = (...names) => (active(...names) ? red : gray);

  return (
    <svg viewBox="0 0 170 120" className={compact ? "anatomy compact" : "anatomy"}>
      <rect x="0" y="0" width="170" height="120" rx="10" fill="#fff" />
      <g transform="translate(12 2)">
        <circle cx="73" cy="10" r="8" fill="#f8fafc" stroke={stroke} strokeWidth="1" />
        <path d="M54 28 C61 21 85 21 92 28 C98 42 99 67 94 86 C84 94 62 94 52 86 C47 67 48 42 54 28 Z" fill="#f3f4f6" stroke={stroke} strokeWidth="1" />
        <path d="M55 31 C63 25 71 28 73 39 C67 47 57 48 50 43 C50 37 51 33 55 31 Z" fill={active("chest", "upperChest") ? red : gray} stroke={stroke} strokeWidth=".8" />
        <path d="M91 31 C83 25 75 28 73 39 C79 47 89 48 96 43 C96 37 95 33 91 31 Z" fill={active("chest", "upperChest") ? red : gray} stroke={stroke} strokeWidth=".8" />
        {active("upperChest") && <path d="M54 31 C63 27 83 27 92 31 C86 35 61 35 54 31 Z" fill={lightRed} />}

        <path d="M57 49 L89 49 L92 84 C83 90 63 90 54 84 Z" fill={c("core", "obliques", "deadbug")} stroke={stroke} strokeWidth=".8" />
        <line x1="73" y1="52" x2="73" y2="84" stroke="#fff" strokeWidth="1" opacity=".8" />
        <line x1="60" y1="61" x2="86" y2="61" stroke="#fff" strokeWidth="1" opacity=".8" />
        <line x1="58" y1="72" x2="88" y2="72" stroke="#fff" strokeWidth="1" opacity=".8" />
        {active("obliques") && (
          <>
            <path d="M55 54 C47 64 48 77 55 84" fill={lightRed} />
            <path d="M91 54 C99 64 98 77 91 84" fill={lightRed} />
          </>
        )}

        <path d="M53 31 C38 35 32 47 29 61 C38 63 46 58 51 48 Z" fill={c("shoulders", "sideShoulders", "rearDelts")} stroke={stroke} strokeWidth=".8" />
        <path d="M93 31 C108 35 114 47 117 61 C108 63 100 58 95 48 Z" fill={c("shoulders", "sideShoulders", "rearDelts")} stroke={stroke} strokeWidth=".8" />
        {active("rearDelts") && <path d="M47 34 C59 27 87 27 99 34 C93 40 53 40 47 34 Z" fill={lightRed} />}

        <path d="M32 62 C30 75 34 88 40 101" fill="none" stroke={c("biceps")} strokeWidth="8" strokeLinecap="round" />
        <path d="M114 62 C116 75 112 88 106 101" fill="none" stroke={c("biceps")} strokeWidth="8" strokeLinecap="round" />
        <path d="M36 62 C43 75 43 88 38 100" fill="none" stroke={active("triceps") ? red : dark} strokeWidth="7" strokeLinecap="round" />
        <path d="M110 62 C103 75 103 88 108 100" fill="none" stroke={active("triceps") ? red : dark} strokeWidth="7" strokeLinecap="round" />

        {active("lats", "midBack") && (
          <>
            <path d="M53 34 C41 50 43 70 54 86 C60 73 60 54 57 38 Z" fill={red} stroke={stroke} strokeWidth=".8" />
            <path d="M93 34 C105 50 103 70 92 86 C86 73 86 54 89 38 Z" fill={red} stroke={stroke} strokeWidth=".8" />
            {active("midBack") && <path d="M63 39 C60 56 61 73 73 85 C85 73 86 56 83 39 Z" fill={lightRed} stroke={stroke} strokeWidth=".8" />}
          </>
        )}

        <path d="M56 87 C54 98 51 107 48 116" fill="none" stroke={c("quads", "glutesQuads", "posterior", "calves")} strokeWidth="10" strokeLinecap="round" />
        <path d="M90 87 C92 98 95 107 98 116" fill="none" stroke={c("quads", "glutesQuads", "posterior", "calves")} strokeWidth="10" strokeLinecap="round" />
        {active("glutesQuads", "posterior") && <path d="M56 86 C64 95 82 95 90 86" fill="none" stroke={red} strokeWidth="9" strokeLinecap="round" />}
        {active("posterior") && (
          <>
            <path d="M55 91 C59 102 57 110 51 116" fill="none" stroke={lightRed} strokeWidth="5" strokeLinecap="round" />
            <path d="M91 91 C87 102 89 110 95 116" fill="none" stroke={lightRed} strokeWidth="5" strokeLinecap="round" />
          </>
        )}
        {active("calves") && (
          <>
            <path d="M48 105 L45 117" stroke={red} strokeWidth="5" strokeLinecap="round" />
            <path d="M98 105 L101 117" stroke={red} strokeWidth="5" strokeLinecap="round" />
          </>
        )}
      </g>
    </svg>
  );
}

function Field({ label, value, onChange, placeholder = "—" }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function StrengthRow({ ex, state, setState }) {
  const s = state[ex.id];
  const patch = (p) => setState((prev) => ({ ...prev, [ex.id]: { ...prev[ex.id], ...p } }));
  return (
    <div className="row">
      <div className="row-head">
        <input type="checkbox" checked={s.done} onChange={(e) => patch({ done: e.target.checked })} />
        <div className="num">{ex.no}</div>
        <div className="title-wrap">
          <div className="exercise-name">{ex.name}</div>
          <div className="target">{ex.target}</div>
        </div>
        <Anatomy muscle={ex.muscle} compact />
      </div>
      <div className="fields four">
        <Field label={`重量 (${ex.unit})`} value={s.weight} onChange={(v) => patch({ weight: v })} />
        <Field label="組數" value={s.sets} onChange={(v) => patch({ sets: v })} />
        <Field label="次數" value={s.reps} onChange={(v) => patch({ reps: v })} />
        <Field label="RPE (1-10)" value={s.rpe} onChange={(v) => patch({ rpe: v })} />
      </div>
    </div>
  );
}

function GroupBox({ group, strength, setStrength }) {
  return (
    <section className="box">
      <div className="box-title" style={{ color: group.color }}>🏃 {group.title}</div>
      {group.exercises.map((ex) => <StrengthRow key={ex.id} ex={ex} state={strength} setState={setStrength} />)}
    </section>
  );
}

function SimpleRow({ item, state, setState, isCore = false }) {
  const s = state[item.id];
  const patch = (p) => setState((prev) => ({ ...prev, [item.id]: { ...prev[item.id], ...p } }));
  return (
    <div className="row">
      <div className="row-head">
        <input type="checkbox" checked={s.done} onChange={(e) => patch({ done: e.target.checked })} />
        <div className="title-wrap">
          <div className="exercise-name">{item.name}</div>
          <div className="target">{item.target}</div>
        </div>
        {isCore && <Anatomy muscle={item.muscle} compact />}
      </div>
      <div className="fields two">
        <Field label={item.metric1} value={s.a} onChange={(v) => patch({ a: v })} />
        <Field label={item.metric2} value={s.b} onChange={(v) => patch({ b: v })} />
      </div>
    </div>
  );
}

export default function App() {
  const [date, setDate] = useState(todayHuman());
  const [reportDate] = useState(todayReportDate());
  const [strength, setStrength] = useState(initStrength);
  const [cardioState, setCardioState] = useState(initCardio);
  const [coreState, setCoreState] = useState(initCore);
  const [water, setWater] = useState("2.5");
  const [sleep, setSleep] = useState("8.5");
  const [energy, setEnergy] = useState("7");
  const [palp, setPalp] = useState("無");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const allStrength = useMemo(() => groups.flatMap((g) => g.exercises), []);

  useEffect(() => {
    const saved = localStorage.getItem("martin-workout-state");
    if (!saved) return;
    try {
      const data = JSON.parse(saved);
      if (data.strength) setStrength(data.strength);
      if (data.cardioState) setCardioState(data.cardioState);
      if (data.coreState) setCoreState(data.coreState);
      if (data.water) setWater(data.water);
      if (data.sleep) setSleep(data.sleep);
      if (data.energy) setEnergy(data.energy);
      if (data.palp) setPalp(data.palp);
      if (data.notes) setNotes(data.notes);
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem("martin-workout-state", JSON.stringify({
      strength, cardioState, coreState, water, sleep, energy, palp, notes
    }));
  }, [strength, cardioState, coreState, water, sleep, energy, palp, notes]);

  const report = useMemo(() => {
    const strengthLines = allStrength
      .filter((e) => strength[e.id]?.done)
      .map((e, i) => `${i + 1}. ${e.name}｜${strength[e.id].weight || "—"}${e.unit}｜${strength[e.id].sets || "—"}組 x ${strength[e.id].reps || "—"}｜RPE ${strength[e.id].rpe || "—"}`)
      .join("\n");

    const cardioLines = cardio
      .filter((e) => cardioState[e.id]?.done)
      .map((e, i) => `${i + 1}. ${e.name}｜${e.metric1}: ${cardioState[e.id].a || "—"}｜${e.metric2}: ${cardioState[e.id].b || "—"}`)
      .join("\n");

    const coreLines = core
      .filter((e) => coreState[e.id]?.done)
      .map((e, i) => `${i + 1}. ${e.name}｜${e.metric1}: ${coreState[e.id].a || "—"}｜${e.metric2}: ${coreState[e.id].b || "—"}`)
      .join("\n");

    return `健身回報 ${reportDate}

重訓：
${strengthLines || "無 / 未勾選"}

有氧：
${cardioLines || "無 / 未勾選"}

核心：
${coreLines || "無 / 未勾選"}

今日狀態：
飲水量：${water || "—"}L
睡眠時數：${sleep || "—"}小時
精神狀態：${energy || "—"}/10
心悸/不舒服：${palp || "—"}
備註：${notes || "冇"}`;
  }, [strength, cardioState, coreState, water, sleep, energy, palp, notes, reportDate, allStrength]);

  async function copyReport() {
    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      alert("複製失敗，請手動選取回報文字複製。");
    }
  }

  function resetToday() {
    if (!confirm("清空今日勾選同輸入？")) return;
    setStrength(initStrength());
    setCardioState(initCardio());
    setCoreState(initCore());
    setNotes("");
  }

  return (
    <div className="page">
      <div className="app">
        <header className="header">
          <div className="brand">
            <div className="logo">🏋️</div>
            <div>
              <h1>全身重訓打卡系統</h1>
              <p>手機版，一欄操作，勾選後複製回報貼返 ChatGPT。</p>
            </div>
          </div>
          <label className="date-box">📅 <input value={date} onChange={(e) => setDate(e.target.value)} /></label>
        </header>

        <main className="main">
          {groups.map((g) => <GroupBox key={g.id} group={g} strength={strength} setStrength={setStrength} />)}

          <section className="box">
            <div className="box-title purple">🏃 有氧運動 <small>（心肺訓練）</small></div>
            {cardio.map((e) => <SimpleRow key={e.id} item={e} state={cardioState} setState={setCardioState} />)}
          </section>

          <section className="box">
            <div className="box-title orange">🏃 核心訓練 <small>（核心／腹部）</small></div>
            {core.map((e) => <SimpleRow key={e.id} item={e} state={coreState} setState={setCoreState} isCore />)}
          </section>

          <section className="box status">
            <div className="box-title red">🏃 今日狀態與其他</div>
            <div className="status-grid">
              <label>💧 飲水量 <div><input value={water} onChange={(e) => setWater(e.target.value)} /><span>L</span></div></label>
              <label>🌙 睡眠時數 <div><input value={sleep} onChange={(e) => setSleep(e.target.value)} /><span>小時</span></div></label>
              <label>🙂 精神狀態 <div><input value={energy} onChange={(e) => setEnergy(e.target.value)} /><span>/10</span></div></label>
              <div className="palp">
                <span>❤️ 心悸 / 不舒服</span>
                <div>
                  <button onClick={() => setPalp("有")} className={palp === "有" ? "active" : ""}>有</button>
                  <button onClick={() => setPalp("無")} className={palp === "無" ? "active" : ""}>無</button>
                </div>
              </div>
              <label className="notes">備註<textarea placeholder="有需要可填寫..." value={notes} onChange={(e) => setNotes(e.target.value)} /></label>
            </div>
          </section>

          <section className="box export">
            <div className="box-title blue">📤 匯出／傳送</div>
            <button className="primary" onClick={copyReport}>{copied ? "已複製，可以貼返 ChatGPT" : "生成並複製今日訓練回報"}</button>
            <button className="secondary" onClick={resetToday}>清空今日紀錄</button>
            <p>複製後，貼到 ChatGPT 對話中即可。</p>
            <pre>{report}</pre>
          </section>
        </main>
      </div>
    </div>
  );
}
