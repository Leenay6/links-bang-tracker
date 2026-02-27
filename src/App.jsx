import { useState, useEffect, useRef } from "react";

const INITIAL_GAMES = [
  [58,60],[67,85],[71,69],[86,76],[64,74],[66,72],[84,68],[81,60],[71,62],
  [75,72],[64,79],[80,66],[73,90],[75,79],[76,64],[89,63],[76,80],[75,84],
  [82,89],[62,73],[78,100],[80,67],[85,89],[75,74],[88,60],[67,78],[86,80],[83,61],
  [78,73],[66,52],[72,54],[71,67],[68,68],[62,73],[53,55],[69,56],[65,59],
  [90,85],[54,61],[78,83],[61,60],[56,50],[74,78],[59,69],[53,62],[72,71],
  [76,65],[51,45],[69,65],[86,56],[62,51],[61,69],[72,65],[86,72],[61,61],
  [63,55],[62,52],[74,85],[60,51],[47,56],[58,61],[51,54],[64,64],
];
const TARGET = 500;

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,600;0,700;0,800;0,900;1,600&family=Fraunces:opsz,wght@9..144,700;9..144,900&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --sky:      #e8f4fd;
    --sky2:     #d0eaf8;
    --bg:       #f0f7ee;
    --white:    #ffffff;

    --lina:     #e8473f;
    --lina2:    #c73028;
    --lina-bg:  #fdecea;
    --lina-mid: #f4a09c;

    --jacob:    #2e9e4f;
    --jacob2:   #1d7a38;
    --jacob-bg: #e8f5ec;
    --jacob-mid:#8ecfa0;

    --gold:     #f5a623;
    --gold2:    #d4891a;
    --gold-bg:  #fff8ec;

    --purple:   #7c5cbf;
    --purple-bg:#f0ebfb;

    --teal:     #1a9e8f;
    --teal-bg:  #e6f6f4;

    --ink:      #1a2a1a;
    --ink2:     #2d3d2d;
    --muted:    #6b7c6b;
    --border:   #d4e4d0;

    --font-d: 'Fraunces', serif;
    --font-b: 'Nunito', sans-serif;
  }

  body {
    background: var(--bg);
    color: var(--ink);
    font-family: var(--font-b);
    min-height: 100vh;
  }

  /* ── SKY GRADIENT BG ── */
  .app {
    min-height: 100vh;
    background:
      radial-gradient(ellipse 80% 40% at 50% -10%, #bde4f820 0%, transparent 70%),
      linear-gradient(180deg, #e8f6ff 0%, #f0f7ee 30%, #f0f7ee 100%);
  }

  /* ── NAV ── */
  .nav {
    background: rgba(255,255,255,0.85);
    backdrop-filter: blur(20px);
    border-bottom: 2px solid var(--border);
    padding: 0 20px;
    height: 60px;
    display: flex;
    align-items: center;
    gap: 4px;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: 0 2px 16px #1a2a1a0d;
  }
  .logo {
    margin-right: auto;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .logo-bird { font-size: 28px; animation: bob 3s ease-in-out infinite; }
  @keyframes bob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
  .logo-text {
    font-family: var(--font-d);
    font-size: 22px;
    font-weight: 900;
    color: var(--ink);
    letter-spacing: -0.5px;
  }
  .logo-text em { color: var(--lina); font-style: normal; }
  .logo-badge {
    background: var(--gold);
    color: white;
    font-size: 10px;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 20px;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }
  .nb {
    border: none; cursor: pointer; font-family: var(--font-b);
    font-size: 13px; font-weight: 700; padding: 8px 16px;
    border-radius: 30px; transition: all 0.18s; background: transparent;
    color: var(--muted);
  }
  .nb:hover { background: var(--bg); color: var(--ink); }
  .nb.on { background: var(--ink); color: white; }

  /* ── PAGE ── */
  .page { padding: 24px 20px; max-width: 900px; margin: 0 auto; width: 100%; }

  /* ── CARDS ── */
  .card {
    background: white;
    border-radius: 20px;
    border: 2px solid var(--border);
    padding: 22px 24px;
    box-shadow: 0 4px 24px #1a2a1a08;
  }
  .mb { margin-bottom: 16px; }

  /* ── GRIDS ── */
  .g3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; margin-bottom: 16px; }
  .g2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 16px; }

  /* ── SECTION LABEL ── */
  .slabel {
    font-size: 10px; font-weight: 800; letter-spacing: 2px;
    text-transform: uppercase; color: var(--muted);
    margin-bottom: 14px; display: flex; align-items: center; gap: 6px;
  }
  .slabel::after { content:''; flex:1; height:1px; background:var(--border); }

  /* ── LEADER BANNER ── */
  .lbanner {
    border-radius: 24px;
    padding: 24px 28px;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 18px;
    position: relative;
    overflow: hidden;
    border: 2px solid;
  }
  .lbanner-bg {
    position: absolute; inset: 0; opacity: 0.06;
    font-size: 120px; display: flex; align-items: center; justify-content: flex-end;
    padding-right: 20px; pointer-events: none; line-height: 1;
  }
  .lname {
    font-family: var(--font-d);
    font-size: 30px;
    font-weight: 900;
    line-height: 1;
    letter-spacing: -0.5px;
  }
  .lsub { font-size: 14px; margin-top: 5px; font-weight: 600; opacity: 0.75; }
  .streak-pill {
    margin-left: auto;
    display: flex; align-items: center; gap: 6px;
    padding: 8px 16px; border-radius: 30px;
    font-size: 13px; font-weight: 800; white-space: nowrap;
    border: 2px solid;
    flex-shrink: 0;
  }

  /* ── KPI CARDS ── */
  .kpi-card {
    border-radius: 20px;
    padding: 20px;
    border: 2px solid;
    position: relative;
    overflow: hidden;
  }
  .kpi-icon { font-size: 36px; margin-bottom: 8px; }
  .kpi-label { font-size: 11px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; opacity: 0.65; }
  .kpi-num { font-family: var(--font-d); font-size: 56px; font-weight: 900; line-height: 1; margin: 4px 0; }
  .kpi-sub { font-size: 12px; font-weight: 600; opacity: 0.65; }

  /* ── PROGRESS ── */
  .prog-card { margin-bottom: 16px; }
  .prog-label-row { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px; }
  .prog-pct { font-family: var(--font-d); font-size: 28px; font-weight: 900; color: var(--gold2); }
  .prog-rest { font-size: 13px; color: var(--muted); font-weight: 600; }
  .prog-track {
    height: 18px; background: var(--bg); border-radius: 30px;
    overflow: hidden; border: 2px solid var(--border);
    margin-bottom: 16px;
  }
  .prog-fill {
    height: 100%; border-radius: 30px;
    background: linear-gradient(90deg, var(--gold) 0%, #ffcf6b 100%);
    transition: width 0.7s cubic-bezier(.16,1,.3,1);
    position: relative;
  }
  .prog-fill::after {
    content: '🐦';
    position: absolute; right: -4px; top: 50%;
    transform: translateY(-50%);
    font-size: 18px;
    filter: drop-shadow(0 2px 4px #0003);
  }

  /* ── GAME DOTS ── */
  .dot-grid { display: flex; flex-wrap: wrap; gap: 6px; }
  .dot {
    width: 30px; height: 30px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-d); font-size: 12px; font-weight: 900;
    cursor: default; transition: transform 0.15s, box-shadow 0.15s;
    border: 2px solid transparent;
  }
  .dot:hover { transform: scale(1.3) rotate(-5deg); box-shadow: 0 4px 12px #0002; z-index: 10; }
  .dot-legend { display: flex; gap: 16px; margin-top: 12px; font-size: 12px; font-weight: 700; color: var(--muted); }

  /* ── FORM STRIP ── */
  .form-strip { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
  .fpill {
    width: 42px; height: 42px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-d); font-size: 17px; font-weight: 900;
    border: 2px solid; transition: transform 0.15s;
  }
  .fpill:hover { transform: scale(1.1); }

  /* ── STAT ROWS ── */
  .srow {
    display: flex; justify-content: space-between; align-items: center;
    padding: 11px 0; border-bottom: 1.5px solid var(--border);
  }
  .srow:last-child { border-bottom: none; }
  .sname { font-size: 14px; font-weight: 600; color: var(--muted); }
  .svals { display: flex; gap: 24px; }
  .sval { font-family: var(--font-d); font-size: 18px; font-weight: 900; min-width: 44px; text-align: right; }

  /* ── ADD FORM ── */
  .add-wrap { max-width: 480px; margin: 0 auto; }
  .score-row { display: flex; align-items: flex-end; gap: 16px; margin-bottom: 16px; }
  .sin-group { flex: 1; display: flex; flex-direction: column; gap: 8px; }
  .sin-lbl {
    font-size: 12px; font-weight: 800; letter-spacing: 1.5px;
    text-transform: uppercase;
  }
  .sin {
    background: var(--bg); border: 3px solid var(--border);
    color: var(--ink); font-family: var(--font-d); font-size: 60px;
    font-weight: 900; border-radius: 16px; padding: 12px 16px;
    width: 100%; text-align: center; outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    -moz-appearance: textfield; line-height: 1;
  }
  .sin::-webkit-inner-spin-button,.sin::-webkit-outer-spin-button{-webkit-appearance:none;}
  .sin.l:focus { border-color: var(--lina); box-shadow: 0 0 0 4px var(--lina-bg); }
  .sin.j:focus { border-color: var(--jacob); box-shadow: 0 0 0 4px var(--jacob-bg); }
  .vs-badge {
    font-family: var(--font-d); font-size: 20px; font-weight: 900;
    color: var(--muted); padding-bottom: 20px; flex-shrink: 0;
  }
  .preview {
    border-radius: 14px; padding: 14px 18px; margin-bottom: 16px;
    display: flex; align-items: center; gap: 12px;
    font-weight: 700; font-size: 15px; border: 2px solid;
  }
  .add-btn {
    width: 100%; border: none; cursor: pointer;
    font-family: var(--font-d); font-size: 18px; font-weight: 900;
    padding: 16px; border-radius: 16px; transition: all 0.18s;
    letter-spacing: 0.3px; margin-bottom: 10px;
  }
  .add-btn:disabled { opacity: 0.3; cursor: not-allowed; transform: none !important; }
  .undo-btn {
    width: 100%; background: transparent; border: 2px solid var(--border);
    color: var(--muted); border-radius: 14px; padding: 11px;
    font-family: var(--font-b); font-size: 13px; font-weight: 700;
    cursor: pointer; transition: all 0.15s;
  }
  .undo-btn:hover { border-color: var(--lina); color: var(--lina); }

  /* ── HISTORY ── */
  .htable { width: 100%; border-collapse: collapse; }
  .htable th {
    text-align: left; padding: 10px 14px;
    font-size: 10px; letter-spacing: 2px; text-transform: uppercase;
    color: var(--muted); font-weight: 800; border-bottom: 2px solid var(--border);
  }
  .htable td { padding: 10px 14px; border-bottom: 1.5px solid var(--border); font-weight: 600; }
  .htable tr:hover td { background: var(--bg); }
  .htable tr:last-child td { border-bottom: none; }

  /* ── FACTS ── */
  .facts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }
  .fact {
    border-radius: 20px; padding: 18px 20px;
    border: 2px solid; position: relative; overflow: hidden;
  }
  .fact-deco {
    position: absolute; right: 12px; top: 8px;
    font-size: 44px; opacity: 0.12; line-height: 1;
  }
  .fact-val { font-family: var(--font-d); font-size: 36px; font-weight: 900; line-height: 1; }
  .fact-title { font-size: 11px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; margin-top: 6px; opacity: 0.6; }
  .fact-sub { font-size: 12px; font-weight: 600; margin-top: 3px; opacity: 0.55; }

  /* ── H2H BAR ── */
  .h2h-nums { display: flex; justify-content: center; align-items: center; gap: 0; margin: 12px 0; }
  .h2h-num { font-family: var(--font-d); font-size: 72px; font-weight: 900; line-height: 1; }
  .h2h-vs { font-family: var(--font-d); font-size: 24px; font-weight: 700; color: var(--muted); padding: 0 20px; padding-top: 20px; }
  .h2h-track {
    height: 14px; border-radius: 30px; overflow: hidden; display: flex;
    border: 2px solid var(--border); margin-bottom: 8px;
  }

  /* ── DISTRIBUTION BARS ── */
  .dist-row { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
  .dist-label { width: 36px; font-size: 12px; font-weight: 700; color: var(--muted); flex-shrink: 0; }
  .dist-bars { flex: 1; display: flex; flex-direction: column; gap: 4px; }
  .dist-track { height: 8px; background: var(--bg); border-radius: 30px; overflow: hidden; border: 1px solid var(--border); }
  .dist-fill { height: 100%; border-radius: 30px; transition: width 0.5s cubic-bezier(.16,1,.3,1); }
  .dist-counts { display: flex; gap: 8px; flex-shrink: 0; }
  .dist-n { font-size: 12px; font-weight: 700; width: 20px; text-align: right; }

  /* ── TOAST ── */
  .toast {
    position: fixed; bottom: 24px; left: 50%;
    transform: translateX(-50%) translateY(80px);
    background: var(--ink); color: white;
    border-radius: 30px; padding: 12px 24px;
    font-size: 14px; font-weight: 700;
    box-shadow: 0 8px 32px #0003; z-index: 999;
    transition: transform 0.3s cubic-bezier(.16,1,.3,1), opacity 0.3s;
    opacity: 0; white-space: nowrap; display: flex; align-items: center; gap: 8px;
  }
  .toast.show { transform: translateX(-50%) translateY(0); opacity: 1; }

  @media(max-width:600px){
    .g3{grid-template-columns:1fr 1fr;}
    .facts-grid{grid-template-columns:1fr 1fr;}
    .page{padding:14px 12px;}
    .kpi-num{font-size:44px;}
    .sin{font-size:48px;}
    .h2h-num{font-size:56px;}
    .lname{font-size:24px;}
  }
`;

function calcStats(games) {
  if (!games.length) return { total:0,lw:0,jw:0,ties:0,la:"–",ja:"–",lBest:0,jBest:0,lWinRate:"0",jWinRate:"0",leader:"Tied",leadBy:0,streak:0,streakPlayer:null,biggestWin:null,biggestWinner:null,rangeStats:[],remaining:TARGET,progress:0 };
  const lw=games.filter(g=>g.winner==="Lina").length;
  const jw=games.filter(g=>g.winner==="Jacob").length;
  const ties=games.filter(g=>g.winner==="Tie").length;
  const confirmed=lw+jw;
  const ls=games.map(g=>g.lina), js=games.map(g=>g.jacob);
  const la=(ls.reduce((a,b)=>a+b,0)/ls.length).toFixed(1);
  const ja=(js.reduce((a,b)=>a+b,0)/js.length).toFixed(1);
  let streak=0,sp=null;
  for(let i=games.length-1;i>=0;i--){
    if(games[i].winner==="Tie"){if(streak===0)continue;else break;}
    if(!sp)sp=games[i].winner;
    if(games[i].winner===sp)streak++;else break;
  }
  let bw=null,bwinner=null;
  games.forEach(g=>{const d=Math.abs(g.lina-g.jacob);if(!bw||d>bw.diff){bw={diff:d,lina:g.lina,jacob:g.jacob,id:g.id};bwinner=g.winner;}});
  const ranges=[[40,49,"40s"],[50,59,"50s"],[60,69,"60s"],[70,79,"70s"],[80,89,"80s"],[90,120,"90+"]];
  const rangeStats=ranges.map(([lo,hi,label])=>({label,lina:games.filter(g=>g.lina>=lo&&g.lina<=hi).length,jacob:games.filter(g=>g.jacob>=lo&&g.jacob<=hi).length}));
  return {total:games.length,lw,jw,ties,la,ja,lBest:Math.max(...ls),jBest:Math.max(...js),lWinRate:confirmed?((lw/confirmed)*100).toFixed(1):"0",jWinRate:confirmed?((jw/confirmed)*100).toFixed(1):"0",leader:lw>jw?"Lina":jw>lw?"Jacob":"Tied",leadBy:Math.abs(lw-jw),streak,streakPlayer:sp,biggestWin:bw,biggestWinner:bwinner,rangeStats,remaining:TARGET-games.length,progress:(games.length/TARGET)*100};
}

export default function App() {
  const [games, setGames] = useState([]);
  const [screen, setScreen] = useState("dashboard");
  const [lInput, setLInput] = useState("");
  const [jInput, setJInput] = useState("");
  const [toast, setToast] = useState({msg:"",show:false});
  const [loaded, setLoaded] = useState(false);
  const timer = useRef(null);

  useEffect(()=>{
    (async()=>{
      try {
        const r=await window.storage.get("wg-v4");
        if(r?.value){setGames(JSON.parse(r.value));}
        else {
          const seed=INITIAL_GAMES.map(([l,j],i)=>({id:i+1,lina:l,jacob:j,winner:l>j?"Lina":j>l?"Jacob":"Tie",date:null}));
          setGames(seed);
          await window.storage.set("wg-v4",JSON.stringify(seed));
        }
      } catch {
        setGames(INITIAL_GAMES.map(([l,j],i)=>({id:i+1,lina:l,jacob:j,winner:l>j?"Lina":j>l?"Jacob":"Tie",date:null})));
      }
      setLoaded(true);
    })();
  },[]);

  const showToast=msg=>{
    setToast({msg,show:true});
    clearTimeout(timer.current);
    timer.current=setTimeout(()=>setToast(t=>({...t,show:false})),2800);
  };

  const save=async updated=>{
    setGames(updated);
    try{await window.storage.set("wg-v4",JSON.stringify(updated));}catch{}
  };

  const addGame=async()=>{
    const l=parseInt(lInput),j=parseInt(jInput);
    if(isNaN(l)||isNaN(j)||l<0||j<0)return;
    const g={id:games.length+1,lina:l,jacob:j,winner:l>j?"Lina":j>l?"Jacob":"Tie",date:new Date().toISOString().slice(0,10)};
    await save([...games,g]);
    setLInput(""); setJInput("");
    showToast(g.winner==="Tie"?"🤝 It's a draw!":g.winner==="Lina"?`🔴 Lina wins! ${l}–${j}`:`🟢 Jacob wins! ${l}–${j}`);
  };

  const undoLast=async()=>{
    if(!games.length)return;
    const n=games.length;
    await save(games.slice(0,-1));
    showToast(`↩ Game #${n} removed`);
  };

  if(!loaded) return (
    <div style={{minHeight:"100vh",background:"#f0f7ee",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:16}}>
      <div style={{animation:"bob 1s ease-in-out infinite",fontSize:48}}>🐦</div>
      <div style={{fontFamily:"'Fraunces',serif",fontSize:22,fontWeight:900,color:"#1a2a1a"}}>Loading your flock…</div>
    </div>
  );

  const s=calcStats(games);
  const lv=parseInt(lInput),jv=parseInt(jInput);
  const valid=!isNaN(lv)&&!isNaN(jv)&&lv>=0&&jv>=0;
  const pw=valid?(lv>jv?"Lina":jv>lv?"Jacob":"Tie"):null;

  const wc=w=>w==="Lina"?"var(--lina)":w==="Jacob"?"var(--jacob)":"var(--muted)";
  const wbg=w=>w==="Lina"?"var(--lina-bg)":w==="Jacob"?"var(--jacob-bg)":"#f5f5f5";
  const wborder=w=>w==="Lina"?"var(--lina-mid)":w==="Jacob"?"var(--jacob-mid)":"var(--border)";

  return (
    <>
      <style>{css}</style>
      <div className="app">

        {/* NAV */}
        <nav className="nav">
          <div className="logo">
            <span className="logo-bird">🐦</span>
            <span className="logo-text">Wing<em>span</em></span>
            <span className="logo-badge">Race to 500</span>
          </div>
          {[["dashboard","🏠 Home"],["add","＋ Add"],["history","📋 History"],["stats","✦ Stats"]].map(([sc,lbl])=>(
            <button key={sc} className={`nb${screen===sc?" on":""}`} onClick={()=>setScreen(sc)}>{lbl}</button>
          ))}
        </nav>

        {/* ── DASHBOARD ── */}
        {screen==="dashboard"&&<div className="page">

          {/* Leader banner */}
          {(()=>{
            const isLina=s.leader==="Lina", isJacob=s.leader==="Jacob";
            const bg=isLina?"#fff0ef":isJacob?"#edf8f0":"#fffbf0";
            const border=isLina?"var(--lina-mid)":isJacob?"var(--jacob-mid)":"#fad17a";
            const col=isLina?"var(--lina)":isJacob?"var(--jacob)":"var(--gold2)";
            const emoji=isLina?"🔴":isJacob?"🟢":"🤝";
            const bird=isLina?"🦜":isJacob?"🦚":"🕊️";
            return (
              <div className="lbanner" style={{background:bg,borderColor:border}}>
                <div className="lbanner-bg">{bird}</div>
                <div style={{fontSize:44}}>{emoji}</div>
                <div>
                  <div className="lname" style={{color:col}}>
                    {s.leader==="Tied"?"It's a Tie!":s.leader+" is Winning"}
                  </div>
                  <div className="lsub" style={{color:col}}>
                    {s.leader!=="Tied"
                      ?`${s.lw} – ${s.jw} · ${s.leadBy} win${s.leadBy!==1?"s":""} ahead${s.ties>0?` · ${s.ties} draws`:""}`
                      :`${s.lw} wins each${s.ties>0?` · ${s.ties} draws`:""}`}
                  </div>
                </div>
                {s.streakPlayer&&(
                  <div className="streak-pill" style={{background:wbg(s.streakPlayer),color:wc(s.streakPlayer),borderColor:wborder(s.streakPlayer)}}>
                    🔥 {s.streakPlayer} on a {s.streak}-game run
                  </div>
                )}
              </div>
            );
          })()}

          {/* KPI cards */}
          <div className="g3">
            {[
              {icon:"🎮",label:"Games Played",num:s.total,sub:`${s.remaining} left to go`,bg:"var(--gold-bg)",border:"#f5c97a",col:"var(--gold2)"},
              {icon:"🔴",label:"Lina's Wins",num:s.lw,sub:`${s.lWinRate}% win rate`,bg:"var(--lina-bg)",border:"var(--lina-mid)",col:"var(--lina)"},
              {icon:"🟢",label:"Jacob's Wins",num:s.jw,sub:`${s.jWinRate}% win rate`,bg:"var(--jacob-bg)",border:"var(--jacob-mid)",col:"var(--jacob)"},
            ].map(({icon,label,num,sub,bg,border,col})=>(
              <div key={label} className="kpi-card" style={{background:bg,borderColor:border}}>
                <div className="kpi-icon">{icon}</div>
                <div className="kpi-label">{label}</div>
                <div className="kpi-num" style={{color:col}}>{num}</div>
                <div className="kpi-sub">{sub}</div>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="card prog-card mb">
            <div className="slabel">Road to 500</div>
            <div className="prog-label-row">
              <span className="prog-pct">{s.progress.toFixed(1)}%</span>
              <span className="prog-rest">{s.total} played · {s.remaining} to go</span>
            </div>
            <div className="prog-track">
              <div className="prog-fill" style={{width:`${Math.max(s.progress,2)}%`}}/>
            </div>
            {/* dot map */}
            <div className="dot-grid">
              {games.map((g,i)=>(
                <div key={i} className="dot"
                  title={`#${g.id}: ${g.lina}–${g.jacob} · ${g.winner}`}
                  style={{
                    background:g.winner==="Lina"?"var(--lina-bg)":g.winner==="Jacob"?"var(--jacob-bg)":"#f0f0f0",
                    color:wc(g.winner),
                    border:`2px solid ${wborder(g.winner)}`,
                  }}>
                  {g.winner==="Tie"?"=":g.winner[0]}
                </div>
              ))}
              {Array.from({length:Math.min(12,s.remaining)}).map((_,i)=>(
                <div key={`e${i}`} className="dot" style={{background:"var(--bg)",border:"2px dashed var(--border)",color:"var(--border)"}}>·</div>
              ))}
            </div>
            <div className="dot-legend">
              <span style={{color:"var(--lina)"}}>● Lina</span>
              <span style={{color:"var(--jacob)"}}>● Jacob</span>
              <span>● Draw</span>
            </div>
          </div>

          {/* Recent form + biggest win */}
          <div className="g2">
            <div className="card mb">
              <div className="slabel">Recent Form</div>
              <div className="form-strip">
                {games.slice(-10).map((g,i)=>(
                  <div key={i} className="fpill"
                    style={{background:wbg(g.winner),color:wc(g.winner),borderColor:wborder(g.winner)}}>
                    {g.winner==="Tie"?"=":g.winner[0]}
                  </div>
                ))}
              </div>
              <div style={{fontSize:11,color:"var(--muted)",fontWeight:700,marginTop:10}}>← older · newer →</div>
            </div>
            <div className="card mb" style={{background:s.biggestWinner?"":undefined}}>
              <div className="slabel">Biggest Win</div>
              {s.biggestWin&&<>
                <div style={{fontFamily:"var(--font-d)",fontSize:52,fontWeight:900,color:wc(s.biggestWinner),lineHeight:1}}>+{s.biggestWin.diff}</div>
                <div style={{fontSize:14,color:"var(--muted)",fontWeight:700,marginTop:6}}>{s.biggestWinner} · Game #{s.biggestWin.id}</div>
                <div style={{fontSize:13,color:"var(--muted)",fontWeight:600,marginTop:3}}>{s.biggestWin.lina}–{s.biggestWin.jacob}</div>
              </>}
            </div>
          </div>

          {/* Quick stats */}
          <div className="card">
            <div className="slabel">Stats at a Glance</div>
            {[["Average score",s.la,s.ja],["Best ever score",s.lBest,s.jBest],["Win rate",`${s.lWinRate}%`,`${s.jWinRate}%`]].map(([n,l,j])=>(
              <div className="srow" key={n}>
                <span className="sname">{n}</span>
                <div className="svals">
                  <span className="sval" style={{color:"var(--lina)"}}>{l}</span>
                  <span className="sval" style={{color:"var(--jacob)"}}>{j}</span>
                </div>
              </div>
            ))}
            <div style={{display:"flex",gap:20,paddingTop:10,fontSize:12,fontWeight:700,color:"var(--muted)"}}>
              <span style={{color:"var(--lina)"}}>🔴 Lina</span>
              <span style={{color:"var(--jacob)"}}>🟢 Jacob</span>
            </div>
          </div>
        </div>}

        {/* ── ADD GAME ── */}
        {screen==="add"&&<div className="page">
          <div className="add-wrap">
            <div className="card mb">
              <div className="slabel">Game #{games.length+1}</div>
              <div className="score-row">
                <div className="sin-group">
                  <div className="sin-lbl" style={{color:"var(--lina)"}}>🔴 Lina</div>
                  <input className="sin l" type="number" min="0" max="200"
                    placeholder="—" value={lInput}
                    onChange={e=>setLInput(e.target.value)}
                    onKeyDown={e=>e.key==="Enter"&&jInput&&addGame()}/>
                </div>
                <div className="vs-badge">vs</div>
                <div className="sin-group">
                  <div className="sin-lbl" style={{color:"var(--jacob)"}}>🟢 Jacob</div>
                  <input className="sin j" type="number" min="0" max="200"
                    placeholder="—" value={jInput}
                    onChange={e=>setJInput(e.target.value)}
                    onKeyDown={e=>e.key==="Enter"&&lInput&&addGame()}/>
                </div>
              </div>
              {valid&&(
                <div className="preview" style={{background:wbg(pw),borderColor:wborder(pw),color:wc(pw)}}>
                  <span style={{fontSize:22}}>{pw==="Lina"?"🔴":pw==="Jacob"?"🟢":"🤝"}</span>
                  <span>{pw==="Tie"?"It's a draw — perfectly matched!":pw==="Lina"?`Lina wins by ${lv-jv} point${lv-jv!==1?"s":""}!`:`Jacob wins by ${jv-lv} point${jv-lv!==1?"s":""}!`}</span>
                </div>
              )}
              <button className="add-btn"
                style={{background:valid?"var(--ink)":"var(--border)",color:"white",cursor:valid?"pointer":"not-allowed"}}
                onClick={addGame} disabled={!valid}>
                Save Game #{games.length+1} →
              </button>
              <button className="undo-btn" onClick={undoLast}>↩ Undo last game (#{games.length})</button>
            </div>

            {games.length>0&&(
              <div className="card">
                <div className="slabel">Last 5 Games</div>
                {games.slice(-5).reverse().map((g,i)=>(
                  <div className="srow" key={i}>
                    <span style={{fontSize:13,fontWeight:700,color:"var(--muted)"}}>#{g.id}</span>
                    <span style={{fontFamily:"var(--font-d)",fontSize:16,fontWeight:700}}>{g.lina} – {g.jacob}</span>
                    <span style={{fontWeight:800,fontSize:14,color:wc(g.winner)}}>{g.winner}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>}

        {/* ── HISTORY ── */}
        {screen==="history"&&<div className="page">
          <div className="card">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div className="slabel" style={{marginBottom:0,flex:1}}>All {s.total} Games</div>
              <div style={{fontSize:13,fontWeight:800,display:"flex",gap:12}}>
                <span style={{color:"var(--lina)"}}>🔴 {s.lw}</span>
                <span style={{color:"var(--jacob)"}}>🟢 {s.jw}</span>
                <span style={{color:"var(--muted)"}}>🤝 {s.ties}</span>
              </div>
            </div>
            <div style={{overflowX:"auto"}}>
              <table className="htable">
                <thead><tr><th>#</th><th>Lina</th><th>Jacob</th><th>Winner</th><th>+/−</th><th>Date</th></tr></thead>
                <tbody>
                  {[...games].reverse().map((g)=>(
                    <tr key={g.id}>
                      <td style={{color:"var(--muted)",fontSize:13}}>{g.id}</td>
                      <td style={{fontFamily:"var(--font-d)",fontSize:16,fontWeight:900,color:g.winner==="Lina"?"var(--lina)":"var(--ink)"}}>{g.lina}</td>
                      <td style={{fontFamily:"var(--font-d)",fontSize:16,fontWeight:900,color:g.winner==="Jacob"?"var(--jacob)":"var(--ink)"}}>{g.jacob}</td>
                      <td>
                        <span style={{background:wbg(g.winner),color:wc(g.winner),border:`2px solid ${wborder(g.winner)}`,padding:"3px 12px",borderRadius:30,fontSize:12,fontWeight:800}}>
                          {g.winner}
                        </span>
                      </td>
                      <td style={{fontFamily:"var(--font-d)",fontSize:14,fontWeight:900,color:wc(g.winner)}}>
                        {g.winner==="Tie"?"—":g.winner==="Lina"?`+${g.lina-g.jacob}`:`+${g.jacob-g.lina}`}
                      </td>
                      <td style={{color:"var(--muted)",fontSize:12,fontWeight:600}}>{g.date||"—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>}

        {/* ── STATS ── */}
        {screen==="stats"&&<div className="page">
          <div className="facts-grid">
            {[
              ["🔥","Current Streak",`${s.streak}`,`${s.streakPlayer||"—"} on a roll`,s.streakPlayer?wc(s.streakPlayer):"var(--gold2)",s.streakPlayer?wbg(s.streakPlayer):"var(--gold-bg)",s.streakPlayer?wborder(s.streakPlayer):"#f5c97a","🔥"],
              ["💥","Biggest Win",`+${s.biggestWin?.diff||0}`,`${s.biggestWinner} · Game #${s.biggestWin?.id}`,s.biggestWinner?wc(s.biggestWinner):"var(--muted)",s.biggestWinner?wbg(s.biggestWinner):"#f5f5f5",s.biggestWinner?wborder(s.biggestWinner):"var(--border)","💥"],
              ["🏆","Lina's Best",""+s.lBest,"Personal record","var(--lina)","var(--lina-bg)","var(--lina-mid)","🔴"],
              ["⚡","Jacob's Best",""+s.jBest,"Personal record","var(--jacob)","var(--jacob-bg)","var(--jacob-mid)","🟢"],
              ["📈","Lina's Average",s.la,"All-time mean","var(--lina)","var(--lina-bg)","var(--lina-mid)","📈"],
              ["📊","Jacob's Average",s.ja,"All-time mean","var(--jacob)","var(--jacob-bg)","var(--jacob-mid)","📊"],
              ["🤝","Draws",""+s.ties,"Same score","var(--muted)","#f8f8f8","var(--border)","🤝"],
              ["🎯","Sessions Left",""+Math.ceil(s.remaining/3),"At 3 per session","var(--purple)","var(--purple-bg)","#b49de0","🎯"],
            ].map(([,title,val,sub,col,bg,border,deco])=>(
              <div key={title} className="fact" style={{background:bg,borderColor:border}}>
                <div className="fact-deco">{deco}</div>
                <div className="fact-val" style={{color:col}}>{val}</div>
                <div className="fact-title" style={{color:col}}>{title}</div>
                <div className="fact-sub">{sub}</div>
              </div>
            ))}
          </div>

          {/* H2H */}
          <div className="card mb">
            <div className="slabel">Head to Head</div>
            <div className="h2h-nums">
              <div style={{flex:1,textAlign:"right"}}>
                <div className="h2h-num" style={{color:"var(--lina)"}}>{s.lw}</div>
                <div style={{fontSize:13,fontWeight:800,color:"var(--muted)"}}>Lina</div>
              </div>
              <div className="h2h-vs">vs</div>
              <div style={{flex:1}}>
                <div className="h2h-num" style={{color:"var(--jacob)"}}>{s.jw}</div>
                <div style={{fontSize:13,fontWeight:800,color:"var(--muted)"}}>Jacob</div>
              </div>
            </div>
            <div className="h2h-track">
              <div style={{width:`${s.lWinRate}%`,background:"var(--lina)",transition:"width 0.6s"}}/>
              <div style={{flex:1,background:"var(--jacob)"}}/>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:13,fontWeight:800}}>
              <span style={{color:"var(--lina)"}}>{s.lWinRate}%</span>
              <span style={{color:"var(--jacob)"}}>{s.jWinRate}%</span>
            </div>
          </div>

          {/* Score distribution */}
          <div className="card">
            <div className="slabel">Score Distribution</div>
            {s.rangeStats.map(({label,lina,jacob})=>{
              const mx=Math.max(lina,jacob,1);
              return (
                <div key={label} className="dist-row">
                  <span className="dist-label">{label}</span>
                  <div className="dist-bars">
                    <div className="dist-track"><div className="dist-fill" style={{width:`${(lina/mx)*100}%`,background:"var(--lina)"}}/></div>
                    <div className="dist-track"><div className="dist-fill" style={{width:`${(jacob/mx)*100}%`,background:"var(--jacob)"}}/></div>
                  </div>
                  <div className="dist-counts">
                    <span className="dist-n" style={{color:"var(--lina)"}}>{lina}</span>
                    <span className="dist-n" style={{color:"var(--jacob)"}}>{jacob}</span>
                  </div>
                </div>
              );
            })}
            <div style={{display:"flex",gap:16,marginTop:12,fontSize:12,fontWeight:800,color:"var(--muted)"}}>
              <span style={{color:"var(--lina)"}}>🔴 Lina</span>
              <span style={{color:"var(--jacob)"}}>🟢 Jacob</span>
            </div>
          </div>
        </div>}

        <div className={`toast${toast.show?" show":""}`}>{toast.msg}</div>
      </div>
    </>
  );
}
