import React from "react";
import { AbsoluteFill, Audio, Composition, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";

const W = 1920;
const H = 1080;
const DURATION = 18000; // exact ten-minute runtime at 30 fps
const FPS = 30;
const chapters = [
  { title: "СТРАСБУРГ, 1518 ГОД", sub: "ЛЕТО, КОТОРОЕ НЕ ЗАКАНЧИВАЛОСЬ", tone: "#b88a59" },
  { title: "ПЕРВАЯ ТАНЦУЮЩАЯ", sub: "ОДНА ЖЕНЩИНА ВЫХОДИТ НА УЛИЦУ", tone: "#d9a66c" },
  { title: "ТАНЕЦ РАСПРОСТРАНЯЕТСЯ", sub: "ГОРОД СЛЫШИТ ОДИН И ТОТ ЖЕ РИТМ", tone: "#b95c4d" },
  { title: "ГОРОД БЕЗ ОТВЕТОВ", sub: "ВРАЧИ И ВЛАСТИ ИЩУТ ОБЪЯСНЕНИЕ", tone: "#7896a8" },
  { title: "МУЗЫКА КАК ЛЕКАРСТВО?", sub: "РЕШЕНИЕ, КОТОРОЕ МОГЛО УСУГУБИТЬ БЕДУ", tone: "#c28b56" },
  { title: "ПЛОЩАДЬ НЕ УМОЛКАЕТ", sub: "СТРАХ, ИСТОЩЕНИЕ И БЕССИЛИЕ", tone: "#8f5361" },
  { title: "ПОПЫТКА ОСТАНОВИТЬ ТАНЕЦ", sub: "ПАЛОМНИЧЕСТВО И ИЗОЛЯЦИЯ", tone: "#617f91" },
  { title: "ЧТО ГОВОРЯТ ИСТОЧНИКИ", sub: "ФАКТЫ, ЛЕГЕНДЫ И ПРОТИВОРЕЧИЯ", tone: "#b59a6a" },
  { title: "ТЕОРИИ УЧЁНЫХ", sub: "ОТ ОТРАВЛЕНИЯ ДО МАССОВОЙ ПСИХОГЕННОЙ РЕАКЦИИ", tone: "#7c9c91" },
  { title: "ТАНЕЦ ЗАТИХАЕТ", sub: "ГОРОД ВОЗВРАЩАЕТСЯ К ТИШИНЕ", tone: "#6d8496" },
  { title: "ПАМЯТЬ О 1518 ГОДЕ", sub: "ИСТОРИЯ, КОТОРАЯ НЕ ДАЁТ ПРОСТОГО ОТВЕТА", tone: "#c2a16f" },
  { title: "ТАНЦЕВАЛЬНАЯ ЧУМА", sub: "СТРАСБУРГ, ЛЕТО 1518 ГОДА", tone: "#d6b77c" },
];

const clamp = (v:number, a:number, b:number) => Math.max(a, Math.min(b, v));
const fade = (f:number, a:number, b:number) => interpolate(f,[a,a+36,b-36,b],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
const seed = (n:number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Grain = ({frame}:{frame:number}) => <AbsoluteFill style={{opacity:.12,pointerEvents:"none",mixBlendMode:"soft-light",backgroundImage:"repeating-linear-gradient(0deg,transparent 0px,rgba(255,255,255,.18) 1px,transparent 2px,transparent 4px)",backgroundSize:"100% 5px",transform:`translateY(${frame%5}px)`}}/>;

const City = ({frame, chapter}:{frame:number;chapter:number}) => {
  const parallax = (frame%1800)/1800;
  return <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position:"absolute",inset:0}}>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor={chapter<3?"#263b4b":"#172a3a"}/><stop offset=".62" stopColor={chapter<3?"#8b6a58":"#53606a"}/><stop offset="1" stopColor="#171d25"/></linearGradient>
      <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b79a78"/><stop offset="1" stopColor="#51473f"/></linearGradient>
      <linearGradient id="shadow" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#17232d"/><stop offset="1" stopColor="#070d14"/></linearGradient>
    </defs>
    <rect width="1920" height="1080" fill="url(#sky)"/>
    <circle cx={chapter<2?1510:1550} cy={230+Math.sin(frame/150)*14} r="92" fill="#e4bd8c" opacity={chapter<3?.65:.25}/>
    {Array.from({length:14},(_,i)=>{const x=i*155-40-(parallax*38);const h=190+seed(i)*250;return <g key={i} opacity=".95"><path d={`M${x} 760 V${760-h} l72 -45 72 45 V760Z`} fill="#343a3d" stroke="#1b252c" strokeWidth="5"/><path d={`M${x-12} ${760-h} l84 -65 84 65Z`} fill="#222e37"/>{Array.from({length:4},(_,j)=><g key={j}><rect x={x+22+j*28} y={760-h+65} width="14" height="36" rx="7" fill="#d3ad79" opacity=".55"/><rect x={x+22+j*28} y={760-h+125} width="14" height="36" rx="7" fill="#d3ad79" opacity=".42"/></g>)}</g>})}
    <path d="M0 780 Q500 730 960 785 T1920 760 V1080 H0Z" fill="#282b2d"/>
    <path d="M0 820 Q450 790 960 825 T1920 805" stroke="#a18b70" strokeWidth="7" opacity=".35" fill="none"/>
  </svg>;
};

const Cathedral = ({frame}:{frame:number}) => <svg viewBox="0 0 560 820" width="560" height="820" style={{filter:"drop-shadow(0 18px 22px rgba(0,0,0,.4))"}}>
  <path d="M115 790 V250 L280 20 445 250 V790Z" fill="#887765" stroke="#302d2a" strokeWidth="10"/>
  <path d="M115 250 L280 20 445 250" fill="none" stroke="#c3a887" strokeWidth="13"/>
  <path d="M205 790 V520 Q280 410 355 520 V790" fill="#26333a" stroke="#c7aa83" strokeWidth="12"/>
  <circle cx="280" cy="315" r="67" fill="#29343a" stroke="#c8a980" strokeWidth="14"/>
  {Array.from({length:12},(_,i)=><path key={i} d="M280 248 V382" stroke="#a98b69" strokeWidth="5" transform={`rotate(${i*30} 280 315)`}/>)}
  <path d="M280 20 V-35 M260 0 H300" stroke="#d7c09c" strokeWidth="12"/>
  {Array.from({length:7},(_,i)=><rect key={i} x="140" y={390+i*53} width="280" height="9" fill="#4a4138" opacity=".7"/>)}
</svg>;

const Dancer = ({x,y,scale,frame,index,opacity=1}:{x:number;y:number;scale:number;frame:number;index:number;opacity?:number}) => {
  const sway = Math.sin(frame/8+index*1.7)*24;
  const arm = Math.sin(frame/7+index)*36;
  const spin = Math.sin(frame/13+index)*11;
  const coat = ["#7f3535","#334e5d","#92734c","#4e5547","#704b67"][index%5];
  return <g transform={`translate(${x+sway} ${y}) scale(${scale}) rotate(${spin} 0 -95)`} opacity={opacity}>
    <ellipse cx="0" cy="0" rx="34" ry="13" fill="#070b10" opacity=".45"/>
    <path d="M-20 -105 Q-55 -70 -42 -10 L-62 0 Q0 26 62 0 L42 -10 Q55 -70 20 -105Z" fill={coat} stroke="#171c20" strokeWidth="5"/>
    <circle cx="0" cy="-137" r="24" fill="#bd9877"/>
    <path d="M-26 -151 Q-4 -182 27 -151 L24 -166 Q0 -195 -28 -163Z" fill="#473a31"/>
    <path d={`M-20 -92 Q-62 -120 ${-82-arm} -155`} stroke="#bd9877" strokeWidth="14" strokeLinecap="round" fill="none"/>
    <path d={`M20 -92 Q62 -122 ${82+arm} -151`} stroke="#bd9877" strokeWidth="14" strokeLinecap="round" fill="none"/>
    <path d="M-17 -8 L-31 50 M17 -8 L31 50" stroke="#302b28" strokeWidth="15" strokeLinecap="round"/>
    <path d="M-31 50 l-20 8 M31 50 l20 8" stroke="#171b20" strokeWidth="12" strokeLinecap="round"/>
  </g>;
};

const Crowd = ({frame,chapter}:{frame:number;chapter:number}) => <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position:"absolute",inset:0}}>
  {Array.from({length: chapter<2?5:chapter<4?12:chapter<8?20:8},(_,i)=>{
    const x=90+(i%10)*190+(seed(i+2)-.5)*55;
    const y=900+(Math.floor(i/10))*100;
    return <Dancer key={i} x={x} y={y} scale={.65+(i%3)*.14} frame={frame} index={i}/>;
  })}
</svg>;

const ChapterArt = ({frame,chapter}:{frame:number;chapter:number}) => {
  if(chapter===0||chapter===7||chapter===10||chapter===11) return <div style={{position:"absolute",right:160,bottom:120,opacity:.9,transform:`scale(${1+Math.sin(frame/80)*.015})`}}><Cathedral frame={frame}/></div>;
  if(chapter===1) return <div style={{position:"absolute",left:180,bottom:120,transform:`translateY(${Math.sin(frame/9)*8}px) scale(1.2)`}}><svg width="360" height="520" viewBox="0 0 360 520"><Dancer x={180} y={470} scale={1.6} frame={frame} index={2}/></svg></div>;
  if(chapter===8) return <div style={{position:"absolute",right:230,bottom:170,width:450,height:450,border:"2px solid rgba(220,190,145,.5)",borderRadius:"50%",display:"grid",placeItems:"center",fontSize:190,color:"#e1c59b",opacity:.8}}>?</div>;
  return null;
};

const TitleCard = ({frame,chapter}:{frame:number;chapter:number}) => {
  const c=chapters[chapter];
  const local=frame-(chapter*1500);
  const titleOpacity=interpolate(local,[0,45,1380,1490],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const rise=interpolate(local,[0,80],[55,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  return <div style={{position:"absolute",left:150,top:160,width:chapter===0?1050:1120,opacity:titleOpacity,transform:`translateY(${rise}px)`,zIndex:5}}>
    <div style={{width:110,height:7,background:c.tone,marginBottom:28,boxShadow:`0 0 20px ${c.tone}`}}/>
    <div style={{fontFamily:"Georgia,serif",fontSize:chapter===0?76:65,fontWeight:700,color:"#f3e7d3",letterSpacing:1,lineHeight:1.08,textShadow:"0 6px 25px rgba(0,0,0,.65)"}}>{c.title}</div>
    <div style={{fontFamily:"Arial,sans-serif",fontSize:26,letterSpacing:5,color:c.tone,marginTop:24,fontWeight:600}}>{c.sub}</div>
  </div>;
};

const Scene = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const chapter=clamp(Math.floor(frame/1500),0,11);
  const local=frame%1500;
  const dark=chapter===5||chapter===6;
  const vignette=chapter<2?.45:.7;
  const pulse=1+Math.sin(frame/42)*.008;
  return <AbsoluteFill style={{background:"#101820",overflow:"hidden"}}>
    <City frame={frame} chapter={chapter}/>
    <div style={{position:"absolute",inset:0,background:`linear-gradient(90deg,rgba(5,9,13,${vignette}) 0%,rgba(5,9,13,.1) 65%,rgba(5,9,13,.22) 100%)`}}/>
    <ChapterArt frame={frame} chapter={chapter}/>
    <Crowd frame={frame} chapter={chapter}/>
    <TitleCard frame={frame} chapter={chapter}/>
    <div style={{position:"absolute",right:90,top:70,fontFamily:"Georgia,serif",fontSize:19,letterSpacing:4,color:"#e4d3b6",opacity:.62}}>СТРАСБУРГ • 1518</div>
    {chapter===4||chapter===5 ? <div style={{position:"absolute",left:0,right:0,bottom:70,textAlign:"center",fontFamily:"Georgia,serif",fontSize:30,color:"#ead8bb",fontStyle:"italic",opacity:fade(local,240,1260)}}>«Музыка должна была остановить танец…»</div>:null}
    {chapter===8 ? <div style={{position:"absolute",left:160,bottom:120,width:740,fontFamily:"Georgia,serif",fontSize:34,lineHeight:1.5,color:"#e8d8c0",opacity:fade(local,160,1300)}}>«Когда объяснения нет, страх начинает звучать громче фактов.»</div>:null}
    <div style={{position:"absolute",left:0,right:0,bottom:0,height:8,background:"rgba(255,255,255,.12)"}}>
      <div style={{height:"100%",width:`${(frame/DURATION)*100}%`,background:"#c3a06d",boxShadow:"0 0 14px #c3a06d"}}/>
    </div>
    <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.65) 100%)",pointerEvents:"none"}}/>
    <Grain frame={frame}/>
    <Audio src={staticFile("music.wav")} volume={0.22}/>
    <Audio src={staticFile("narration.wav")} volume={1} />
  </AbsoluteFill>;
};

export const DancingPlagueComposition: React.FC = () => (
  <Composition id="DANCING-PLAGUE" component={Scene} durationInFrames={DURATION} fps={FPS} width={W} height={H}/>
);
