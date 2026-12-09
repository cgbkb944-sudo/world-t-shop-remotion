import React from "react";
import { AbsoluteFill, Composition, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";

const W = 1080;
const H = 1920;
const C = {
  navy: "#061426",
  deep: "#020914",
  blue: "#087fbd",
  cyan: "#42e8ff",
  mint: "#6dffd3",
  white: "#f5fbff",
  gold: "#ffd77a",
};

const snow = Array.from({ length: 64 }, (_, i) => ({
  x: (i * 157 + 43) % W,
  y: (i * 293 + 71) % H,
  r: 2 + (i % 5),
  speed: 1.2 + (i % 4) * 0.55,
  delay: i % 30,
}));

const fade = (f: number, a: number, b: number) =>
  interpolate(f, [a, a + 12, b - 12, b], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const Text = ({ children, size = 58, color = C.white, weight = 800, style = {} }: any) => (
  <div style={{ fontFamily: "Arial, sans-serif", fontSize: size, color, fontWeight: weight, lineHeight: 1.12, letterSpacing: -1.5, textAlign: "center", ...style }}>{children}</div>
);

const Glow = ({ children, style = {} }: any) => (
  <div style={{ textShadow: "0 0 22px rgba(66,232,255,.55), 0 0 55px rgba(8,127,189,.35)", ...style }}>{children}</div>
);

const Snow = ({ frame }: { frame: number }) => (
  <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
    {snow.map((s, i) => {
      const y = (s.y + frame * s.speed * 2.2) % (H + 80) - 40;
      const x = s.x + Math.sin((frame + s.delay) / 28) * 18;
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: s.r, height: s.r, borderRadius: 99, background: "#dff8ff", opacity: 0.35 + (i % 5) * 0.12, boxShadow: "0 0 9px #bdefff" }} />;
    })}
  </AbsoluteFill>
);

const City = () => (
  <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center" }}>
    <svg width="100%" height="45%" viewBox="0 0 1080 800" preserveAspectRatio="xMidYMax slice">
      <defs><linearGradient id="bld" x2="0" y2="1"><stop stopColor="#123b5a"/><stop offset="1" stopColor="#061426"/></linearGradient></defs>
      {Array.from({ length: 11 }, (_, i) => {
        const x = i * 105 - 10, h = 260 + (i * 79) % 310;
        return <g key={i}><rect x={x} y={800-h} width="92" height={h} rx="8" fill="url(#bld)" stroke="#1b6383" strokeOpacity=".55"/>
          {Array.from({ length: 4 }, (_, j) => <g key={j}>{Array.from({ length: 5 }, (_, k) => <rect key={k} x={x+13+k*15} y={800-h+24+j*42} width="6" height="13" rx="2" fill={(i+j+k)%3===0 ? "#ffd77a" : "#38bde8"} opacity=".8"/>)}</g>)}
        </g>;
      })}
      <path d="M0 785 Q270 740 540 780 T1080 760 V800 H0Z" fill="#d9f6ff" opacity=".8"/>
    </svg>
  </AbsoluteFill>
);

const Cat = ({ frame, scale = 1 }: { frame: number; scale?: number }) => {
  const bob = Math.sin(frame / 8) * 10;
  return <div style={{ width: 430*scale, height: 500*scale, position: "relative", transform: `translateY(${bob}px)` }}>
    <div style={{ position: "absolute", width: "72%", height: "70%", left: "14%", top: "23%", borderRadius: "48% 48% 42% 42%", background: "radial-gradient(circle at 45% 28%, #27384a, #080d17 68%)", boxShadow: "0 0 50px rgba(0,0,0,.7)" }}/>
    <div style={{ position: "absolute", width: "76%", height: "60%", left: "12%", top: "0%", borderRadius: "48% 48% 46% 46%", background: "radial-gradient(circle at 50% 40%, #26384a, #090e18 70%)" }}/>
    <div style={{ position: "absolute", left: "10%", top: "-2%", width: 0, height: 0, borderLeft: "68px solid transparent", borderRight: "20px solid transparent", borderBottom: "145px solid #111b29", transform: "rotate(-12deg)" }}/>
    <div style={{ position: "absolute", right: "8%", top: "-2%", width: 0, height: 0, borderLeft: "20px solid transparent", borderRight: "68px solid transparent", borderBottom: "145px solid #111b29", transform: "rotate(12deg)" }}/>
    <div style={{ position: "absolute", left: "23%", top: "38%", width: "18%", height: "7%", borderRadius: "50%", background: C.cyan, boxShadow: "0 0 28px #42e8ff" }}/>
    <div style={{ position: "absolute", right: "23%", top: "38%", width: "18%", height: "7%", borderRadius: "50%", background: C.cyan, boxShadow: "0 0 28px #42e8ff" }}/>
    <div style={{ position: "absolute", left: "42%", top: "51%", width: "16%", height: "9%", borderRadius: "50%", background: "#f29bb2", clipPath: "polygon(50% 100%,0 0,100% 0)" }}/>
    <div style={{ position: "absolute", left: "28%", top: "65%", width: "44%", height: "16%", borderRadius: "0 0 28px 28px", background: "#102e43", border: "3px solid #42e8ff", color: C.cyan, font: "bold 18px Arial", display: "flex", justifyContent: "center", alignItems: "center", letterSpacing: 2 }}>WORLD TG</div>
    <div style={{ position: "absolute", left: "30%", top: "-12%", width: "42%", height: "18%", background: "#c91f39", borderRadius: "60% 60% 15% 15%", transform: "rotate(-7deg)", boxShadow: "0 8px 18px #020914" }}/>
    <div style={{ position: "absolute", left: "61%", top: "-25%", width: "18%", height: "18%", background: "#f5fbff", borderRadius: "50%", boxShadow: "0 0 15px white" }}/>
    <div style={{ position: "absolute", left: "24%", top: "2%", width: "55%", height: "6%", background: "#f5fbff", borderRadius: 99, boxShadow: "0 0 15px white" }}/>
  </div>;
};

const Scene = ({ frame, start, end, children }: any) => (
  <AbsoluteFill style={{ opacity: fade(frame, start, end), justifyContent: "center", alignItems: "center", padding: 70, gap: 30 }}>{children}</AbsoluteFill>
);

const Video = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pulse = 1 + Math.sin(frame / 9) * 0.025;
  const intro = frame < 210;
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 38%, #123a58 0%, ${C.navy} 48%, ${C.deep} 100%)`, color: C.white, overflow: "hidden" }}>
    <City />
    <Snow frame={frame}/>
    <Scene frame={frame} start={0} end={210}>
      {frame < 90 ? <>
        <Text size={42} color={C.cyan}>НОВОГОДНЯЯ ИСТОРИЯ</Text>
        <Text size={76}>ПРАЗДНИК УЖЕ БЛИЗКО…</Text>
        <div style={{ fontSize: 110 }}>🎄 🎁 ❄️</div>
      </> : <>
        <Text size={50}>ПОХОЖЕ, КТО-ТО ЗАБЫЛ</Text>
        <Text size={76} color={C.gold}>ПОДАРКИ!</Text>
        <Cat frame={frame} scale={0.88}/>
        <Text size={38} color={C.cyan}>«Ты чего такой грустный?»</Text>
      </>}
    </Scene>
    <Scene frame={frame} start={205} end={430}>
      <Cat frame={frame} scale={1.05}/>
      <Text size={48}>«А ТЫ ЗНАЛ, ЧТО…»</Text>
      <Glow><Text size={76} color={C.cyan}>ПОДАРКИ МОЖНО НАЙТИ</Text></Glow>
      <Text size={72}>В WORLD TG SHOP?</Text>
    </Scene>
    <Scene frame={frame} start={420} end={665}>
      <Text size={46} color={C.mint}>ВЫБИРАЙ СВОЁ</Text>
      <div style={{ display: "flex", flexDirection: "column", gap: 26, width: "100%" }}>
        {["⭐ TELEGRAM STARS","💎 TELEGRAM PREMIUM","🎮 ИГРОВЫЕ КЛЮЧИ"].map((item,i)=><div key={item} style={{ padding: "30px 26px", borderRadius: 28, background: "linear-gradient(100deg,rgba(10,65,95,.95),rgba(8,25,44,.95))", border: "2px solid rgba(66,232,255,.7)", boxShadow: "0 0 26px rgba(66,232,255,.18)", font: "800 42px Arial", textAlign: "center", transform: `scale(${1+Math.sin((frame+i*8)/10)*.012})` }}>{item}</div>)}
      </div>
      <Text size={35} color={C.white}>УДОБНО. БЫСТРО. В TELEGRAM.</Text>
    </Scene>
    <Scene frame={frame} start={650} end={900}>
      <div style={{ transform: `scale(${pulse})`, textAlign: "center" }}>
        <div style={{ fontSize: 90, marginBottom: 15 }}>🐈‍⬛ 🎄</div>
        <Glow><Text size={88} color={C.cyan}>WORLD TG SHOP</Text></Glow>
        <Text size={42}>ТВОЙ МАГАЗИН ПРЯМО В TELEGRAM</Text>
        <div style={{ margin: "48px auto 28px", padding: "25px 35px", borderRadius: 28, background: "linear-gradient(90deg,#087fbd,#0a526f)", border: "2px solid #69eaff", font: "bold 46px Arial", boxShadow: "0 0 45px rgba(66,232,255,.35)" }}>@World_tg_shop_bot</div>
        <Text size={34} color={C.gold}>ЗАГЛЯНИ И ВЫБЕРИ ПОДАРОК!</Text>
      </div>
    </Scene>
    <AbsoluteFill style={{ pointerEvents: "none", border: "5px solid rgba(66,232,255,.28)", boxShadow: "inset 0 0 90px rgba(8,127,189,.16)" }}/>
  </AbsoluteFill>;
};

export const RemotionRoot: React.FC = () => (
  <Composition id="WORLD-TG-SHOP" component={Video} durationInFrames={900} fps={30} width={W} height={H}/>
);
