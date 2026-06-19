import { useState, useEffect } from "react";

const ROLES = [
  {
    id: "strategist",
    emoji: "🧭",
    title: "นักยุทธศาสตร์",
    subtitle: "The Strategist",
    color: "#4F46E5",
    bg: "#EEF2FF",
    desc: "วางแผน กำหนดทิศทาง และมองเห็นภาพรวมที่คนอื่นมองไม่เห็น",
    power: "มองเห็นอนาคต",
    weakness: "บางทีลืมรายละเอียดเล็กน้อย",
    superpower: "📍 วาง Roadmap ได้ใน 10 นาที",
  },
  {
    id: "connector",
    emoji: "🤝",
    title: "นักสร้างสัมพันธ์",
    subtitle: "The Connector",
    color: "#0891B2",
    bg: "#ECFEFF",
    desc: "เชื่อมคนเข้าหากัน สร้าง Network และทำให้ทุกคนรู้สึกมีคุณค่า",
    power: "รู้จักคนทุกแผนก",
    weakness: "บางทีใจดีจนรับงานมากเกินไป",
    superpower: "📞 โทรหาคนที่ใช่ได้ทันที",
  },
  {
    id: "storyteller",
    emoji: "✍️",
    title: "นักเล่าเรื่อง",
    subtitle: "The Storyteller",
    color: "#D97706",
    bg: "#FFFBEB",
    desc: "เปลี่ยนข้อมูลที่น่าเบื่อให้กลายเป็นเรื่องราวที่คนอยากฟัง",
    power: "เขียนได้ทุกโทน",
    weakness: "Deadline มาทีไรหัวใจสั่น",
    superpower: "🖊️ Draft Email ที่คนอยากอ่านใน 5 นาที",
  },
  {
    id: "analyst",
    emoji: "📊",
    title: "นักวิเคราะห์",
    subtitle: "The Analyst",
    color: "#059669",
    bg: "#ECFDF5",
    desc: "ขุดข้อมูล ตีความตัวเลข และหา Insight ที่ซ่อนอยู่ในทุกที่",
    power: "ไม่เชื่อสิ่งใดโดยไม่มีข้อมูล",
    weakness: "Analysis Paralysis เป็นครั้งคราว",
    superpower: "🔍 หา Pattern จากข้อมูลได้ภายในนาที",
  },
  {
    id: "energizer",
    emoji: "⚡",
    title: "พลังงานของทีม",
    subtitle: "The Energizer",
    color: "#DC2626",
    bg: "#FEF2F2",
    desc: "ทำให้บรรยากาศในทีมมีชีวิต ดึงพลังงานบวกออกมาในทุกสถานการณ์",
    power: "Meeting ที่คุณเข้าไม่มีวันน่าเบื่อ",
    weakness: "ชอบพูดเกินเวลาที่กำหนด",
    superpower: "🎉 เปลี่ยน Mood ทีมได้ใน 30 วินาที",
  },
  {
    id: "guardian",
    emoji: "🛡️",
    title: "ผู้พิทักษ์คุณภาพ",
    subtitle: "The Guardian",
    color: "#7C3AED",
    bg: "#F5F3FF",
    desc: "ดูแลให้ทุกงานออกมาถูกต้อง ครบถ้วน และมีมาตรฐานสูงสุด",
    power: "ไม่มีงานผิดพลาดผ่านมือ",
    weakness: "Perfectionist ระดับสูง",
    superpower: "✅ Proofread แล้วผิดพลาดเป็นศูนย์",
  },
];

const SCENARIOS = [
  {
    q: "งานด่วนเข้ามากลางดึก ทีมจะทำอะไร?",
    answers: [
      { text: "ประชุม Emergency วางแผนทันที", role: "strategist" },
      { text: "โทรตามทีมที่เกี่ยวข้องเลย", role: "connector" },
      { text: "เขียน Brief สรุปสถานการณ์ก่อน", role: "storyteller" },
      { text: "ดูข้อมูลว่าปัญหาอยู่ที่ไหน", role: "analyst" },
    ],
  },
  {
    q: "Presentation พรุ่งนี้ คุณโฟกัสที่ไหน?",
    answers: [
      { text: "Structure และ Flow ของเรื่อง", role: "strategist" },
      { text: "ทำให้ Audience รู้สึก Connect", role: "connector" },
      { text: "เรื่องเล่าที่น่าจดจำ", role: "storyteller" },
      { text: "ตัวเลขและ Data ที่แม่นยำ", role: "analyst" },
    ],
  },
  {
    q: "ทีมเครียดก่อน Deadline ใหญ่ คุณทำอะไร?",
    answers: [
      { text: "แบ่ง Task ใหม่ให้ชัดขึ้น", role: "strategist" },
      { text: "คุยกับทุกคนว่าต้องการอะไร", role: "connector" },
      { text: "เขียนสรุปว่าเหลืออะไรบ้าง", role: "storyteller" },
      { text: "ตรวจสอบ Progress ทุก Task", role: "guardian" },
    ],
  },
  {
    q: "Meeting น่าเบื่อ คุณทำอะไร?",
    answers: [
      { text: "เสนอ Agenda ใหม่ที่กระชับกว่า", role: "strategist" },
      { text: "ถามคนที่เงียบว่าคิดอะไรอยู่", role: "connector" },
      { text: "เล่าเรื่องตัวอย่างให้มีชีวิต", role: "storyteller" },
      { text: "แซวให้ทุกคนหัวเราะ", role: "energizer" },
    ],
  },
  {
    q: "ส่งงานไปแล้ว 2 วัน ไม่มีใครตอบกลับ คุณทำอะไร?",
    answers: [
      { text: "วางแผน Follow-up ใหม่ให้ชัดเจนกว่าเดิม", role: "strategist" },
      { text: "Follow-up ตรง ๆ เพราะเงียบไม่ได้แปลว่าจบงาน", role: "connector" },
      { text: "เขียนข้อความใหม่ให้เข้าใจง่ายและตอบง่ายขึ้น", role: "storyteller" },
      { text: "เช็คให้ครบว่าทุกอย่างที่ส่งไปถูกต้องและสมบูรณ์", role: "guardian" },
    ],
  },
];

const TEAM_COMBOS = [
  {
    roles: ["strategist", "storyteller"],
    name: "⚔️ คู่ที่โลกต้องการ",
    desc: "วางแผนเก่ง + เล่าเรื่องเก่ง = ทีมที่ชนะใจทุกคน",
  },
  {
    roles: ["analyst", "connector"],
    name: "🔬 Insight Meets People",
    desc: "ข้อมูลแม่น + คนเก่ง = ตัดสินใจได้เร็วและถูก",
  },
  {
    roles: ["energizer", "guardian"],
    name: "⚡🛡️ Fast & Flawless",
    desc: "พลังงานสูง + คุณภาพสูง = งานเสร็จเร็วและดี",
  },
];

const BOARD_KEY = "team-dna-board";

const storage = {
  get: () => {
    try {
      const val = localStorage.getItem(BOARD_KEY);
      return val ? JSON.parse(val) : [];
    } catch {
      return [];
    }
  },
  set: (data) => {
    try {
      localStorage.setItem(BOARD_KEY, JSON.stringify(data));
    } catch {}
  },
};

export default function TeamGame() {
  const [screen, setScreen] = useState("home");
  const [qIndex, setQIndex] = useState(0);
  const [scores, setScores] = useState({});
  const [myRole, setMyRole] = useState(null);
  const [teamBoard, setTeamBoard] = useState([]);
  const [playerName, setPlayerName] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [showCard, setShowCard] = useState(false);
  const [joinError, setJoinError] = useState("");

  const loadBoard = () => setTeamBoard(storage.get());

  useEffect(() => {
    loadBoard();
    const interval = setInterval(loadBoard, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleAnswer = (role) => {
    const newScores = { ...scores, [role]: (scores[role] || 0) + 1 };
    setScores(newScores);
    if (qIndex + 1 < SCENARIOS.length) {
      setQIndex(qIndex + 1);
    } else {
      const top = Object.entries(newScores).sort((a, b) => b[1] - a[1])[0][0];
      setMyRole(ROLES.find((r) => r.id === top));
      setScreen("result");
      setTimeout(() => setShowCard(true), 300);
    }
  };

  const joinBoard = () => {
    if (!myRole || !playerName) return;
    setJoinError("");
    try {
      const current = storage.get();
      const already = current.find((p) => p.name === playerName);
      const updated = already
        ? current.map((p) => (p.name === playerName ? { ...p, role: myRole } : p))
        : [...current, { name: playerName, role: myRole }];
      storage.set(updated);
      setTeamBoard(updated);
      setScreen("board");
    } catch {
      setJoinError("ปักหมุดไม่สำเร็จ ลองอีกครั้งนะ 🙏");
    }
  };

  const reset = () => {
    setScreen("home");
    setQIndex(0);
    setScores({});
    setMyRole(null);
    setShowCard(false);
    setNameInput("");
    setPlayerName("");
    loadBoard();
  };

  const roleCounts = teamBoard.reduce((acc, p) => {
    acc[p.role.id] = (acc[p.role.id] || 0) + 1;
    return acc;
  }, {});

  const dominantRole = Object.entries(roleCounts).sort((a, b) => b[1] - a[1])[0];
  const missingRoles = ROLES.filter((r) => !roleCounts[r.id]);

  return (
    <div style={{ fontFamily: "'Sarabun', 'Segoe UI', sans-serif", minHeight: "100vh", background: "#F8F7FF", padding: "0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; }
        button { cursor: pointer; transition: all 0.15s ease; }
        button:hover { transform: translateY(-2px); }
        button:active { transform: translateY(0); }
        .fade-in { animation: fadeIn 0.4s ease; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        .pop-in { animation: popIn 0.5s cubic-bezier(0.34,1.56,0.64,1); }
        @keyframes popIn { from { opacity:0; transform:scale(0.7); } to { opacity:1; transform:scale(1); } }
      `}</style>

      {/* HOME */}
      {screen === "home" && (
        <div className="fade-in" style={{ maxWidth: 480, margin: "0 auto", padding: "40px 20px", textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 8 }}>🎯</div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "#1E1B4B", margin: "0 0 8px" }}>
            คุณคือ DNA ไหนของทีม?
          </h1>
          <p style={{ color: "#6B7280", fontSize: 15, lineHeight: 1.6, marginBottom: 32 }}>
            ค้นพบบทบาทของคุณใน Business Communication Team<br />
            แล้วมาสร้าง Team DNA ร่วมกัน 🧬
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 32 }}>
            {ROLES.slice(0, 6).map((r) => (
              <div key={r.id} style={{ background: r.bg, borderRadius: 16, padding: "14px 8px", border: `2px solid ${r.color}22` }}>
                <div style={{ fontSize: 28 }}>{r.emoji}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: r.color, marginTop: 4 }}>{r.title}</div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 20 }}>
            <input
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && nameInput.trim() && (setPlayerName(nameInput.trim()), setScreen("quiz"))}
              placeholder="ชื่อเล่นของคุณ..."
              style={{
                width: "100%", padding: "14px 18px", borderRadius: 14, border: "2px solid #E0E7FF",
                fontSize: 16, outline: "none", fontFamily: "inherit", background: "white",
              }}
            />
          </div>

          <button
            onClick={() => { if (nameInput.trim()) { setPlayerName(nameInput.trim()); setScreen("quiz"); } }}
            disabled={!nameInput.trim()}
            style={{
              width: "100%", padding: "16px", borderRadius: 14, border: "none",
              background: nameInput.trim() ? "linear-gradient(135deg, #4F46E5, #7C3AED)" : "#E5E7EB",
              color: nameInput.trim() ? "white" : "#9CA3AF", fontSize: 17, fontWeight: 700,
            }}
          >
            เริ่มค้นหา DNA ของฉัน →
          </button>

          {teamBoard.length > 0 && (
            <button
              onClick={() => { loadBoard(); setScreen("board"); }}
              style={{ marginTop: 12, width: "100%", padding: "13px", borderRadius: 14, border: "2px solid #4F46E5", background: "white", color: "#4F46E5", fontSize: 15, fontWeight: 600 }}
            >
              👥 ดู Team DNA Board ({teamBoard.length} คน) · 🔴 Live
            </button>
          )}
        </div>
      )}

      {/* QUIZ */}
      {screen === "quiz" && (
        <div className="fade-in" style={{ maxWidth: 480, margin: "0 auto", padding: "40px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div style={{ fontSize: 13, color: "#9CA3AF", fontWeight: 600 }}>
              คำถาม {qIndex + 1} / {SCENARIOS.length}
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {SCENARIOS.map((_, i) => (
                <div key={i} style={{ width: 28, height: 5, borderRadius: 3, background: i <= qIndex ? "#4F46E5" : "#E0E7FF" }} />
              ))}
            </div>
          </div>

          <div style={{ background: "white", borderRadius: 20, padding: "28px 24px", boxShadow: "0 4px 24px #4F46E511", marginBottom: 20 }}>
            <div style={{ fontSize: 13, color: "#6B7280", marginBottom: 8, fontWeight: 600 }}>🎬 Scenario</div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1E1B4B", margin: 0, lineHeight: 1.5 }}>
              {SCENARIOS[qIndex].q}
            </h2>
          </div>

          <div style={{ display: "grid", gap: 12 }}>
            {SCENARIOS[qIndex].answers.map((a, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(a.role)}
                style={{
                  padding: "18px 20px", borderRadius: 14, border: "2px solid #E0E7FF",
                  background: "white", textAlign: "left", fontSize: 15, fontWeight: 600, color: "#374151",
                  boxShadow: "0 2px 8px #00000008",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#4F46E5"; e.currentTarget.style.background = "#F5F3FF"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#E0E7FF"; e.currentTarget.style.background = "white"; }}
              >
                {["A", "B", "C", "D"][i]}. {a.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* RESULT */}
      {screen === "result" && myRole && (
        <div style={{ maxWidth: 480, margin: "0 auto", padding: "40px 20px", textAlign: "center" }}>
          {showCard && (
            <div className="pop-in">
              <div style={{ fontSize: 16, color: "#6B7280", marginBottom: 8, fontWeight: 600 }}>
                🎉 {playerName} คุณคือ...
              </div>
              <div style={{ background: myRole.bg, border: `3px solid ${myRole.color}`, borderRadius: 24, padding: "32px 24px", marginBottom: 20 }}>
                <div style={{ fontSize: 72, marginBottom: 8 }}>{myRole.emoji}</div>
                <h1 style={{ fontSize: 26, fontWeight: 800, color: myRole.color, margin: "0 0 4px" }}>
                  {myRole.title}
                </h1>
                <div style={{ fontSize: 13, color: "#9CA3AF", marginBottom: 16 }}>{myRole.subtitle}</div>
                <p style={{ color: "#374151", fontSize: 15, lineHeight: 1.7, marginBottom: 20 }}>{myRole.desc}</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
                  <div style={{ background: "white", borderRadius: 12, padding: "12px", border: `1px solid ${myRole.color}33` }}>
                    <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 4 }}>💪 จุดแข็ง</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>{myRole.power}</div>
                  </div>
                  <div style={{ background: "white", borderRadius: 12, padding: "12px", border: `1px solid ${myRole.color}33` }}>
                    <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 4 }}>🌱 พัฒนาได้</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>{myRole.weakness}</div>
                  </div>
                </div>
                <div style={{ background: myRole.color, color: "white", borderRadius: 12, padding: "12px 16px", fontSize: 14, fontWeight: 700 }}>
                  {myRole.superpower}
                </div>
              </div>

              <div style={{ background: "#1E1B4B", borderRadius: 16, padding: "18px 20px", marginBottom: 20, textAlign: "left" }}>
                <div style={{ fontSize: 12, color: "#A5B4FC", fontWeight: 700, marginBottom: 6 }}>
                  💬 หลักของทีมเรา
                </div>
                <p style={{ color: "white", fontSize: 14, lineHeight: 1.7, margin: 0 }}>
                  สื่อสารให้ชัด ส่งงานแล้วต้อง Engage และมี Feedback กลับมา
                  ถ้าไม่รู้ว่าทำไมไม่มีคนตอบ — แปลว่าเรายังทำงานไม่จบ
                  บางครั้งคนไม่อยากถามกลับเอง <strong>การ Follow-up คือกุญแจที่ปลดล็อกให้งานเดินต่อ</strong>
                </p>
              </div>

              <button
                onClick={joinBoard}
                style={{ width: "100%", padding: "16px", borderRadius: 14, border: "none", background: "linear-gradient(135deg, #4F46E5, #7C3AED)", color: "white", fontSize: 16, fontWeight: 700, marginBottom: 10 }}
              >
                📌 ปักหมุด DNA ลง Team Board
              </button>
              {joinError && (
                <div style={{ background: "#FEF2F2", color: "#DC2626", padding: "10px 14px", borderRadius: 10, fontSize: 13, marginBottom: 10 }}>
                  {joinError}
                </div>
              )}
              <button
                onClick={reset}
                style={{ width: "100%", padding: "13px", borderRadius: 14, border: "2px solid #E5E7EB", background: "white", color: "#6B7280", fontSize: 14, fontWeight: 600 }}
              >
                ลองใหม่อีกครั้ง
              </button>
            </div>
          )}
        </div>
      )}

      {/* TEAM BOARD */}
      {screen === "board" && (
        <div className="fade-in" style={{ maxWidth: 520, margin: "0 auto", padding: "32px 20px" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "#1E1B4B", margin: "0 0 4px" }}>
            🧬 Team DNA Board <span style={{ fontSize: 13, color: "#DC2626", fontWeight: 700 }}>● Live</span>
          </h2>
          <p style={{ color: "#6B7280", fontSize: 14, marginBottom: 24 }}>
            DNA ของทีม Business Communication ✨ อัปเดตอัตโนมัติทุก 4 วินาที
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
            {teamBoard.map((p, i) => (
              <div key={i} style={{ background: p.role.bg, border: `2px solid ${p.role.color}44`, borderRadius: 16, padding: "16px", display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ fontSize: 32 }}>{p.role.emoji}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#1E1B4B" }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: p.role.color, fontWeight: 600 }}>{p.role.title}</div>
                </div>
              </div>
            ))}
          </div>

          {teamBoard.length >= 2 && (
            <div style={{ background: "white", borderRadius: 20, padding: "20px", boxShadow: "0 4px 20px #00000008", marginBottom: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1E1B4B", margin: "0 0 14px" }}>
                🔬 Team DNA Analysis
              </h3>

              {dominantRole && (
                <div style={{ background: "#EEF2FF", borderRadius: 12, padding: "12px 14px", marginBottom: 12 }}>
                  <div style={{ fontSize: 12, color: "#6B7280" }}>🏆 DNA เด่นของทีม</div>
                  <div style={{ fontWeight: 700, color: "#4F46E5", fontSize: 14 }}>
                    {ROLES.find(r => r.id === dominantRole[0])?.title} ({dominantRole[1]} คน)
                  </div>
                </div>
              )}

              {missingRoles.length > 0 && (
                <div style={{ background: "#FFF7ED", borderRadius: 12, padding: "12px 14px", marginBottom: 12 }}>
                  <div style={{ fontSize: 12, color: "#6B7280" }}>⚠️ DNA ที่ยังขาด</div>
                  <div style={{ fontWeight: 600, color: "#D97706", fontSize: 13 }}>
                    {missingRoles.map(r => r.title).join(" · ")}
                  </div>
                </div>
              )}

              {TEAM_COMBOS.map((combo, i) => {
                const has = combo.roles.every(r => roleCounts[r]);
                if (!has) return null;
                return (
                  <div key={i} style={{ background: "#F0FDF4", border: "1px solid #86EFAC", borderRadius: 12, padding: "12px 14px", marginBottom: 8 }}>
                    <div style={{ fontWeight: 700, color: "#059669", fontSize: 14 }}>{combo.name}</div>
                    <div style={{ fontSize: 12, color: "#374151", marginTop: 2 }}>{combo.desc}</div>
                  </div>
                );
              })}
            </div>
          )}

          <div style={{ background: "#1E1B4B", borderRadius: 16, padding: "18px 20px", marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: "#A5B4FC", fontWeight: 700, marginBottom: 6 }}>
              📌 จำไว้เสมอ
            </div>
            <p style={{ color: "white", fontSize: 14, lineHeight: 1.7, margin: 0 }}>
              ความเงียบไม่ใช่คำตอบ ถ้างานที่ส่งไปไม่มี Feedback กลับมา
              <strong> ให้ Follow-up</strong> — นั่นคือสิ่งที่ทำให้งานเดินต่อและทีมสื่อสารกันได้ชัดเจน
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <button
              onClick={reset}
              style={{ padding: "14px", borderRadius: 14, border: "none", background: "linear-gradient(135deg, #4F46E5, #7C3AED)", color: "white", fontSize: 14, fontWeight: 700 }}
            >
              + เพิ่มสมาชิก
            </button>
            <button
              onClick={() => setScreen("combo")}
              style={{ padding: "14px", borderRadius: 14, border: "2px solid #4F46E5", background: "white", color: "#4F46E5", fontSize: 14, fontWeight: 700 }}
            >
              🔥 Team Combo
            </button>
          </div>
        </div>
      )}

      {/* COMBO GUIDE */}
      {screen === "combo" && (
        <div className="fade-in" style={{ maxWidth: 480, margin: "0 auto", padding: "32px 20px" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "#1E1B4B", margin: "0 0 4px" }}>
            🔥 Team Combo Guide
          </h2>
          <p style={{ color: "#6B7280", fontSize: 14, marginBottom: 24 }}>เมื่อ DNA ที่ต่างกันมารวมกัน</p>

          {TEAM_COMBOS.map((combo, i) => {
            const r1 = ROLES.find((r) => r.id === combo.roles[0]);
            const r2 = ROLES.find((r) => r.id === combo.roles[1]);
            return (
              <div key={i} style={{ background: "white", borderRadius: 20, padding: "20px", marginBottom: 14, boxShadow: "0 4px 16px #00000008" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <div style={{ fontSize: 28 }}>{r1?.emoji}</div>
                  <div style={{ fontSize: 18, color: "#9CA3AF" }}>+</div>
                  <div style={{ fontSize: 28 }}>{r2?.emoji}</div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: "#1E1B4B", marginLeft: 4 }}>{combo.name}</div>
                </div>
                <p style={{ color: "#6B7280", fontSize: 14, margin: 0 }}>{combo.desc}</p>
              </div>
            );
          })}

          <button
            onClick={() => setScreen("board")}
            style={{ width: "100%", padding: "14px", borderRadius: 14, border: "2px solid #4F46E5", background: "white", color: "#4F46E5", fontSize: 15, fontWeight: 700, marginTop: 8 }}
          >
            ← กลับ Team Board
          </button>
        </div>
      )}
    </div>
  );
}
