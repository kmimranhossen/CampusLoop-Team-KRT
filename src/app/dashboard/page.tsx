
"use client";

import {
  useEffect,
  useState,
  type CSSProperties,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
} from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

/* ================= API Types ================= */

interface APIProduct {
  id: number;
  title: string;
  description: string | null;
  price: number;
  category: string;
  condition: string;
  image_url: string | null;
  is_available: boolean;
  seller_id: number;
}

/* ================= Styles ================= */

const css = `
@import url("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Figtree:wght@400;500;600&display=swap");

:root{
  --bg:#f3f5f0;
  --surface:#ffffff;
  --line:#e3e8df;
  --ink:#10261b;
  --muted:#6b7a70;
  --side:#0d2a1c;
  --side-ink:#d6e6da;
  --side-muted:#7f9a89;
  --brand:#1f5c3b;
  --lime:#d4f06a;
  --danger:#b4453a;
  --shadow:0 1px 2px rgba(16,38,27,.05),0 8px 24px -12px rgba(16,38,27,.12);
  --display:"Bricolage Grotesque","Segoe UI",system-ui,sans-serif;
  --body:"Figtree","Segoe UI",system-ui,sans-serif;
  color-scheme:light;
}

@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    --bg:#0a1510;
    --surface:#12211a;
    --line:#203428;
    --ink:#e8f1ea;
    --muted:#8aa093;
    --side:#07120d;
    --shadow:0 1px 2px rgba(0,0,0,.3),0 8px 24px -12px rgba(0,0,0,.5);
    color-scheme:dark;
  }
}

:root[data-theme="dark"]{
  --bg:#0a1510;
  --surface:#12211a;
  --line:#203428;
  --ink:#e8f1ea;
  --muted:#8aa093;
  --side:#07120d;
  --shadow:0 1px 2px rgba(0,0,0,.3),0 8px 24px -12px rgba(0,0,0,.5);
  color-scheme:dark;
}

*,*::before,*::after{box-sizing:border-box;margin:0}
html{height:100%;scroll-padding-top:env(safe-area-inset-top,0px)}
body{
  min-height:100%;
  background:var(--bg);
  color:var(--ink);
  font:400 15px/1.5 var(--body);
  padding-top:env(safe-area-inset-top,0px);
  padding-bottom:env(safe-area-inset-bottom,0px)
}
a{color:inherit;text-decoration:none}
button{font:inherit;cursor:pointer}
:focus-visible{outline:2px solid var(--lime);outline-offset:2px}

.app{display:grid;grid-template-columns:260px 1fr;min-height:100vh}

/* Sidebar */

.side{
  background:var(--side);
  color:var(--side-ink);
  position:sticky;
  top:0;
  height:100vh;
  height:100dvh;
  overflow-y:auto;
  display:flex;
  flex-direction:column;
  padding:22px 16px
}

.logo{display:flex;align-items:center;gap:12px;padding:0 8px 26px}
.logo-mark{
  width:40px;height:40px;border-radius:12px;
  background:var(--lime);color:var(--side);
  display:grid;place-items:center;
  font:800 22px var(--display)
}
.logo b{display:block;font:700 18px/1.1 var(--display);color:#fff}
.logo span{font-size:12px;color:var(--side-muted)}
.group{font-size:12px;color:var(--side-muted);padding:14px 10px 6px}
.nav{display:flex;flex-direction:column;gap:2px}
.nav a{
  display:flex;align-items:center;gap:12px;
  padding:10px 12px;border-radius:10px;
  color:var(--side-ink);font-weight:500;transition:background .15s
}
.nav a svg{width:18px;height:18px;flex:none;opacity:.8}
.nav a:hover{background:rgba(255,255,255,.06)}
.nav a.on{background:rgba(212,240,106,.12);color:var(--lime)}
.nav a.on svg{opacity:1}
.nav .badge{
  margin-left:auto;background:var(--lime);color:var(--side);
  font-size:11px;font-weight:700;padding:1px 7px;border-radius:99px
}
.tip{
  margin-top:auto;padding:16px;border-radius:14px;
  background:rgba(255,255,255,.05);
  border:1px solid rgba(255,255,255,.07);
  font-size:13px;color:var(--side-muted)
}
.tip b{
  display:block;color:#fff;
  font:700 15px var(--display);margin-bottom:4px
}
.user{
  display:flex;align-items:center;gap:10px;
  margin-top:14px;padding-top:14px;
  border-top:1px solid rgba(255,255,255,.08)
}
.avatar{
  width:38px;height:38px;border-radius:50%;
  background:var(--lime);color:var(--side);
  display:grid;place-items:center;
  font:700 15px var(--display);flex:none
}
.user div{line-height:1.25;min-width:0}
.user b{font-size:14px;color:#fff;font-weight:600}
.user small{display:block;font-size:12px;color:var(--side-muted)}
.out{
  margin-left:auto;width:36px;height:36px;border-radius:10px;
  border:1px solid rgba(255,255,255,.12);
  background:transparent;color:var(--side-ink);
  display:grid;place-items:center
}
.out:hover{background:var(--danger);border-color:var(--danger)}
.out svg{width:16px;height:16px}

/* Main */

main{min-width:0}
.top{
  display:flex;align-items:center;gap:14px;
  padding:20px 36px;background:var(--surface);
  border-bottom:1px solid var(--line);
  position:sticky;top:0;z-index:5
}
.menu{
  display:none;width:40px;height:40px;border-radius:10px;
  border:1px solid var(--line);
  background:var(--surface);color:var(--ink)
}
.top h1{font:800 26px/1.1 var(--display);letter-spacing:-.02em}
.top p{font-size:13px;color:var(--muted)}
.search{
  margin-left:auto;display:flex;align-items:center;gap:8px;
  background:var(--bg);border:1px solid var(--line);
  border-radius:12px;padding:9px 14px;width:min(320px,100%);
  color:var(--muted)
}
.search input{
  border:0;background:none;outline:0;color:var(--ink);
  font:inherit;width:100%
}
.icon-btn{
  width:40px;height:40px;border-radius:12px;
  border:1px solid var(--line);background:var(--surface);
  color:var(--ink);display:grid;place-items:center;position:relative
}
.icon-btn svg{width:18px;height:18px}
.content{padding:32px 36px 48px;max-width:1360px}

/* Hero */

.hero{
  position:relative;overflow:hidden;border-radius:28px;
  padding:56px 56px;min-height:340px;color:#fff;
  background:radial-gradient(900px 400px at 85% 10%,#3f8a5f 0%,transparent 60%),linear-gradient(135deg,#0f3322,#1f5c3b);
  display:flex;flex-direction:column;justify-content:center
}
.hero small{
  display:inline-flex;align-items:center;gap:8px;
  font-size:13px;color:#bfe3cc;margin-bottom:18px
}
.dot{
  width:8px;height:8px;border-radius:50%;
  background:var(--lime);
  box-shadow:0 0 0 4px rgba(212,240,106,.2)
}
.hero h2{
  font:800 clamp(32px,4.4vw,54px)/1.04 var(--display);
  letter-spacing:-.03em;max-width:12ch
}
.hero h2 em{display:block;font-style:normal;color:var(--lime)}
.hero p{max-width:46ch;margin-top:16px;color:#cfe5d6;font-size:16px}
.cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.btn{
  display:inline-flex;align-items:center;gap:8px;
  padding:12px 20px;border-radius:12px;font-weight:600;
  border:1px solid transparent;transition:transform .15s
}
.btn:hover{transform:translateY(-1px)}
.btn.p{background:var(--lime);color:#10261b}
.btn.g{border-color:rgba(255,255,255,.3);color:#fff;background:rgba(255,255,255,.06)}

/* Loop */

.loop{
  position:absolute;right:-40px;top:50%;width:460px;height:460px;
  transform:translateY(-50%);pointer-events:none
}
.ring{
  position:absolute;inset:0;border-radius:50%;
  border:1.5px dashed rgba(212,240,106,.35);
  animation:spin 40s linear infinite
}
.ring.r2{
  inset:70px;border-style:solid;
  border-color:rgba(255,255,255,.12);
  animation-direction:reverse;animation-duration:30s
}
.ring .chip{
  position:absolute;width:52px;height:52px;border-radius:16px;
  background:#f3f5f0;display:grid;place-items:center;
  font-size:24px;box-shadow:0 10px 24px rgba(0,0,0,.25);
  animation:spin 40s linear infinite reverse
}
.ring .c1{top:-26px;left:50%;margin-left:-26px}
.ring .c2{bottom:40px;right:30px}
.ring .c3{bottom:40px;left:30px}
.r2 .chip{animation-duration:30s;animation-direction:normal}
.core{
  position:absolute;inset:150px;border-radius:28px;
  background:rgba(255,255,255,.1);
  border:1px solid rgba(255,255,255,.2);
  backdrop-filter:blur(8px);display:grid;
  place-content:center;text-align:center;padding:14px;
  transform:rotate(-6deg)
}
.core b{font:800 22px/1.1 var(--display)}
.core span{font-size:12px;color:#bfe3cc;margin-top:6px}
@keyframes spin{to{transform:rotate(360deg)}}

/* Stats */

.sec{
  display:flex;align-items:end;justify-content:space-between;
  margin:40px 0 16px;gap:12px;flex-wrap:wrap
}
.sec h3{font:700 22px var(--display);letter-spacing:-.01em}
.sec p{font-size:13px;color:var(--muted)}
.live{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--brand)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.stat{
  background:var(--surface);border:1px solid var(--line);
  border-radius:20px;padding:22px;box-shadow:var(--shadow);
  display:flex;flex-direction:column;gap:2px;transition:border-color .2s
}
.stat:hover{border-color:var(--brand)}
.stat .ic{
  width:42px;height:42px;border-radius:12px;
  display:grid;place-items:center;margin-bottom:18px
}
.stat .ic svg{width:20px;height:20px}
.i1{background:#e2f2e8;color:#1f5c3b}
.i2{background:#fdeed9;color:#b4690e}
.i3{background:#e4eafc;color:#3a55b4}
.i4{background:#ece4fa;color:#6a45b0}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]) .ic{filter:brightness(.9)}
}
.stat .n{font:800 36px/1 var(--display);letter-spacing:-.03em}
.stat .l{font-weight:600;margin-top:8px}
.stat .d{font-size:13px;color:var(--muted)}
.stat .go{margin-top:14px;font-size:13px;font-weight:600;color:var(--brand)}
.stat .go:hover{text-decoration:underline}

/* Panels */

.grid2{display:grid;grid-template-columns:1.6fr 1fr;gap:18px;margin-top:18px}
.panel{
  background:var(--surface);border:1px solid var(--line);
  border-radius:20px;padding:24px;box-shadow:var(--shadow)
}
.panel h4{font:700 18px var(--display);margin-bottom:16px}
.item{
  display:flex;align-items:center;gap:14px;
  padding:12px;border:1px solid var(--line);border-radius:14px;
  min-width:0
}
.thumb{
  width:52px;height:52px;border-radius:12px;
  background:#e2f2e8;display:grid;place-items:center;
  font-size:24px;flex:none
}
.item b{display:block}
.item small{color:var(--muted)}
.item .price{margin-left:auto;font:700 18px var(--display)}
.tag{
  font-size:12px;font-weight:600;background:#e2f2e8;
  color:#1f5c3b;padding:3px 10px;border-radius:99px;margin-left:8px
}
.tag.sold{background:#fdeed9;color:#b4690e}
.empty{
  margin-top:12px;padding:18px;border:1.5px dashed var(--line);
  border-radius:14px;color:var(--muted);font-size:14px;
  display:flex;justify-content:space-between;
  align-items:center;gap:12px;flex-wrap:wrap
}
.steps{list-style:none;padding:0;display:grid;gap:14px}
.steps li{display:flex;gap:12px;font-size:14px;color:var(--muted)}
.steps li b{color:var(--ink);display:block}
.steps .chk{
  width:22px;height:22px;border-radius:50%;flex:none;
  display:grid;place-items:center;font-size:12px;
  border:1.5px solid var(--line)
}
.steps .done .chk{background:var(--brand);border-color:var(--brand);color:#fff}

/* Responsive */

@media (max-width:1100px){
  .stats{grid-template-columns:repeat(2,1fr)}
  .grid2{grid-template-columns:1fr}
  .loop{opacity:.35}
}
@media (max-width:860px){
  .app{grid-template-columns:1fr}
  .side{
    position:fixed;inset:0 auto 0 0;width:270px;z-index:20;
    transform:translateX(-100%);transition:transform .25s
  }
  .side.open{transform:none}
  .menu{display:grid;place-items:center}
  .top,.content{padding-left:18px;padding-right:18px}
  .search{display:none}
  .hero{padding:36px 26px}
}
@media (max-width:520px){
  .stats{grid-template-columns:1fr}
  .top h1{font-size:22px}
  .item{flex-wrap:wrap}
  .item .acts{width:100%;justify-content:flex-end}
}
@media (prefers-reduced-motion:reduce){
  .ring,.ring .chip{animation:none}
  .btn,.side{transition:none}
}

/* Extra UI */

.theme .sun{display:none}
:root[data-theme="dark"] .theme .moon{display:none}
:root[data-theme="dark"] .theme .sun{display:block}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]) .theme .moon{display:none}
  :root:not([data-theme="light"]) .theme .sun{display:block}
}
.fchips{display:flex;gap:8px;flex-wrap:wrap}
.fc{
  padding:7px 16px;border-radius:99px;
  border:1px solid var(--line);background:var(--surface);
  color:var(--ink);font-weight:600;font-size:13px
}
.fc[aria-pressed="true"]{background:var(--brand);border-color:var(--brand);color:#fff}
.pgrid{
  display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));
  gap:18px;margin-top:4px
}
.pcard{
  background:var(--surface);border:1px solid var(--line);
  border-radius:20px;overflow:hidden;box-shadow:var(--shadow);
  display:flex;flex-direction:column
}
.pimg{
  height:130px;display:grid;place-items:center;
  font-size:52px;position:relative
}
.pimg .cond{
  position:absolute;left:12px;top:12px;font-size:12px;
  font-weight:600;background:rgba(255,255,255,.85);
  color:#10261b;padding:2px 10px;border-radius:99px
}
.wish{
  position:absolute;right:10px;top:10px;width:34px;height:34px;
  border-radius:50%;border:0;background:rgba(255,255,255,.9);
  color:#10261b;font-size:16px
}
.wish[aria-pressed="true"]{background:var(--danger);color:#fff}
.pbody{padding:14px 16px 16px;display:flex;flex-direction:column;gap:2px;flex:1}
.pbody b{font-weight:600}
.pbody small{color:var(--muted)}
.prow{display:flex;align-items:center;justify-content:space-between;margin-top:12px}
.prow strong{font:800 20px var(--display)}
.prow button{
  border:0;border-radius:10px;background:var(--lime);
  color:#10261b;font-weight:600;padding:7px 14px
}
.bars{display:flex;align-items:flex-end;gap:12px;height:170px;padding-top:8px}
.bar{
  flex:1;display:flex;flex-direction:column;align-items:center;
  gap:8px;height:100%;justify-content:flex-end;
  font-size:12px;color:var(--muted)
}
.bar i{
  display:block;width:100%;max-width:44px;border-radius:10px 10px 4px 4px;
  background:var(--line);height:var(--h);transition:background .2s
}
.bar:hover i,.bar.peak i{background:var(--brand)}
.bar em{font-style:normal;font-weight:600;color:var(--ink)}
.msg{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}
.msg:last-child{border:0}
.msg .avatar{background:#e2f2e8;color:#1f5c3b}
.msg b{display:block;font-size:14px}
.msg small{color:var(--muted)}
.msg time{margin-left:auto;font-size:12px;color:var(--muted)}
.toast{
  position:fixed;left:50%;
  bottom:calc(24px + env(safe-area-inset-bottom,0px));
  transform:translate(-50%,20px);background:var(--ink);
  color:var(--bg);padding:10px 18px;border-radius:12px;
  font-weight:600;opacity:0;pointer-events:none;
  transition:.25s;z-index:50
}
.toast.show{opacity:1;transform:translate(-50%,0)}
.view[hidden]{display:none}
.scrim{display:none}
@media (max-width:860px){
  .scrim.on{display:block;position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:15}
}
.form{display:grid;gap:16px;max-width:560px}
.form label{display:grid;gap:6px;font-weight:600;font-size:14px}
.form input,.form select{
  font:inherit;padding:11px 14px;border-radius:12px;
  border:1px solid var(--line);background:var(--bg);color:var(--ink)
}
.form input:focus,.form select:focus{outline:2px solid var(--brand);outline-offset:1px}
.item .acts{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.item .acts .price{margin:0 8px 0 0}
.mini{
  border:1px solid var(--line);background:var(--surface);
  color:var(--ink);border-radius:10px;padding:6px 12px;
  font-weight:600;font-size:13px
}
.mini.d:hover{background:var(--danger);border-color:var(--danger);color:#fff}
.chat{display:grid;grid-template-columns:260px 1fr;padding:0;overflow:hidden;min-height:440px}
.tl{border-right:1px solid var(--line)}
.th{
  display:flex;gap:12px;align-items:center;padding:14px 16px;
  width:100%;border:0;border-bottom:1px solid var(--line);
  background:none;color:var(--ink);text-align:left
}
.th[aria-current="true"]{background:var(--bg)}
.th .avatar{background:#e2f2e8;color:#1f5c3b}
.th b{display:block;font-size:14px}
.th small{color:var(--muted)}
.th i{
  margin-left:auto;font-style:normal;background:var(--brand);
  color:#fff;font-size:11px;font-weight:700;
  padding:1px 7px;border-radius:99px
}
.cw{display:flex;flex-direction:column;min-width:0}
.bubs{flex:1;padding:20px;display:flex;flex-direction:column;gap:10px;overflow:auto}
.bub{
  max-width:70%;padding:10px 14px;border-radius:16px 16px 16px 4px;
  background:var(--bg);border:1px solid var(--line)
}
.bub.me{
  align-self:flex-end;background:var(--brand);color:#fff;
  border-color:var(--brand);border-radius:16px 16px 4px 16px
}
.cf{display:flex;gap:10px;padding:14px;border-top:1px solid var(--line)}
.cf input{
  flex:1;min-width:0;font:inherit;padding:11px 14px;
  border-radius:12px;border:1px solid var(--line);
  background:var(--bg);color:var(--ink)
}
@media (max-width:700px){
  .chat{grid-template-columns:1fr}
  .tl{border-right:0;border-bottom:1px solid var(--line)}
}
`;

/* ================= Types & Data ================= */

type View =
  | "overview"
  | "marketplace"
  | "listings"
  | "add"
  | "messages"
  | "profile";

type Cat = "Books" | "Electronics" | "Fashion" | "Other";

type Product = {
  n: string;
  c: Cat;
  p: number;
  d: string;
};

type Mine = Product & {
  id: number;
  sold: boolean;
};

type Msg = {
  from: "me" | "them";
  text: string;
};

type Thread = {
  name: string;
  unread: number;
  msgs: Msg[];
};

const TITLES: Record<View, string> = {
  overview: "Dashboard",
  marketplace: "Marketplace",
  listings: "My listings",
  add: "Add product",
  messages: "Messages",
  profile: "My profile",
};

const CATS: Cat[] = [
  "Books",
  "Electronics",
  "Fashion",
  "Other",
];

const EM: Record<Cat, string> = {
  Books: "📘",
  Electronics: "💡",
  Fashion: "🧥",
  Other: "📦",
};

const BG: Record<Cat, string> = {
  Books: "#e4eafc",
  Electronics: "#fdeed9",
  Fashion: "#e2f2e8",
  Other: "#ece4fa",
};

const WEEK = [
  ["Mon", 30],
  ["Tue", 45],
  ["Wed", 38],
  ["Thu", 70],
  ["Fri", 100],
  ["Sat", 62],
  ["Sun", 48],
] as const;

/* ================= Icons ================= */

function Icon({
  children,
  size = 18,
}: {
  children: ReactNode;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const I = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  list: (
    <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </>
  ),
  bell: (
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
  ),
  check: <path d="m5 12 5 5 9-10" />,
  taka: <path d="M8 4v12a4 4 0 1 0 4-4H7M6 8h8" />,
  out: <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  moon: <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
};

/* ================= Product Card ================= */

function ProductCard({
  p,
  saved,
  onSave,
  onMessage,
}: {
  p: Product;
  saved: boolean;
  onSave: () => void;
  onMessage: () => void;
}) {
  return (
    <article className="pcard">
      <div className="pimg" style={{ background: BG[p.c] }}>
        {EM[p.c]}

        <span className="cond">{p.c}</span>

        <button
          type="button"
          className="wish"
          aria-pressed={saved}
          aria-label={`Save ${p.n}`}
          onClick={onSave}
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>

      <div className="pbody">
        <b>{p.n}</b>
        <small>{p.d}</small>

        <div className="prow">
          <strong>৳{p.p}</strong>

          <button type="button" onClick={onMessage}>
            Message
          </button>
        </div>
      </div>
    </article>
  );
}

/* ================= Category Chips ================= */

function Chips({
  value,
  onChange,
  label,
}: {
  value: "All" | Cat;
  onChange: (c: "All" | Cat) => void;
  label: string;
}) {
  return (
    <div className="fchips" role="group" aria-label={label}>
      {(["All", ...CATS] as const).map((c) => (
        <button
          type="button"
          key={c}
          className="fc"
          aria-pressed={c === value}
          onClick={() => onChange(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
}

/* ================= Dashboard Page ================= */

export default function DashboardPage() {
  const [view, setView] = useState<View>("overview");
  const [open, setOpen] = useState(false);

  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  const [name, setName] = useState("imran");
  const [nameDraft, setNameDraft] = useState("imran");

  const [query, setQuery] = useState("");

  const [cat, setCat] = useState<"All" | Cat>("All");
  const [cat2, setCat2] = useState<"All" | Cat>("All");

  const [saved, setSaved] = useState<Record<string, boolean>>({});

  const [products, setProducts] = useState<APIProduct[]>([]);
  const [myProducts, setMyProducts] = useState<APIProduct[]>([]);

  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const handleLogout = () => {
  localStorage.removeItem("campusloop_token");
  setToast("Logged out successfully");
  window.location.href = "/login";
};
  const [form, setForm] = useState({
    n: "",
    p: "",
    c: "Books" as Cat,
    d: "Like new",
    description: "",
  });

  const [editForm, setEditForm] = useState({
    n: "",
    p: "",
    c: "Books" as Cat,
    d: "Like new",
    description: "",
  });

  const [threads, setThreads] = useState<Thread[]>([
    {
      name: "Rafi",
      unread: 1,
      msgs: [
        {
          from: "them",
          text: "Is the price negotiable?",
        },
      ],
    },
    {
      name: "Nusrat",
      unread: 1,
      msgs: [
        {
          from: "them",
          text: "Can we meet at the library?",
        },
      ],
    },
  ]);

  const [cur, setCur] = useState(0);
  const [draft, setDraft] = useState("");
  const [toast, setToast] = useState("");

  /* ================= Fetch Products ================= */

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setProductsLoading(true);
        setProductsError("");

        const token = localStorage.getItem("campusloop_token");

        // Fetch all marketplace products
        const productsResponse = await fetch(
          `${API_URL}/products/`
        );

        if (!productsResponse.ok) {
          throw new Error("Failed to load marketplace products");
        }

        const productsData: APIProduct[] =
          await productsResponse.json();

        setProducts(productsData);

        // Fetch logged-in user's products
        if (token) {
          const myResponse = await fetch(
            `${API_URL}/products/my`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (!myResponse.ok) {
            throw new Error("Failed to load your listings");
          }

          const myData: APIProduct[] =
            await myResponse.json();

          setMyProducts(myData);
        } else {
          setMyProducts([]);
        }
      } catch (error) {
        setProductsError(
          error instanceof Error
            ? error.message
            : "Something went wrong"
        );
      } finally {
        setProductsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  /* ================= Routing ================= */

  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1) as View;

      setView(h in TITLES ? h : "overview");
    };

    read();

    window.addEventListener("hashchange", read);

    return () => {
      window.removeEventListener("hashchange", read);
    };
  }, []);

  const go = (v: View) => {
    try {
      history.replaceState(null, "", `#${v}`);
    } catch {
      // Ignore history errors
    }

    setView(v);
    setOpen(false);
    window.scrollTo(0, 0);
  };

  /* ================= Theme ================= */

  useEffect(() => {
    const root = document.documentElement;

    if (theme) {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
  }, [theme]);

  const toggleTheme = () => {
    const now =
      theme ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");

    setTheme(now === "dark" ? "light" : "dark");
  };

  /* ================= Toast ================= */

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast("");
    }, 2500);

    return () => clearTimeout(timer);
  }, [toast]);

  /* ================= Messages ================= */

  useEffect(() => {
    if (view === "messages") {
      setThreads((ts) =>
        ts.map((t, i) =>
          i === cur ? { ...t, unread: 0 } : t
        )
      );
    }
  }, [view, cur]);

  /* ================= Derived Data ================= */

  const myListings: Mine[] = myProducts.map((p) => ({
    id: p.id,
    n: p.title,
    c: (
      ["Books", "Electronics", "Fashion", "Other"].includes(
        p.category
      )
        ? p.category
        : "Other"
    ) as Cat,
    p: p.price,
    d: [p.condition, p.description]
      .filter(Boolean)
      .join(" · "),
    sold: !p.is_available,
  }));

  const activeListings = myListings.filter((p) => !p.sold);

  const unread = threads.reduce(
    (s, t) => s + t.unread,
    0
  );

  const latest = myListings[myListings.length - 1];

  const q = query.toLowerCase();

  /* ================= Helpers ================= */

  const toggleSave = (k: string) => {
    setSaved((s) => ({
      ...s,
      [k]: !s[k],
    }));

    setToast(
      saved[k]
        ? "Removed from wishlist"
        : "Saved to your wishlist"
    );
  };

  const startChat = (p: Product) => {
    setThreads((ts) => [
      {
        name: "Seller",
        unread: 0,
        msgs: [
          {
            from: "me",
            text: `Hi! Is "${p.n}" still available?`,
          },
        ],
      },
      ...ts,
    ]);

    setCur(0);
    go("messages");
    setToast("Message sent");
  };

  /* ================= Publish Product ================= */

  const publish = async (e: FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("campusloop_token");

    if (!token) {
      setToast("Please login first");
      return;
    }

    if (
      !form.n.trim() ||
      !form.p ||
      Number(form.p) <= 0
    ) {
      setToast("Please enter valid product details");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/products/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: form.n.trim(),
          description: form.description.trim() || null,
          price: Number(form.p),
          category: form.c,
          condition: form.d,
          image_url: null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : JSON.stringify(data.detail || "Publish failed")
        );
      }

      setProducts((prev) => [data, ...prev]);
      setMyProducts((prev) => [data, ...prev]);

      setForm({
        n: "",
        p: "",
        c: "Books",
        d: "Like new",
        description: "",
      });

      setToast("Product published successfully!");
      go("listings");
    } catch (error) {
      console.error("Publish error:", error);

      setToast(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    }
  };

  /* ================= Update Product ================= */

  const handleUpdateProduct = async (e: FormEvent) => {
    e.preventDefault();

    if (editingId === null) return;

    const token = localStorage.getItem("campusloop_token");

    if (!token) {
      setToast("Please login first");
      return;
    }

    if (
      !editForm.n.trim() ||
      !editForm.p ||
      Number(editForm.p) <= 0
    ) {
      setToast("Please enter valid product details");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/products/${editingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: editForm.n.trim(),
            description:
              editForm.description.trim() || null,
            price: Number(editForm.p),
            category: editForm.c,
            condition: editForm.d,
            image_url: null,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : JSON.stringify(data.detail || "Update failed")
        );
      }

      setMyProducts((prev) =>
        prev.map((p) =>
          p.id === editingId ? data : p
        )
      );

      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingId ? data : p
        )
      );

      setEditingId(null);

      setToast("Product updated successfully!");
    } catch (error) {
      console.error("Update error:", error);

      setToast(
        error instanceof Error
          ? error.message
          : "Update failed"
      );
    }
  };

  /* ================= Delete Product ================= */

  const deleteProduct = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this listing?"
    );

    if (!confirmed) return;

    const token = localStorage.getItem("campusloop_token");

    if (!token) {
      setToast("Please login first");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/products/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();

        throw new Error(
          errorData.detail || "Failed to remove listing"
        );
      }

      setMyProducts((prev) =>
        prev.filter((p) => p.id !== id)
      );

      setProducts((prev) =>
        prev.filter((p) => p.id !== id)
      );

      if (editingId === id) {
        setEditingId(null);
      }

      setToast("Listing removed successfully");
    } catch (error) {
      console.error("Delete error:", error);

      setToast(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    }
  };

  /* ================= Send Message ================= */

  const send = (e: FormEvent) => {
    e.preventDefault();

    const text = draft.trim();

    if (!text) return;

    setThreads((ts) =>
      ts.map((t, i) =>
        i === cur
          ? {
              ...t,
              msgs: [
                ...t.msgs,
                {
                  from: "me",
                  text,
                },
              ],
            }
          : t
      )
    );

    setDraft("");
  };

  /* ================= Navigation ================= */

  const navLink = (
    v: View,
    label: string,
    icon: ReactNode
  ) => (
    <a
      href={`#${v}`}
      className={view === v ? "on" : ""}
      onClick={(e) => {
        e.preventDefault();
        go(v);
      }}
    >
      <Icon>{icon}</Icon>
      {label}
    </a>
  );

  const link = (v: View) => ({
    href: `#${v}`,
    onClick: (e: MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      go(v);
    },
  });

  /* ================= Product Conversion ================= */

  const toProduct = (p: APIProduct): Product => ({
    n: p.title,
    c: (
      ["Books", "Electronics", "Fashion", "Other"].includes(
        p.category
      )
        ? p.category
        : "Other"
    ) as Cat,
    p: p.price,
    d: [p.condition, p.description]
      .filter(Boolean)
      .join(" · "),
  });

  const freshItems = products
    .map((p) => ({
      p: toProduct(p),
      k: `m${p.id}`,
    }))
    .filter(
      ({ p }) => cat2 === "All" || p.c === cat2
    );

  const marketItems = products
    .map((p) => ({
      p: toProduct(p),
      k: `m${p.id}`,
    }))
    .filter(
      ({ p }) =>
        (cat === "All" || p.c === cat) &&
        p.n.toLowerCase().includes(q)
    );

  /* ================= Dashboard Stats ================= */

  const stats = [
    {
      tone: "i1",
      icon: I.list,
      value: String(myListings.length),
      label: "Total listings",
      desc: "Products posted by you",
      cta: "Manage listings",
      v: "listings" as View,
    },
    {
      tone: "i2",
      icon: I.mail,
      value: String(unread),
      label: "Unread messages",
      desc: "Conversations waiting for you",
      cta: "Open messages",
      v: "messages" as View,
    },
    {
      tone: "i3",
      icon: I.check,
      value: String(activeListings.length),
      label: "Active listings",
      desc: "Items currently available",
      cta: "View active items",
      v: "listings" as View,
    },
    {
      tone: "i4",
      icon: I.taka,
      value: `৳${activeListings.reduce(
        (s, x) => s + x.p,
        0
      )}`,
      label: "Listing value",
      desc: "Combined asking price",
      cta: "View your products",
      v: "listings" as View,
    },
  ];

  /* ================= Render ================= */

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="app">
        {/* ================= Sidebar ================= */}

        <aside
          className={`side${open ? " open" : ""}`}
          aria-label="Main navigation"
        >
          <div className="logo">
            <div className="logo-mark">C</div>

            <div>
              <b>CampusLoop</b>
              <span>Student marketplace</span>
            </div>
          </div>

          <div className="group">Workspace</div>

          <nav className="nav">
            {navLink("overview", "Overview", I.grid)}
            {navLink("marketplace", "Marketplace", I.search)}
            {navLink("listings", "My listings", I.list)}
            {navLink("add", "Add product", I.plus)}
            {navLink("messages", "Messages", I.mail)}
          </nav>

          <div className="group">Personal</div>

          <nav className="nav">
            {navLink("profile", "My profile", I.user)}
          </nav>

          <div className="tip">
            <b>Good things deserve another go.</b>
            Keep your campus community moving.
          </div>

          <div className="user">
            <div className="avatar">
              {name[0]?.toUpperCase()}
            </div>

            <div>
              <b>{name}</b>
              <small>Student account</small>
            </div>

          <button
            type="button"
            className="out"
            aria-label="Sign out"
            title="Sign out"
            onClick={handleLogout}
         >
           <Icon size={16}>{I.out}</Icon>
        </button>
        
          </div>
        </aside>

        <div
          className={`scrim${open ? " on" : ""}`}
          onClick={() => setOpen(false)}
        />

        {/* ================= Main ================= */}

        <main>
          <header className="top">
            <button
              type="button"
              className="menu"
              aria-label="Open menu"
              onClick={() => setOpen((o) => !o)}
            >
              <Icon>{I.menu}</Icon>
            </button>

            <div>
              <p>
                Workspace /{" "}
                {view === "overview"
                  ? "Overview"
                  : TITLES[view]}
              </p>

              <h1>{TITLES[view]}</h1>
            </div>

            <label className="search">
              <Icon size={16}>{I.search}</Icon>

              <input
                type="search"
                placeholder="Search items…"
                aria-label="Search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  go("marketplace");
                }}
              />
            </label>

            <button
              type="button"
              className="icon-btn theme"
              aria-label="Toggle dark mode"
              onClick={toggleTheme}
            >
              <Icon>
                {theme === "dark" ? I.sun : I.moon}
              </Icon>
            </button>

            <button
              type="button"
              className="icon-btn"
              aria-label="Notifications"
            >
              <Icon>{I.bell}</Icon>
            </button>
          </header>

          <div className="content">
            {/* ================= Overview ================= */}

            {view === "overview" && (
              <>
                <section className="hero">
                  <small>
                    <span className="dot" />
                    Your campus community
                  </small>

                  <h2>
                    Hello, {name}!
                    <em>Let’s make something circulate.</em>
                  </h2>

                  <p>
                    Your campus marketplace is ready.
                    Discover useful finds, connect with students,
                    and give pre-loved items a new home.
                  </p>

                  <div className="cta">
                    <a
                      className="btn p"
                      {...link("marketplace")}
                    >
                      Explore marketplace
                    </a>

                    <a
                      className="btn g"
                      {...link("add")}
                    >
                      + List an item
                    </a>
                  </div>

                  <div className="loop" aria-hidden="true">
                    <div className="ring">
                      <span className="chip c1">📚</span>
                      <span className="chip c2">♻️</span>
                      <span className="chip c3">✨</span>
                    </div>

                    <div className="ring r2" />

                    <div className="core">
                      <b>
                        Reuse.
                        <br />
                        Reconnect.
                      </b>
                      <span>Made for students</span>
                    </div>
                  </div>
                </section>

                <div className="sec">
                  <div>
                    <h3>At a glance</h3>
                    <p>Your activity across the marketplace</p>
                  </div>

                  <span className="live">
                    <span className="dot" />
                    Live overview
                  </span>
                </div>

                <section className="stats">
                  {stats.map((s) => (
                    <article className="stat" key={s.label}>
                      <div className={`ic ${s.tone}`}>
                        <Icon size={20}>{s.icon}</Icon>
                      </div>

                      <div className="n">{s.value}</div>
                      <div className="l">{s.label}</div>
                      <div className="d">{s.desc}</div>

                      <a className="go" {...link(s.v)}>
                        {s.cta}
                      </a>
                    </article>
                  ))}
                </section>

                <section className="grid2">
                  <div className="panel">
                    <h4>Your latest listing</h4>

                    {latest ? (
                      <div className="item">
                        <div className="thumb">
                          {EM[latest.c]}
                        </div>

                        <div>
                          <b>
                            {latest.n}
                            <span
                              className={`tag${
                                latest.sold ? " sold" : ""
                              }`}
                            >
                              {latest.sold ? "Sold" : "Active"}
                            </span>
                          </b>

                          <small>
                            {latest.c} · {latest.d}
                          </small>
                        </div>

                        <div className="price">
                          ৳{latest.p}
                        </div>
                      </div>
                    ) : (
                      <div className="item">
                        <div>
                          <b>No listings yet</b>
                          <small>
                            Add your first item to get started
                          </small>
                        </div>
                      </div>
                    )}

                    <div className="empty">
                      <span>
                        Have more to pass on? Add another item
                        to reach more students.
                      </span>

                      <a
                        className="btn p"
                        style={{ padding: "8px 16px" }}
                        {...link("add")}
                      >
                        Add product
                      </a>
                    </div>
                  </div>

                  <div className="panel">
                    <h4>Get more replies</h4>

                    <ul className="steps">
                      <li
                        className={
                          myListings.length ? "done" : ""
                        }
                      >
                        <span className="chk">
                          {myListings.length ? "✓" : ""}
                        </span>

                        <div>
                          <b>Post your first item</b>
                          {myListings.length
                            ? "Done"
                            : "Add a listing"}
                        </div>
                      </li>

                      <li>
                        <span className="chk" />
                        <div>
                          <b>Add clear photos</b>
                          Listings with photos get seen first
                        </div>
                      </li>

                      <li>
                        <span className="chk" />
                        <div>
                          <b>Complete your profile</b>
                          Students trust named sellers
                        </div>
                      </li>
                    </ul>
                  </div>
                </section>

                <div className="sec">
                  <div>
                    <h3>Fresh on campus</h3>
                    <p>Picked from students near you</p>
                  </div>

                  <Chips
                    value={cat2}
                    onChange={setCat2}
                    label="Filter fresh items by category"
                  />
                </div>

                <section className="pgrid">
                  {freshItems.map(({ p, k }) => (
                    <ProductCard
                      key={k}
                      p={p}
                      saved={!!saved[k]}
                      onSave={() => toggleSave(k)}
                      onMessage={() => startChat(p)}
                    />
                  ))}
                </section>

                <div style={{ marginTop: 16 }}>
                  <a
                    className="mini"
                    {...link("marketplace")}
                  >
                    View all items
                  </a>
                </div>

                <section className="grid2">
                  <div className="panel">
                    <h4>Views on your listing this week</h4>

                    <div className="bars">
                      {WEEK.map(([d, v]) => (
                        <div
                          key={d}
                          className={`bar${
                            d === "Fri" ? " peak" : ""
                          }`}
                        >
                          <em>{v}</em>

                          <i
                            style={
                              { "--h": `${v}%` } as CSSProperties
                            }
                          />

                          {d}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="panel">
                    <h4>Recent conversations</h4>

                    {threads.slice(0, 3).map((t) => (
                      <div
                        className="msg"
                        key={t.name + t.msgs.length}
                      >
                        <div className="avatar">
                          {t.name[0]}
                        </div>

                        <div>
                          <b>{t.name}</b>
                          <small>
                            {t.msgs[t.msgs.length - 1].text}
                          </small>
                        </div>
                      </div>
                    ))}

                    <div
                      className="empty"
                      style={{ marginTop: 14 }}
                    >
                      Sample data. Replies will appear here.
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* ================= Marketplace ================= */}

            {view === "marketplace" && (
              <>
                <div
                  className="sec"
                  style={{ marginTop: 0 }}
                >
                  <div>
                    <h3>Marketplace</h3>
                    <p>
                      Find what you need from students on campus
                    </p>
                  </div>

                  <Chips
                    value={cat}
                    onChange={setCat}
                    label="Filter by category"
                  />
                </div>

                {productsLoading ? (
                  <div className="empty">
                    Loading marketplace products...
                  </div>
                ) : productsError ? (
                  <div className="empty">
                    {productsError}
                  </div>
                ) : (
                  <div className="pgrid">
                    {marketItems.length ? (
                      marketItems.map(({ p, k }) => (
                        <ProductCard
                          key={k}
                          p={p}
                          saved={!!saved[k]}
                          onSave={() => toggleSave(k)}
                          onMessage={() => startChat(p)}
                        />
                      ))
                    ) : (
                      <div
                        className="empty"
                        style={{ gridColumn: "1/-1" }}
                      >
                        No items match. Try another category
                        or search word.
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            {/* ================= My Listings ================= */}

            {view === "listings" && (
              <>
                <div
                  className="sec"
                  style={{ marginTop: 0 }}
                >
                  <div>
                    <h3>My listings</h3>
                    <p>
                      Items you are giving a new home
                    </p>
                  </div>

                  <a
                    className="btn p"
                    {...link("add")}
                  >
                    + Add product
                  </a>
                </div>

                <div
                  className="panel"
                  style={{
                    display: "grid",
                    gap: 12,
                  }}
                >
                  {productsLoading ? (
                    <div className="empty">
                      Loading your listings...
                    </div>
                  ) : productsError ? (
                    <div className="empty">
                      {productsError}
                    </div>
                  ) : myListings.length ? (
                    myListings.map((x) => {
                      const original = myProducts.find(
                        (p) => p.id === x.id
                      );

                      return (
                        <div
                          key={x.id}
                          style={{
                            display: "grid",
                            gap: 12,
                          }}
                        >
                          <div className="item">
                            <div className="thumb">
                              {EM[x.c]}
                            </div>

                            <div>
                              <b>
                                {x.n}

                                <span
                                  className={`tag${
                                    x.sold ? " sold" : ""
                                  }`}
                                >
                                  {x.sold ? "Sold" : "Active"}
                                </span>
                              </b>

                              <small>
                                {x.c} · {x.d}
                              </small>
                            </div>

                            <div className="acts">
                              <span className="price">
                                ৳{x.p}
                              </span>

                              <button
                                type="button"
                                className="mini"
                                onClick={() => {
                                  setEditingId(x.id);

                                  setEditForm({
                                    n: x.n,
                                    p: String(x.p),
                                    c: x.c,
                                    d:
                                      original?.condition ??
                                      "Good",
                                    description:
                                      original?.description ?? "",
                                  });
                                }}
                              >
                                Edit
                              </button>

                              <button
                                type="button"
                                className="mini d"
                                onClick={() =>
                                  deleteProduct(x.id)
                                }
                              >
                                Remove
                              </button>
                            </div>
                          </div>

                          {/* Edit Form */}

                          {editingId === x.id && (
                            <form
                              className="panel form"
                              onSubmit={handleUpdateProduct}
                            >
                              <h4>Edit product</h4>

                              <label>
                                Item name
                                <input
                                  required
                                  maxLength={150}
                                  value={editForm.n}
                                  onChange={(e) =>
                                    setEditForm({
                                      ...editForm,
                                      n: e.target.value,
                                    })
                                  }
                                />
                              </label>

                              <label>
                                Price (৳)
                                <input
                                  type="number"
                                  min={1}
                                  required
                                  value={editForm.p}
                                  onChange={(e) =>
                                    setEditForm({
                                      ...editForm,
                                      p: e.target.value,
                                    })
                                  }
                                />
                              </label>

                              <label>
                                Category
                                <select
                                  value={editForm.c}
                                  onChange={(e) =>
                                    setEditForm({
                                      ...editForm,
                                      c: e.target.value as Cat,
                                    })
                                  }
                                >
                                  {CATS.map((c) => (
                                    <option
                                      key={c}
                                      value={c}
                                    >
                                      {c}
                                    </option>
                                  ))}
                                </select>
                              </label>

                              <label>
                                Condition
                                <select
                                  value={editForm.d}
                                  onChange={(e) =>
                                    setEditForm({
                                      ...editForm,
                                      d: e.target.value,
                                    })
                                  }
                                >
                                  <option>Like new</option>
                                  <option>Good</option>
                                  <option>Used</option>
                                </select>
                              </label>

                              <label>
                                Description
                                <input
                                  value={editForm.description}
                                  onChange={(e) =>
                                    setEditForm({
                                      ...editForm,
                                      description: e.target.value,
                                    })
                                  }
                                  placeholder="Describe your product"
                                />
                              </label>

                              <div
                                style={{
                                  display: "flex",
                                  gap: 8,
                                  flexWrap: "wrap",
                                }}
                              >
                                <button
                                  type="submit"
                                  className="btn p"
                                >
                                  Save changes
                                </button>

                                <button
                                  type="button"
                                  className="mini"
                                  onClick={() =>
                                    setEditingId(null)
                                  }
                                >
                                  Cancel
                                </button>
                              </div>
                            </form>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    <div className="empty">
                      You have no listings.

                      <a
                        className="btn p"
                        style={{ padding: "8px 16px" }}
                        {...link("add")}
                      >
                        Add product
                      </a>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* ================= Add Product ================= */}

            {view === "add" && (
              <>
                <div
                  className="sec"
                  style={{ marginTop: 0 }}
                >
                  <div>
                    <h3>Add product</h3>
                    <p>
                      Listings with a clear title and fair
                      price sell faster
                    </p>
                  </div>
                </div>

                <form
                  className="panel form"
                  onSubmit={publish}
                >
                  <label>
                    Item name
                    <input
                      required
                      maxLength={150}
                      placeholder="e.g. Physics textbook"
                      value={form.n}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          n: e.target.value,
                        })
                      }
                    />
                  </label>

                  <label>
                    Price (৳)
                    <input
                      type="number"
                      min={1}
                      required
                      placeholder="300"
                      value={form.p}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          p: e.target.value,
                        })
                      }
                    />
                  </label>

                  <label>
                    Category
                    <select
                      value={form.c}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          c: e.target.value as Cat,
                        })
                      }
                    >
                      {CATS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Condition
                    <select
                      value={form.d}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          d: e.target.value,
                        })
                      }
                    >
                      <option>Like new</option>
                      <option>Good</option>
                      <option>Used</option>
                    </select>
                  </label>

                  <label>
                    Description
                    <input
                      placeholder="Describe your product"
                      value={form.description}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          description: e.target.value,
                        })
                      }
                    />
                  </label>

                  <button
                    type="submit"
                    className="btn p"
                    style={{ justifySelf: "start" }}
                  >
                    Publish listing
                  </button>
                </form>
              </>
            )}

            {/* ================= Messages ================= */}

            {view === "messages" && (
              <div className="chat panel">
                <div className="tl">
                  {threads.map((t, i) => (
                    <button
                      type="button"
                      key={i}
                      className="th"
                      aria-current={i === cur}
                      onClick={() => setCur(i)}
                    >
                      <div className="avatar">
                        {t.name[0]}
                      </div>

                      <div>
                        <b>{t.name}</b>
                        <small>
                          {t.msgs[
                            t.msgs.length - 1
                          ].text.slice(0, 26)}
                        </small>
                      </div>

                      {t.unread > 0 && (
                        <i>{t.unread}</i>
                      )}
                    </button>
                  ))}
                </div>

                <div className="cw">
                  <div className="bubs">
                    {threads[cur]?.msgs.map((m, i) => (
                      <div
                        key={i}
                        className={`bub${
                          m.from === "me" ? " me" : ""
                        }`}
                      >
                        {m.text}
                      </div>
                    ))}
                  </div>

                  <form className="cf" onSubmit={send}>
                    <input
                      placeholder="Write a message…"
                      aria-label="Message"
                      autoComplete="off"
                      value={draft}
                      onChange={(e) =>
                        setDraft(e.target.value)
                      }
                    />

                    <button
                      type="submit"
                      className="btn p"
                    >
                      Send
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* ================= Profile ================= */}

            {view === "profile" && (
              <>
                <div
                  className="sec"
                  style={{ marginTop: 0 }}
                >
                  <div>
                    <h3>My profile</h3>
                    <p>
                      Students trust sellers with a name
                    </p>
                  </div>
                </div>

                <form
                  className="panel form"
                  onSubmit={(e) => {
                    e.preventDefault();

                    const updatedName = nameDraft.trim();

                    if (!updatedName) return;

                    setName(updatedName);
                    setToast("Profile saved");
                  }}
                >
                  <label>
                    Display name
                    <input
                      required
                      maxLength={24}
                      value={nameDraft}
                      onChange={(e) =>
                        setNameDraft(e.target.value)
                      }
                    />
                  </label>

                  <button
                    type="submit"
                    className="btn p"
                    style={{ justifySelf: "start" }}
                  >
                    Save changes
                  </button>
                </form>
              </>
            )}
          </div>
        </main>
      </div>

      {/* ================= Toast ================= */}

      <div
        className={`toast${toast ? " show" : ""}`}
        role="status"
      >
        {toast}
      </div>
    </>
  );
}

