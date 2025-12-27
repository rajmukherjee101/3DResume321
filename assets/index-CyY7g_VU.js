const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PageContent-DN2kLqYF.js","./fiber-XO1atCJn.js","./drei-CHY2oACD.js","./three-CHU2FlBL.js","./ui-BjlV7vvS.js"])))=>i.map(i=>d[i]);
var Le=Object.defineProperty;var Fe=(e,t,s)=>t in e?Le(e,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):e[t]=s;var ge=(e,t,s)=>Fe(e,typeof t!="symbol"?t+"":t,s);import{j as o,u as ue,a as O,e as He,C as je}from"./fiber-XO1atCJn.js";import{r as f,R as K,i as Ge,P as Ve,S as de,M as We,C as $e,O as Ke,D as Xe,I as qe,L as $,B as Ze,F as Ye,a as Qe,T as ae,_ as Je,b as et,c as tt,d as st}from"./drei-CHY2oACD.js";import{f as rt,d as x,m as k,a as it,A as nt}from"./ui-BjlV7vvS.js";import{a as T,a1 as V,a3 as E,a4 as at,a5 as ot,a6 as ct,a7 as lt,a8 as D,t as te,a9 as ut,C as re,aa as se,ab as dt,ac as X,ad as he,ae as Be,af as Ue,ag as v,E as xe,O as ht,i as ft,ah as J,D as ee,g as F,ai as pt,aj as W,ak as Ce,s as ke,R as Ae,P as vt,al as mt,am as gt,an as be,j as Se,ao as xt,N as bt,ap as ie,V as St,aq as yt}from"./three-CHU2FlBL.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function s(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=s(r);fetch(r.href,n)}})();const Tt=rt`
  :root {
    // Research Lab Theme (Default)
    --color-primary: #4cc9f0;
    --color-secondary: #4361ee;
    --color-accent: #7209b7;
    --color-background: #0a0f1e;
    --color-surface: #121827;
    --color-light: #ffffff;
    --color-dark: #000000;
    --color-gray: #8a8f98;
    --color-success: #00ffaa;
    --color-warning: #ffaa00;
    --color-danger: #ff4757;
    
    --font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
    --font-mono: 'JetBrains Mono', 'Courier New', monospace;
    --font-scientific: 'SF Mono', 'Monaco', monospace;
    
    --radius-sm: 6px;
    --radius-md: 12px;
    --radius-lg: 20px;
    --radius-xl: 30px;
    
    --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.3);
    --shadow-md: 0 8px 30px rgba(0, 0, 0, 0.4);
    --shadow-lg: 0 20px 60px rgba(0, 0, 0, 0.5);
    --shadow-glow: 0 0 30px rgba(76, 201, 240, 0.3);
    
    --transition-fast: 0.15s ease;
    --transition-normal: 0.3s ease;
    --transition-slow: 0.5s ease;
    
    --z-background: -10;
    --z-content: 1;
    --z-navigation: 100;
    --z-modal: 1000;
    --z-tooltip: 1100;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body, #root {
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  body {
    background: var(--color-background);
    color: var(--color-light);
    font-family: var(--font-primary);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
    transition: background-color var(--transition-normal);
  }

  #root {
    position: relative;
    isolation: isolate;
  }

  ::selection {
    background: rgba(76, 201, 240, 0.3);
    color: var(--color-light);
  }

  /* Custom Scrollbar */
  ::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }

  ::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
    border-radius: var(--radius-md);
  }

  ::-webkit-scrollbar-thumb {
    background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
    border-radius: var(--radius-md);
    
    &:hover {
      background: linear-gradient(45deg, var(--color-primary), var(--color-accent));
    }
  }

  /* Typography */
  h1, h2, h3, h4, h5, h6 {
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 1rem;
  }

  h1 {
    font-size: clamp(2.5rem, 8vw, 4rem);
  }

  h2 {
    font-size: clamp(2rem, 6vw, 3rem);
  }

  h3 {
    font-size: clamp(1.5rem, 4vw, 2rem);
  }

  p {
    line-height: 1.7;
    margin-bottom: 1.5rem;
  }

  a {
    color: var(--color-primary);
    text-decoration: none;
    transition: color var(--transition-normal);
    
    &:hover {
      color: var(--color-accent);
    }
  }

  button {
    font-family: inherit;
    border: none;
    background: none;
    cursor: pointer;
    transition: all var(--transition-normal);
    
    &:focus {
      outline: 2px solid var(--color-primary);
      outline-offset: 2px;
    }
    
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  input, textarea {
    font-family: inherit;
    color: inherit;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: var(--radius-md);
    padding: 0.75rem 1rem;
    transition: all var(--transition-normal);
    
    &:focus {
      outline: none;
      border-color: var(--color-primary);
      box-shadow: var(--shadow-glow);
      background: rgba(255, 255, 255, 0.08);
    }
    
    &::placeholder {
      color: var(--color-gray);
    }
  }

  /* Utility Classes */
  .glass {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .gradient-text {
    background: linear-gradient(45deg, var(--color-primary), var(--color-secondary), var(--color-accent));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .scientific-grid {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: 
      linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 50px 50px;
    pointer-events: none;
    z-index: -5;
  }

  /* Animations */
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }

  @keyframes scanline {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }

  .pulse {
    animation: pulse 2s ease-in-out infinite;
  }

  .float {
    animation: float 6s ease-in-out infinite;
  }

  .scanline {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--color-primary), transparent);
    animation: scanline 2s linear infinite;
    z-index: 100;
    pointer-events: none;
  }

  /* Responsive */
  @media (max-width: 768px) {
    :root {
      font-size: 14px;
    }
    
    .scientific-grid {
      background-size: 30px 30px;
    }
  }

  @media (max-width: 480px) {
    :root {
      font-size: 13px;
    }
  }
`;/**
 * @license lucide-react v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Et={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mt=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().trim(),A=(e,t)=>{const s=f.forwardRef(({color:i="currentColor",size:r=24,strokeWidth:n=2,absoluteStrokeWidth:a,className:c="",children:l,...d},h)=>f.createElement("svg",{ref:h,...Et,width:r,height:r,stroke:i,strokeWidth:a?Number(n)*24/Number(r):n,className:["lucide",`lucide-${Mt(e)}`,c].join(" "),...d},[...t.map(([u,g])=>f.createElement(u,g)),...Array.isArray(l)?l:[l]]));return s.displayName=`${e}`,s};/**
 * @license lucide-react v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wt=A("AlertTriangle",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",key:"c3ski4"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rt=A("Brain",[["path",{d:"M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z",key:"1mhkh5"}],["path",{d:"M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z",key:"1d6s00"}]]);/**
 * @license lucide-react v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t=A("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bt=A("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ut=A("Cpu",[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"9",y:"9",width:"6",height:"6",key:"o3kz5p"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ct=A("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kt=A("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const At=A("Palette",[["circle",{cx:"13.5",cy:"6.5",r:".5",key:"1xcu5"}],["circle",{cx:"17.5",cy:"10.5",r:".5",key:"736e4u"}],["circle",{cx:"8.5",cy:"7.5",r:".5",key:"clrty"}],["circle",{cx:"6.5",cy:"12.5",r:".5",key:"1s4xz9"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]]);/**
 * @license lucide-react v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const It=A("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zt=A("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dt=A("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Pt=x.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1.5rem 2rem;
`,Ot=x.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
`,Nt=x(k.div)`
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  cursor: pointer;
  user-select: none;
`,Lt=x(k.ul)`
  display: flex;
  gap: 2rem;
  list-style: none;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50px;
  padding: 0.8rem 2rem;
  
  @media (max-width: 768px) {
    display: none;
  }
`,Ft=x(k.div)`
  position: fixed;
  top: 5rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  width: 90%;
  max-width: 300px;
  display: ${e=>e.$isOpen?"block":"none"};
  z-index: 1001;
  
  @media (min-width: 769px) {
    display: none;
  }
`,Ht=x.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`,jt=x.li`
  position: relative;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  color: ${e=>e.$active?"var(--color-success)":"var(--color-gray)"};
  transition: color 0.3s ease;
  padding: 0.5rem 0;
  
  &:hover {
    color: var(--color-primary);
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: ${e=>e.$active?"100%":"0"};
    height: 2px;
    background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
    transition: width 0.3s ease;
  }
  
  &:hover::after {
    width: 100%;
  }
`,Gt=x(k.button)`
  display: none;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: 0.5rem;
  
  @media (max-width: 768px) {
    display: block;
  }
  
  svg {
    width: 24px;
    height: 24px;
  }
`,Vt=x.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  
  span {
    font-size: 0.8rem;
    color: var(--color-gray);
  }
`,Wt=x.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${e=>e.$active?"var(--color-success)":"var(--color-dark-gray)"};
  cursor: pointer;
  
  &:hover {
    background: var(--color-primary);
    transform: scale(1.2);
  }
`,$t=x.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`,ye=x(k.button)`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: white;
  
  &:hover {
    background: rgba(0, 200, 255, 0.1);
    border-color: rgba(0, 200, 255, 0.3);
  }
  
  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
  
  svg {
    width: 20px;
    height: 20px;
  }
`;function Kt({pages:e,currentPage:t,onChangePage:s}){const[i,r]=f.useState(!1),[n,a]=f.useState(!1);f.useEffect(()=>{const u=()=>{a(window.innerWidth<=768)};return u(),window.addEventListener("resize",u),()=>window.removeEventListener("resize",u)},[]);const c=()=>{t>0&&s(t-1)},l=()=>{t<e.length-1&&s(t+1)},d=u=>{s(u),r(!1)},h=(u,g=!1)=>o.jsx(jt,{$active:t===u.id,onClick:()=>{s(u.id),g&&r(!1)},children:u.title},u.id);return o.jsxs(Pt,{children:[o.jsxs(Ot,{children:[o.jsx(Nt,{onClick:()=>s(0),whileHover:{scale:1.05},whileTap:{scale:.95},children:"SM"}),o.jsx(Gt,{onClick:()=>r(!i),whileTap:{scale:.9},children:i?o.jsx(Dt,{}):o.jsx(Ct,{})}),!n&&o.jsx(Lt,{children:e.map(u=>h(u))}),o.jsxs($t,{children:[o.jsx(ye,{onClick:c,disabled:t===0,whileHover:{scale:1.1},whileTap:{scale:.9},children:o.jsx(_t,{})}),o.jsx(ye,{onClick:l,disabled:t===e.length-1,whileHover:{scale:1.1},whileTap:{scale:.9},children:o.jsx(Bt,{})})]})]}),o.jsxs(Ft,{$isOpen:i,children:[o.jsx(Ht,{children:e.map(u=>h(u,!0))}),o.jsxs(Vt,{children:[o.jsx("span",{children:"Page"}),e.map((u,g)=>o.jsx(Wt,{$active:t===g,onClick:()=>d(g)},g))]})]})]})}/**
 * postprocessing v6.38.2 build Mon Dec 22 2025
 * https://github.com/pmndrs/postprocessing
 * Copyright 2015-2025 Raoul van Rüschen
 * @license Zlib
 */var oe=1/1e3,Xt=1e3,qt=class{constructor(){this.startTime=performance.now(),this.previousTime=0,this.currentTime=0,this._delta=0,this._elapsed=0,this._fixedDelta=1e3/60,this.timescale=1,this.useFixedDelta=!1,this._autoReset=!1}get autoReset(){return this._autoReset}set autoReset(e){typeof document<"u"&&document.hidden!==void 0&&(e?document.addEventListener("visibilitychange",this):document.removeEventListener("visibilitychange",this),this._autoReset=e)}get delta(){return this._delta*oe}get fixedDelta(){return this._fixedDelta*oe}set fixedDelta(e){this._fixedDelta=e*Xt}get elapsed(){return this._elapsed*oe}update(e){this.useFixedDelta?this._delta=this.fixedDelta:(this.previousTime=this.currentTime,this.currentTime=(e!==void 0?e:performance.now())-this.startTime,this._delta=this.currentTime-this.previousTime),this._delta*=this.timescale,this._elapsed+=this._delta}reset(){this._delta=0,this._elapsed=0,this.currentTime=performance.now()-this.startTime}getDelta(){return this.delta}getElapsed(){return this.elapsed}handleEvent(e){document.hidden||(this.currentTime=performance.now()-this.startTime)}dispose(){this.autoReset=!1}},Zt=(()=>{const e=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),t=new Float32Array([0,0,2,0,0,2]),s=new gt;return s.setAttribute("position",new be(e,3)),s.setAttribute("uv",new be(t,2)),s})(),w=class le{static get fullscreenGeometry(){return Zt}constructor(t="Pass",s=new xe,i=new ht){this.name=t,this.renderer=null,this.scene=s,this.camera=i,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(t){if(this.rtt===t){const s=this.fullscreenMaterial;s!==null&&(s.needsUpdate=!0),this.rtt=!t}}set mainScene(t){}set mainCamera(t){}setRenderer(t){this.renderer=t}isEnabled(){return this.enabled}setEnabled(t){this.enabled=t}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(t){let s=this.screen;s!==null?s.material=t:(s=new ft(le.fullscreenGeometry,t),s.frustumCulled=!1,this.scene===null&&(this.scene=new xe),this.scene.add(s),this.screen=s)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(t){this.fullscreenMaterial=t}getDepthTexture(){return null}setDepthTexture(t,s=X){}render(t,s,i,r,n){throw new Error("Render method not implemented!")}setSize(t,s){}initialize(t,s,i){}dispose(){for(const t of Object.keys(this)){const s=this[t];(s instanceof D||s instanceof Ce||s instanceof ke||s instanceof le)&&this[t].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},Yt=class extends w{constructor(){super("ClearMaskPass",null,null),this.needsSwap=!1}render(e,t,s,i,r){const n=e.state.buffers.stencil;n.setLocked(!1),n.setTest(!1)}},Qt=`#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`,Ie="varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}",ze=class extends F{constructor(){super({name:"CopyMaterial",defines:{COLOR_SPACE_CONVERSION:"1",DEPTH_PACKING:"0",COLOR_WRITE:"1"},uniforms:{inputBuffer:new v(null),depthBuffer:new v(null),channelWeights:new v(null),opacity:new v(1)},blending:W,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Qt,vertexShader:Ie}),this.depthFunc=mt}get inputBuffer(){return this.uniforms.inputBuffer.value}set inputBuffer(e){const t=e!==null;this.colorWrite!==t&&(t?this.defines.COLOR_WRITE=!0:delete this.defines.COLOR_WRITE,this.colorWrite=t,this.needsUpdate=!0),this.uniforms.inputBuffer.value=e}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(e){const t=e!==null;this.depthWrite!==t&&(t?this.defines.DEPTH_WRITE=!0:delete this.defines.DEPTH_WRITE,this.depthTest=t,this.depthWrite=t,this.needsUpdate=!0),this.uniforms.depthBuffer.value=e}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}get colorSpaceConversion(){return this.defines.COLOR_SPACE_CONVERSION!==void 0}set colorSpaceConversion(e){this.colorSpaceConversion!==e&&(e?this.defines.COLOR_SPACE_CONVERSION=!0:delete this.defines.COLOR_SPACE_CONVERSION,this.needsUpdate=!0)}get channelWeights(){return this.uniforms.channelWeights.value}set channelWeights(e){e!==null?(this.defines.USE_WEIGHTS="1",this.uniforms.channelWeights.value=e):delete this.defines.USE_WEIGHTS,this.needsUpdate=!0}setInputBuffer(e){this.uniforms.inputBuffer.value=e}getOpacity(e){return this.uniforms.opacity.value}setOpacity(e){this.uniforms.opacity.value=e}},Jt=class extends w{constructor(e,t=!0){super("CopyPass"),this.fullscreenMaterial=new ze,this.needsSwap=!1,this.renderTarget=e,e===void 0&&(this.renderTarget=new D(1,1,{minFilter:te,magFilter:te,stencilBuffer:!1,depthBuffer:!1}),this.renderTarget.texture.name="CopyPass.Target"),this.autoResize=t}get resize(){return this.autoResize}set resize(e){this.autoResize=e}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}setAutoResizeEnabled(e){this.autoResize=e}render(e,t,s,i,r){this.fullscreenMaterial.inputBuffer=t.texture,e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){this.autoResize&&this.renderTarget.setSize(e,t)}initialize(e,t,s){s!==void 0&&(this.renderTarget.texture.type=s,s!==V?this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1":e!==null&&e.outputColorSpace===E&&(this.renderTarget.texture.colorSpace=E))}},Te=new re,De=class extends w{constructor(e=!0,t=!0,s=!1){super("ClearPass",null,null),this.needsSwap=!1,this.color=e,this.depth=t,this.stencil=s,this.overrideClearColor=null,this.overrideClearAlpha=-1}setClearFlags(e,t,s){this.color=e,this.depth=t,this.stencil=s}getOverrideClearColor(){return this.overrideClearColor}setOverrideClearColor(e){this.overrideClearColor=e}getOverrideClearAlpha(){return this.overrideClearAlpha}setOverrideClearAlpha(e){this.overrideClearAlpha=e}render(e,t,s,i,r){const n=this.overrideClearColor,a=this.overrideClearAlpha,c=e.getClearAlpha(),l=n!==null,d=a>=0;l?(e.getClearColor(Te),e.setClearColor(n,d?a:c)):d&&e.setClearAlpha(a),e.setRenderTarget(this.renderToScreen?null:t),e.clear(this.color,this.depth,this.stencil),l?e.setClearColor(Te,c):d&&e.setClearAlpha(c)}},es=class extends w{constructor(e,t){super("MaskPass",e,t),this.needsSwap=!1,this.clearPass=new De(!1,!1,!0),this.inverse=!1}set mainScene(e){this.scene=e}set mainCamera(e){this.camera=e}get inverted(){return this.inverse}set inverted(e){this.inverse=e}get clear(){return this.clearPass.enabled}set clear(e){this.clearPass.enabled=e}getClearPass(){return this.clearPass}isInverted(){return this.inverted}setInverted(e){this.inverted=e}render(e,t,s,i,r){const n=e.getContext(),a=e.state.buffers,c=this.scene,l=this.camera,d=this.clearPass,h=this.inverted?0:1,u=1-h;a.color.setMask(!1),a.depth.setMask(!1),a.color.setLocked(!0),a.depth.setLocked(!0),a.stencil.setTest(!0),a.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.stencil.setFunc(n.ALWAYS,h,4294967295),a.stencil.setClear(u),a.stencil.setLocked(!0),this.clearPass.enabled&&(this.renderToScreen?d.render(e,null):(d.render(e,t),d.render(e,s))),this.renderToScreen?(e.setRenderTarget(null),e.render(c,l)):(e.setRenderTarget(t),e.render(c,l),e.setRenderTarget(s),e.render(c,l)),a.color.setLocked(!1),a.depth.setLocked(!1),a.stencil.setLocked(!1),a.stencil.setFunc(n.EQUAL,1,4294967295),a.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.stencil.setLocked(!0)}},ts=class{constructor(t=null,{depthBuffer:s=!0,stencilBuffer:i=!1,multisampling:r=0,frameBufferType:n}={}){this.renderer=null,this.inputBuffer=this.createBuffer(s,i,n,r),this.outputBuffer=this.inputBuffer.clone(),this.copyPass=new Jt,this.depthTexture=null,this.passes=[],this.timer=new qt,this.autoRenderToScreen=!0,this.setRenderer(t)}get multisampling(){return this.inputBuffer.samples||0}set multisampling(t){const s=this.inputBuffer,i=this.multisampling;i>0&&t>0?(this.inputBuffer.samples=t,this.outputBuffer.samples=t,this.inputBuffer.dispose(),this.outputBuffer.dispose()):i!==t&&(this.inputBuffer.dispose(),this.outputBuffer.dispose(),this.inputBuffer=this.createBuffer(s.depthBuffer,s.stencilBuffer,s.texture.type,t),this.inputBuffer.depthTexture=this.depthTexture,this.outputBuffer=this.inputBuffer.clone())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(t){if(this.renderer=t,t!==null){const s=t.getSize(new T),i=t.getContext().getContextAttributes().alpha,r=this.inputBuffer.texture.type;r===V&&t.outputColorSpace===E&&(this.inputBuffer.texture.colorSpace=E,this.outputBuffer.texture.colorSpace=E,this.inputBuffer.dispose(),this.outputBuffer.dispose()),t.autoClear=!1,this.setSize(s.width,s.height);for(const n of this.passes)n.initialize(t,i,r)}}replaceRenderer(t,s=!0){const i=this.renderer,r=i.domElement.parentNode;return this.setRenderer(t),s&&r!==null&&(r.removeChild(i.domElement),r.appendChild(t.domElement)),i}createDepthTexture(){const t=this.depthTexture=new at;return this.inputBuffer.depthTexture=t,this.inputBuffer.dispose(),this.inputBuffer.stencilBuffer?(t.format=ot,t.type=ct):t.type=lt,t}deleteDepthTexture(){if(this.depthTexture!==null){this.depthTexture.dispose(),this.depthTexture=null,this.inputBuffer.depthTexture=null,this.inputBuffer.dispose();for(const t of this.passes)t.setDepthTexture(null)}}createBuffer(t,s,i,r){const n=this.renderer,a=n===null?new T:n.getDrawingBufferSize(new T),c={minFilter:te,magFilter:te,stencilBuffer:s,depthBuffer:t,type:i},l=new D(a.width,a.height,c);return r>0&&(l.samples=r),i===V&&n!==null&&n.outputColorSpace===E&&(l.texture.colorSpace=E),l.texture.name="EffectComposer.Buffer",l.texture.generateMipmaps=!1,l}setMainScene(t){for(const s of this.passes)s.mainScene=t}setMainCamera(t){for(const s of this.passes)s.mainCamera=t}addPass(t,s){const i=this.passes,r=this.renderer,n=r.getDrawingBufferSize(new T),a=r.getContext().getContextAttributes().alpha,c=this.inputBuffer.texture.type;if(t.setRenderer(r),t.setSize(n.width,n.height),t.initialize(r,a,c),this.autoRenderToScreen&&(i.length>0&&(i[i.length-1].renderToScreen=!1),t.renderToScreen&&(this.autoRenderToScreen=!1)),s!==void 0?i.splice(s,0,t):i.push(t),this.autoRenderToScreen&&(i[i.length-1].renderToScreen=!0),t.needsDepthTexture||this.depthTexture!==null)if(this.depthTexture===null){const l=this.createDepthTexture();for(t of i)t.setDepthTexture(l)}else t.setDepthTexture(this.depthTexture)}removePass(t){const s=this.passes,i=s.indexOf(t);if(i!==-1&&s.splice(i,1).length>0){if(this.depthTexture!==null){const a=(l,d)=>l||d.needsDepthTexture;s.reduce(a,!1)||(t.getDepthTexture()===this.depthTexture&&t.setDepthTexture(null),this.deleteDepthTexture())}this.autoRenderToScreen&&i===s.length&&(t.renderToScreen=!1,s.length>0&&(s[s.length-1].renderToScreen=!0))}}removeAllPasses(){const t=this.passes;this.deleteDepthTexture(),t.length>0&&(this.autoRenderToScreen&&(t[t.length-1].renderToScreen=!1),this.passes=[])}render(t){const s=this.renderer,i=this.copyPass;let r=this.inputBuffer,n=this.outputBuffer,a=!1,c,l,d;t===void 0&&(this.timer.update(),t=this.timer.getDelta());for(const h of this.passes)h.enabled&&(h.render(s,r,n,t,a),h.needsSwap&&(a&&(i.renderToScreen=h.renderToScreen,c=s.getContext(),l=s.state.buffers.stencil,l.setFunc(c.NOTEQUAL,1,4294967295),i.render(s,r,n,t,a),l.setFunc(c.EQUAL,1,4294967295)),d=r,r=n,n=d),h instanceof es?a=!0:h instanceof Yt&&(a=!1))}setSize(t,s,i){const r=this.renderer,n=r.getSize(new T);(t===void 0||s===void 0)&&(t=n.width,s=n.height),(n.width!==t||n.height!==s)&&r.setSize(t,s,i);const a=r.getDrawingBufferSize(new T);this.inputBuffer.setSize(a.width,a.height),this.outputBuffer.setSize(a.width,a.height);for(const c of this.passes)c.setSize(a.width,a.height)}reset(){this.dispose(),this.autoRenderToScreen=!0}dispose(){for(const t of this.passes)t.dispose();this.passes=[],this.inputBuffer!==null&&this.inputBuffer.dispose(),this.outputBuffer!==null&&this.outputBuffer.dispose(),this.deleteDepthTexture(),this.copyPass.dispose(),this.timer.dispose(),w.fullscreenGeometry.dispose()}},z={NONE:0,DEPTH:1,CONVOLUTION:2},m={FRAGMENT_HEAD:"FRAGMENT_HEAD",FRAGMENT_MAIN_UV:"FRAGMENT_MAIN_UV",FRAGMENT_MAIN_IMAGE:"FRAGMENT_MAIN_IMAGE",VERTEX_HEAD:"VERTEX_HEAD",VERTEX_MAIN_SUPPORT:"VERTEX_MAIN_SUPPORT"},ss=class{constructor(){this.shaderParts=new Map([[m.FRAGMENT_HEAD,null],[m.FRAGMENT_MAIN_UV,null],[m.FRAGMENT_MAIN_IMAGE,null],[m.VERTEX_HEAD,null],[m.VERTEX_MAIN_SUPPORT,null]]),this.defines=new Map,this.uniforms=new Map,this.blendModes=new Map,this.extensions=new Set,this.attributes=z.NONE,this.varyings=new Set,this.uvTransformation=!1,this.readDepth=!1,this.colorSpace=Be}},ce=!1,Ee=class{constructor(e=null){this.originalMaterials=new Map,this.material=null,this.materials=null,this.materialsBackSide=null,this.materialsDoubleSide=null,this.materialsFlatShaded=null,this.materialsFlatShadedBackSide=null,this.materialsFlatShadedDoubleSide=null,this.setMaterial(e),this.meshCount=0,this.replaceMaterial=t=>{if(t.isMesh){let s;if(t.material.flatShading)switch(t.material.side){case ee:s=this.materialsFlatShadedDoubleSide;break;case J:s=this.materialsFlatShadedBackSide;break;default:s=this.materialsFlatShaded;break}else switch(t.material.side){case ee:s=this.materialsDoubleSide;break;case J:s=this.materialsBackSide;break;default:s=this.materials;break}this.originalMaterials.set(t,t.material),t.isSkinnedMesh?t.material=s[2]:t.isInstancedMesh?t.material=s[1]:t.material=s[0],++this.meshCount}}}cloneMaterial(e){if(!(e instanceof F))return e.clone();const t=e.uniforms,s=new Map;for(const r in t){const n=t[r].value;n.isRenderTargetTexture&&(t[r].value=null,s.set(r,n))}const i=e.clone();for(const r of s)t[r[0]].value=r[1],i.uniforms[r[0]].value=r[1];return i}setMaterial(e){if(this.disposeMaterials(),this.material=e,e!==null){const t=this.materials=[this.cloneMaterial(e),this.cloneMaterial(e),this.cloneMaterial(e)];for(const s of t)s.uniforms=Object.assign({},e.uniforms),s.side=pt;t[2].skinning=!0,this.materialsBackSide=t.map(s=>{const i=this.cloneMaterial(s);return i.uniforms=Object.assign({},e.uniforms),i.side=J,i}),this.materialsDoubleSide=t.map(s=>{const i=this.cloneMaterial(s);return i.uniforms=Object.assign({},e.uniforms),i.side=ee,i}),this.materialsFlatShaded=t.map(s=>{const i=this.cloneMaterial(s);return i.uniforms=Object.assign({},e.uniforms),i.flatShading=!0,i}),this.materialsFlatShadedBackSide=t.map(s=>{const i=this.cloneMaterial(s);return i.uniforms=Object.assign({},e.uniforms),i.flatShading=!0,i.side=J,i}),this.materialsFlatShadedDoubleSide=t.map(s=>{const i=this.cloneMaterial(s);return i.uniforms=Object.assign({},e.uniforms),i.flatShading=!0,i.side=ee,i})}}render(e,t,s){const i=e.shadowMap.enabled;if(e.shadowMap.enabled=!1,ce){const r=this.originalMaterials;this.meshCount=0,t.traverse(this.replaceMaterial),e.render(t,s);for(const n of r)n[0].material=n[1];this.meshCount!==r.size&&r.clear()}else{const r=t.overrideMaterial;t.overrideMaterial=this.material,e.render(t,s),t.overrideMaterial=r}e.shadowMap.enabled=i}disposeMaterials(){if(this.material!==null){const e=this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);for(const t of e)t.dispose()}}dispose(){this.originalMaterials.clear(),this.disposeMaterials()}static get workaroundEnabled(){return ce}static set workaroundEnabled(e){ce=e}},L=-1,M=class extends he{constructor(e,t=L,s=L,i=1){super(),this.resizable=e,this.baseSize=new T(1,1),this.preferredSize=new T(t,s),this.target=this.preferredSize,this.s=i,this.effectiveSize=new T,this.addEventListener("change",()=>this.updateEffectiveSize()),this.updateEffectiveSize()}updateEffectiveSize(){const e=this.baseSize,t=this.preferredSize,s=this.effectiveSize,i=this.scale;t.width!==L?s.width=t.width:t.height!==L?s.width=Math.round(t.height*(e.width/Math.max(e.height,1))):s.width=Math.round(e.width*i),t.height!==L?s.height=t.height:t.width!==L?s.height=Math.round(t.width/Math.max(e.width/Math.max(e.height,1),1)):s.height=Math.round(e.height*i)}get width(){return this.effectiveSize.width}set width(e){this.preferredWidth=e}get height(){return this.effectiveSize.height}set height(e){this.preferredHeight=e}getWidth(){return this.width}getHeight(){return this.height}get scale(){return this.s}set scale(e){this.s!==e&&(this.s=e,this.preferredSize.setScalar(L),this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}getScale(){return this.scale}setScale(e){this.scale=e}get baseWidth(){return this.baseSize.width}set baseWidth(e){this.baseSize.width!==e&&(this.baseSize.width=e,this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}getBaseWidth(){return this.baseWidth}setBaseWidth(e){this.baseWidth=e}get baseHeight(){return this.baseSize.height}set baseHeight(e){this.baseSize.height!==e&&(this.baseSize.height=e,this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}getBaseHeight(){return this.baseHeight}setBaseHeight(e){this.baseHeight=e}setBaseSize(e,t){(this.baseSize.width!==e||this.baseSize.height!==t)&&(this.baseSize.set(e,t),this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}get preferredWidth(){return this.preferredSize.width}set preferredWidth(e){this.preferredSize.width!==e&&(this.preferredSize.width=e,this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}getPreferredWidth(){return this.preferredWidth}setPreferredWidth(e){this.preferredWidth=e}get preferredHeight(){return this.preferredSize.height}set preferredHeight(e){this.preferredSize.height!==e&&(this.preferredSize.height=e,this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}getPreferredHeight(){return this.preferredHeight}setPreferredHeight(e){this.preferredHeight=e}setPreferredSize(e,t){(this.preferredSize.width!==e||this.preferredSize.height!==t)&&(this.preferredSize.set(e,t),this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}copy(e){this.s=e.scale,this.baseSize.set(e.baseWidth,e.baseHeight),this.preferredSize.set(e.preferredWidth,e.preferredHeight),this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height)}static get AUTO_SIZE(){return L}},p={ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},rs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",is="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",ns="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",as="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",os="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",cs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ls="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",us="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ds="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",hs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",fs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ps="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",vs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ms="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",gs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",xs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",bs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ss="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ys="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ts="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Es="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ms="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ws="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",Rs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",_s="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Bs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Us="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Cs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ks="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",As="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",Is="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",zs="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ds=new Map([[p.ADD,rs],[p.ALPHA,is],[p.AVERAGE,ns],[p.COLOR,as],[p.COLOR_BURN,os],[p.COLOR_DODGE,cs],[p.DARKEN,ls],[p.DIFFERENCE,us],[p.DIVIDE,ds],[p.DST,null],[p.EXCLUSION,hs],[p.HARD_LIGHT,fs],[p.HARD_MIX,ps],[p.HUE,vs],[p.INVERT,ms],[p.INVERT_RGB,gs],[p.LIGHTEN,xs],[p.LINEAR_BURN,bs],[p.LINEAR_DODGE,Ss],[p.LINEAR_LIGHT,ys],[p.LUMINOSITY,Ts],[p.MULTIPLY,Es],[p.NEGATION,Ms],[p.NORMAL,ws],[p.OVERLAY,Rs],[p.PIN_LIGHT,_s],[p.REFLECT,Bs],[p.SATURATION,Us],[p.SCREEN,Cs],[p.SOFT_LIGHT,ks],[p.SRC,As],[p.SUBTRACT,Is],[p.VIVID_LIGHT,zs]]),Ps=class extends he{constructor(e,t=1){super(),this._blendFunction=e,this.opacity=new v(t)}getOpacity(){return this.opacity.value}setOpacity(e){this.opacity.value=e}get blendFunction(){return this._blendFunction}set blendFunction(e){this._blendFunction=e,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(e){this.blendFunction=e}getShaderCode(){return Ds.get(this.blendFunction)}},Q=class extends he{constructor(e,t,{attributes:s=z.NONE,blendFunction:i=p.NORMAL,defines:r=new Map,uniforms:n=new Map,extensions:a=null,vertexShader:c=null}={}){super(),this.name=e,this.renderer=null,this.attributes=s,this.fragmentShader=t,this.vertexShader=c,this.defines=r,this.uniforms=n,this.extensions=a,this.blendMode=new Ps(i),this.blendMode.addEventListener("change",l=>this.setChanged()),this._inputColorSpace=Be,this._outputColorSpace=Ue}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(e){this._inputColorSpace=e,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e,this.setChanged()}set mainScene(e){}set mainCamera(e){}getName(){return this.name}setRenderer(e){this.renderer=e}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(e){this.attributes=e,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(e){this.fragmentShader=e,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(e){this.vertexShader=e,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(e,t=X){}update(e,t,s){}setSize(e,t){}initialize(e,t,s){}dispose(){for(const e of Object.keys(this)){const t=this[e];(t instanceof D||t instanceof Ce||t instanceof ke||t instanceof w)&&this[e].dispose()}}},fe={MEDIUM:2,LARGE:3},Os=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`,Ns="uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}",Ls=[new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10])],Fs=class extends F{constructor(e=new Se){super({name:"KawaseBlurMaterial",uniforms:{inputBuffer:new v(null),texelSize:new v(new Se),scale:new v(1),kernel:new v(0)},blending:W,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Os,vertexShader:Ns}),this.setTexelSize(e.x,e.y),this.kernelSize=fe.MEDIUM}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.inputBuffer=e}get kernelSequence(){return Ls[this.kernelSize]}get scale(){return this.uniforms.scale.value}set scale(e){this.uniforms.scale.value=e}getScale(){return this.uniforms.scale.value}setScale(e){this.uniforms.scale.value=e}getKernel(){return null}get kernel(){return this.uniforms.kernel.value}set kernel(e){this.uniforms.kernel.value=e}setKernel(e){this.kernel=e}setTexelSize(e,t){this.uniforms.texelSize.value.set(e,t,e*.5,t*.5)}setSize(e,t){const s=1/e,i=1/t;this.uniforms.texelSize.value.set(s,i,s*.5,i*.5)}},Hs=class extends w{constructor({kernelSize:e=fe.MEDIUM,resolutionScale:t=.5,width:s=M.AUTO_SIZE,height:i=M.AUTO_SIZE,resolutionX:r=s,resolutionY:n=i}={}){super("KawaseBlurPass"),this.renderTargetA=new D(1,1,{depthBuffer:!1}),this.renderTargetA.texture.name="Blur.Target.A",this.renderTargetB=this.renderTargetA.clone(),this.renderTargetB.texture.name="Blur.Target.B";const a=this.resolution=new M(this,r,n,t);a.addEventListener("change",c=>this.setSize(a.baseWidth,a.baseHeight)),this._blurMaterial=new Fs,this._blurMaterial.kernelSize=e,this.copyMaterial=new ze}getResolution(){return this.resolution}get blurMaterial(){return this._blurMaterial}set blurMaterial(e){this._blurMaterial=e}get dithering(){return this.copyMaterial.dithering}set dithering(e){this.copyMaterial.dithering=e}get kernelSize(){return this.blurMaterial.kernelSize}set kernelSize(e){this.blurMaterial.kernelSize=e}get width(){return this.resolution.width}set width(e){this.resolution.preferredWidth=e}get height(){return this.resolution.height}set height(e){this.resolution.preferredHeight=e}get scale(){return this.blurMaterial.scale}set scale(e){this.blurMaterial.scale=e}getScale(){return this.blurMaterial.scale}setScale(e){this.blurMaterial.scale=e}getKernelSize(){return this.kernelSize}setKernelSize(e){this.kernelSize=e}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}render(e,t,s,i,r){const n=this.scene,a=this.camera,c=this.renderTargetA,l=this.renderTargetB,d=this.blurMaterial,h=d.kernelSequence;let u=t;this.fullscreenMaterial=d;for(let g=0,S=h.length;g<S;++g){const R=g&1?l:c;d.kernel=h[g],d.inputBuffer=u.texture,e.setRenderTarget(R),e.render(n,a),u=R}this.fullscreenMaterial=this.copyMaterial,this.copyMaterial.inputBuffer=u.texture,e.setRenderTarget(this.renderToScreen?null:s),e.render(n,a)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t);const i=s.width,r=s.height;this.renderTargetA.setSize(i,r),this.renderTargetB.setSize(i,r),this.blurMaterial.setSize(e,t)}initialize(e,t,s){s!==void 0&&(this.renderTargetA.texture.type=s,this.renderTargetB.texture.type=s,s!==V?(this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1"):e!==null&&e.outputColorSpace===E&&(this.renderTargetA.texture.colorSpace=E,this.renderTargetB.texture.colorSpace=E))}static get AUTO_SIZE(){return M.AUTO_SIZE}},js=`#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`,Gs=class extends F{constructor(e=!1,t=null){super({name:"LuminanceMaterial",defines:{THREE_REVISION:Ae.replace(/\D+/g,"")},uniforms:{inputBuffer:new v(null),threshold:new v(0),smoothing:new v(1),range:new v(null)},blending:W,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:js,vertexShader:Ie}),this.colorOutput=e,this.luminanceRange=t}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.uniforms.inputBuffer.value=e}get threshold(){return this.uniforms.threshold.value}set threshold(e){this.smoothing>0||e>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.threshold.value=e}getThreshold(){return this.threshold}setThreshold(e){this.threshold=e}get smoothing(){return this.uniforms.smoothing.value}set smoothing(e){this.threshold>0||e>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.smoothing.value=e}getSmoothingFactor(){return this.smoothing}setSmoothingFactor(e){this.smoothing=e}get useThreshold(){return this.threshold>0||this.smoothing>0}set useThreshold(e){}get colorOutput(){return this.defines.COLOR!==void 0}set colorOutput(e){e?this.defines.COLOR="1":delete this.defines.COLOR,this.needsUpdate=!0}isColorOutputEnabled(e){return this.colorOutput}setColorOutputEnabled(e){this.colorOutput=e}get useRange(){return this.luminanceRange!==null}set useRange(e){this.luminanceRange=null}get luminanceRange(){return this.uniforms.range.value}set luminanceRange(e){e!==null?this.defines.RANGE="1":delete this.defines.RANGE,this.uniforms.range.value=e,this.needsUpdate=!0}getLuminanceRange(){return this.luminanceRange}setLuminanceRange(e){this.luminanceRange=e}},Vs=class extends w{constructor({renderTarget:e,luminanceRange:t,colorOutput:s,resolutionScale:i=1,width:r=M.AUTO_SIZE,height:n=M.AUTO_SIZE,resolutionX:a=r,resolutionY:c=n}={}){super("LuminancePass"),this.fullscreenMaterial=new Gs(s,t),this.needsSwap=!1,this.renderTarget=e,this.renderTarget===void 0&&(this.renderTarget=new D(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="LuminancePass.Target");const l=this.resolution=new M(this,a,c,i);l.addEventListener("change",d=>this.setSize(l.baseWidth,l.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}render(e,t,s,i,r){const n=this.fullscreenMaterial;n.inputBuffer=t.texture,e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t),this.renderTarget.setSize(s.width,s.height)}initialize(e,t,s){s!==void 0&&s!==V&&(this.renderTarget.texture.type=s,this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}},Ws=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.0555555
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`,$s="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}",Ks=class extends F{constructor(){super({name:"DownsamplingMaterial",uniforms:{inputBuffer:new v(null),texelSize:new v(new T)},blending:W,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Ws,vertexShader:$s})}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},Xs=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`,qs="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}",Zs=class extends F{constructor(){super({name:"UpsamplingMaterial",uniforms:{inputBuffer:new v(null),supportBuffer:new v(null),texelSize:new v(new T),radius:new v(.85)},blending:W,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Xs,vertexShader:qs})}set inputBuffer(e){this.uniforms.inputBuffer.value=e}set supportBuffer(e){this.uniforms.supportBuffer.value=e}get radius(){return this.uniforms.radius.value}set radius(e){this.uniforms.radius.value=e}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},Ys=class extends w{constructor(){super("MipmapBlurPass"),this.needsSwap=!1,this.renderTarget=new D(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Upsampling.Mipmap0",this.downsamplingMipmaps=[],this.upsamplingMipmaps=[],this.downsamplingMaterial=new Ks,this.upsamplingMaterial=new Zs,this.resolution=new T}get texture(){return this.renderTarget.texture}get levels(){return this.downsamplingMipmaps.length}set levels(e){if(this.levels!==e){const t=this.renderTarget;this.dispose(),this.downsamplingMipmaps=[],this.upsamplingMipmaps=[];for(let s=0;s<e;++s){const i=t.clone();i.texture.name="Downsampling.Mipmap"+s,this.downsamplingMipmaps.push(i)}this.upsamplingMipmaps.push(t);for(let s=1,i=e-1;s<i;++s){const r=t.clone();r.texture.name="Upsampling.Mipmap"+s,this.upsamplingMipmaps.push(r)}this.setSize(this.resolution.x,this.resolution.y)}}get radius(){return this.upsamplingMaterial.radius}set radius(e){this.upsamplingMaterial.radius=e}render(e,t,s,i,r){const{scene:n,camera:a}=this,{downsamplingMaterial:c,upsamplingMaterial:l}=this,{downsamplingMipmaps:d,upsamplingMipmaps:h}=this;let u=t;this.fullscreenMaterial=c;for(let g=0,S=d.length;g<S;++g){const R=d[g];c.setSize(u.width,u.height),c.inputBuffer=u.texture,e.setRenderTarget(R),e.render(n,a),u=R}this.fullscreenMaterial=l;for(let g=h.length-1;g>=0;--g){const S=h[g];l.setSize(u.width,u.height),l.inputBuffer=u.texture,l.supportBuffer=d[g].texture,e.setRenderTarget(S),e.render(n,a),u=S}}setSize(e,t){const s=this.resolution;s.set(e,t);let i=s.width,r=s.height;for(let n=0,a=this.downsamplingMipmaps.length;n<a;++n)i=Math.round(i*.5),r=Math.round(r*.5),this.downsamplingMipmaps[n].setSize(i,r),n<this.upsamplingMipmaps.length&&this.upsamplingMipmaps[n].setSize(i,r)}initialize(e,t,s){if(s!==void 0){const i=this.downsamplingMipmaps.concat(this.upsamplingMipmaps);for(const r of i)r.texture.type=s;if(s!==V)this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1";else if(e!==null&&e.outputColorSpace===E)for(const r of i)r.texture.colorSpace=E}}dispose(){super.dispose();for(const e of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))e.dispose()}},Qs=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`,Js=class extends Q{constructor({blendFunction:e=p.SCREEN,luminanceThreshold:t=1,luminanceSmoothing:s=.03,mipmapBlur:i=!0,intensity:r=1,radius:n=.85,levels:a=8,kernelSize:c=fe.LARGE,resolutionScale:l=.5,width:d=M.AUTO_SIZE,height:h=M.AUTO_SIZE,resolutionX:u=d,resolutionY:g=h}={}){super("BloomEffect",Qs,{blendFunction:e,uniforms:new Map([["map",new v(null)],["intensity",new v(r)]])}),this.renderTarget=new D(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Bloom.Target",this.blurPass=new Hs({kernelSize:c}),this.luminancePass=new Vs({colorOutput:!0}),this.luminanceMaterial.threshold=t,this.luminanceMaterial.smoothing=s,this.mipmapBlurPass=new Ys,this.mipmapBlurPass.enabled=i,this.mipmapBlurPass.radius=n,this.mipmapBlurPass.levels=a,this.uniforms.get("map").value=i?this.mipmapBlurPass.texture:this.renderTarget.texture;const S=this.resolution=new M(this,u,g,l);S.addEventListener("change",R=>this.setSize(S.baseWidth,S.baseHeight))}get texture(){return this.mipmapBlurPass.enabled?this.mipmapBlurPass.texture:this.renderTarget.texture}getTexture(){return this.texture}getResolution(){return this.resolution}getBlurPass(){return this.blurPass}getLuminancePass(){return this.luminancePass}get luminanceMaterial(){return this.luminancePass.fullscreenMaterial}getLuminanceMaterial(){return this.luminancePass.fullscreenMaterial}get width(){return this.resolution.width}set width(e){this.resolution.preferredWidth=e}get height(){return this.resolution.height}set height(e){this.resolution.preferredHeight=e}get dithering(){return this.blurPass.dithering}set dithering(e){this.blurPass.dithering=e}get kernelSize(){return this.blurPass.kernelSize}set kernelSize(e){this.blurPass.kernelSize=e}get distinction(){return console.warn(this.name,"distinction was removed"),1}set distinction(e){console.warn(this.name,"distinction was removed")}get intensity(){return this.uniforms.get("intensity").value}set intensity(e){this.uniforms.get("intensity").value=e}getIntensity(){return this.intensity}setIntensity(e){this.intensity=e}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}update(e,t,s){const i=this.renderTarget,r=this.luminancePass;r.enabled?(r.render(e,t),this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(e,r.renderTarget):this.blurPass.render(e,r.renderTarget,i)):this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(e,t):this.blurPass.render(e,t,i)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t),this.renderTarget.setSize(s.width,s.height),this.blurPass.resolution.copy(s),this.luminancePass.setSize(e,t),this.mipmapBlurPass.setSize(e,t)}initialize(e,t,s){this.blurPass.initialize(e,t,s),this.luminancePass.initialize(e,t,s),this.mipmapBlurPass.initialize(e,t,s),s!==void 0&&(this.renderTarget.texture.type=s,e!==null&&e.outputColorSpace===E&&(this.renderTarget.texture.colorSpace=E))}},er=`#ifdef RADIAL_MODULATION
uniform float modulationOffset;
#endif
varying float vActive;varying vec2 vUvR;varying vec2 vUvB;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){vec2 ra=inputColor.ra;vec2 ba=inputColor.ba;
#ifdef RADIAL_MODULATION
const vec2 center=vec2(0.5);float d=distance(uv,center)*2.0;d=max(d-modulationOffset,0.0);if(vActive>0.0&&d>0.0){ra=texture2D(inputBuffer,mix(uv,vUvR,d)).ra;ba=texture2D(inputBuffer,mix(uv,vUvB,d)).ba;}
#else
if(vActive>0.0){ra=texture2D(inputBuffer,vUvR).ra;ba=texture2D(inputBuffer,vUvB).ba;}
#endif
outputColor=vec4(ra.x,inputColor.g,ba.x,max(max(ra.y,ba.y),inputColor.a));}`,tr="uniform vec2 offset;varying float vActive;varying vec2 vUvR;varying vec2 vUvB;void mainSupport(const in vec2 uv){vec2 shift=offset*vec2(1.0,aspect);vActive=(shift.x!=0.0||shift.y!=0.0)?1.0:0.0;vUvR=uv+shift;vUvB=uv-shift;}",sr=class extends Q{constructor({offset:e=new T(.001,5e-4),radialModulation:t=!1,modulationOffset:s=.15}={}){super("ChromaticAberrationEffect",er,{vertexShader:tr,attributes:z.CONVOLUTION,uniforms:new Map([["offset",new v(e)],["modulationOffset",new v(s)]])}),this.radialModulation=t}get offset(){return this.uniforms.get("offset").value}set offset(e){this.uniforms.get("offset").value=e}get radialModulation(){return this.defines.has("RADIAL_MODULATION")}set radialModulation(e){e?this.defines.set("RADIAL_MODULATION","1"):this.defines.delete("RADIAL_MODULATION"),this.setChanged()}get modulationOffset(){return this.uniforms.get("modulationOffset").value}set modulationOffset(e){this.uniforms.get("modulationOffset").value=e}getOffset(){return this.offset}setOffset(e){this.offset=e}},Pe=class extends w{constructor(e,t,s=null){super("RenderPass",e,t),this.needsSwap=!1,this.clearPass=new De,this.overrideMaterialManager=s===null?null:new Ee(s),this.ignoreBackground=!1,this.skipShadowMapUpdate=!1,this.selection=null}set mainScene(e){this.scene=e}set mainCamera(e){this.camera=e}get renderToScreen(){return super.renderToScreen}set renderToScreen(e){super.renderToScreen=e,this.clearPass.renderToScreen=e}get overrideMaterial(){const e=this.overrideMaterialManager;return e!==null?e.material:null}set overrideMaterial(e){const t=this.overrideMaterialManager;e!==null?t!==null?t.setMaterial(e):this.overrideMaterialManager=new Ee(e):t!==null&&(t.dispose(),this.overrideMaterialManager=null)}getOverrideMaterial(){return this.overrideMaterial}setOverrideMaterial(e){this.overrideMaterial=e}get clear(){return this.clearPass.enabled}set clear(e){this.clearPass.enabled=e}getSelection(){return this.selection}setSelection(e){this.selection=e}isBackgroundDisabled(){return this.ignoreBackground}setBackgroundDisabled(e){this.ignoreBackground=e}isShadowMapDisabled(){return this.skipShadowMapUpdate}setShadowMapDisabled(e){this.skipShadowMapUpdate=e}getClearPass(){return this.clearPass}render(e,t,s,i,r){const n=this.scene,a=this.camera,c=this.selection,l=a.layers.mask,d=n.background,h=e.shadowMap.autoUpdate,u=this.renderToScreen?null:t;c!==null&&a.layers.set(c.getLayer()),this.skipShadowMapUpdate&&(e.shadowMap.autoUpdate=!1),(this.ignoreBackground||this.clearPass.overrideClearColor!==null)&&(n.background=null),this.clearPass.enabled&&this.clearPass.render(e,t),e.setRenderTarget(u),this.overrideMaterialManager!==null?this.overrideMaterialManager.render(e,n,a):e.render(n,a),a.layers.mask=l,n.background=d,e.shadowMap.autoUpdate=h}},Z={DEFAULT:0,ESKIL:1},rr=`#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
#ifdef DOWNSAMPLE_NORMALS
uniform lowp sampler2D normalBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}int findBestDepth(const in float samples[4]){float c=(samples[0]+samples[1]+samples[2]+samples[3])*0.25;float distances[4];distances[0]=abs(c-samples[0]);distances[1]=abs(c-samples[1]);distances[2]=abs(c-samples[2]);distances[3]=abs(c-samples[3]);float maxDistance=max(max(distances[0],distances[1]),max(distances[2],distances[3]));int remaining[3];int rejected[3];int i,j,k;for(i=0,j=0,k=0;i<4;++i){if(distances[i]<maxDistance){remaining[j++]=i;}else{rejected[k++]=i;}}for(;j<3;++j){remaining[j]=rejected[--k];}vec3 s=vec3(samples[remaining[0]],samples[remaining[1]],samples[remaining[2]]);c=(s.x+s.y+s.z)/3.0;distances[0]=abs(c-s.x);distances[1]=abs(c-s.y);distances[2]=abs(c-s.z);float minDistance=min(distances[0],min(distances[1],distances[2]));for(i=0;i<3;++i){if(distances[i]==minDistance){break;}}return remaining[i];}void main(){float d[4];d[0]=readDepth(vUv0);d[1]=readDepth(vUv1);d[2]=readDepth(vUv2);d[3]=readDepth(vUv3);int index=findBestDepth(d);
#ifdef DOWNSAMPLE_NORMALS
vec3 n[4];n[0]=texture2D(normalBuffer,vUv0).rgb;n[1]=texture2D(normalBuffer,vUv1).rgb;n[2]=texture2D(normalBuffer,vUv2).rgb;n[3]=texture2D(normalBuffer,vUv3).rgb;
#else
vec3 n[4];n[0]=vec3(0.0);n[1]=vec3(0.0);n[2]=vec3(0.0);n[3]=vec3(0.0);
#endif
gl_FragColor=vec4(n[index],d[index]);}`,ir="uniform vec2 texelSize;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vUv0=uv;vUv1=vec2(uv.x,uv.y+texelSize.y);vUv2=vec2(uv.x+texelSize.x,uv.y);vUv3=uv+texelSize;gl_Position=vec4(position.xy,1.0,1.0);}",nr=class extends F{constructor(){super({name:"DepthDownsamplingMaterial",defines:{DEPTH_PACKING:"0"},uniforms:{depthBuffer:new v(null),normalBuffer:new v(null),texelSize:new v(new T)},blending:W,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:rr,vertexShader:ir})}set depthBuffer(e){this.uniforms.depthBuffer.value=e}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}setDepthBuffer(e,t=X){this.depthBuffer=e,this.depthPacking=t}set normalBuffer(e){this.uniforms.normalBuffer.value=e,e!==null?this.defines.DOWNSAMPLE_NORMALS="1":delete this.defines.DOWNSAMPLE_NORMALS,this.needsUpdate=!0}setNormalBuffer(e){this.normalBuffer=e}setTexelSize(e,t){this.uniforms.texelSize.value.set(e,t)}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},ar=class extends w{constructor({normalBuffer:e=null,resolutionScale:t=.5,width:s=M.AUTO_SIZE,height:i=M.AUTO_SIZE,resolutionX:r=s,resolutionY:n=i}={}){super("DepthDownsamplingPass");const a=new nr;a.normalBuffer=e,this.fullscreenMaterial=a,this.needsDepthTexture=!0,this.needsSwap=!1,this.renderTarget=new D(1,1,{minFilter:se,magFilter:se,depthBuffer:!1,type:dt}),this.renderTarget.texture.name="DepthDownsamplingPass.Target",this.renderTarget.texture.generateMipmaps=!1;const c=this.resolution=new M(this,r,n,t);c.addEventListener("change",l=>this.setSize(c.baseWidth,c.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}setDepthTexture(e,t=X){this.fullscreenMaterial.depthBuffer=e,this.fullscreenMaterial.depthPacking=t}render(e,t,s,i,r){e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t),this.renderTarget.setSize(s.width,s.height),this.fullscreenMaterial.setSize(e,t)}initialize(e,t,s){const i=e.getContext();if(!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float")))throw new Error("Rendering to float texture is not supported.")}},or=`uniform float offset;uniform float darkness;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){const vec2 center=vec2(0.5);vec3 color=inputColor.rgb;
#if VIGNETTE_TECHNIQUE == 0
float d=distance(uv,center);color*=smoothstep(0.8,offset*0.799,d*(darkness+offset));
#else
vec2 coord=(uv-center)*vec2(offset);color=mix(color,vec3(1.0-darkness),dot(coord,coord));
#endif
outputColor=vec4(color,inputColor.a);}`,cr=class extends Q{constructor({blendFunction:e,eskil:t=!1,technique:s=t?Z.ESKIL:Z.DEFAULT,offset:i=.5,darkness:r=.5}={}){super("VignetteEffect",or,{blendFunction:e,defines:new Map([["VIGNETTE_TECHNIQUE",s.toFixed(0)]]),uniforms:new Map([["offset",new v(i)],["darkness",new v(r)]])})}get technique(){return Number(this.defines.get("VIGNETTE_TECHNIQUE"))}set technique(e){this.technique!==e&&(this.defines.set("VIGNETTE_TECHNIQUE",e.toFixed(0)),this.setChanged())}get eskil(){return this.technique===Z.ESKIL}set eskil(e){this.technique=e?Z.ESKIL:Z.DEFAULT}getTechnique(){return this.technique}setTechnique(e){this.technique=e}get offset(){return this.uniforms.get("offset").value}set offset(e){this.uniforms.get("offset").value=e}getOffset(){return this.offset}setOffset(e){this.offset=e}get darkness(){return this.uniforms.get("darkness").value}set darkness(e){this.uniforms.get("darkness").value=e}getDarkness(){return this.darkness}setDarkness(e){this.darkness=e}},lr=`#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`,ur="uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}",dr=class extends F{constructor(e,t,s,i,r=!1){super({name:"EffectMaterial",defines:{THREE_REVISION:Ae.replace(/\D+/g,""),DEPTH_PACKING:"0",ENCODE_OUTPUT:"1"},uniforms:{inputBuffer:new v(null),depthBuffer:new v(null),resolution:new v(new T),texelSize:new v(new T),cameraNear:new v(.3),cameraFar:new v(1e3),aspect:new v(1),time:new v(0)},blending:W,toneMapped:!1,depthWrite:!1,depthTest:!1,dithering:r}),e&&this.setShaderParts(e),t&&this.setDefines(t),s&&this.setUniforms(s),this.copyCameraSettings(i)}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.uniforms.inputBuffer.value=e}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(e){this.uniforms.depthBuffer.value=e}get depthPacking(){return Number(this.defines.DEPTH_PACKING)}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}setDepthBuffer(e,t=X){this.depthBuffer=e,this.depthPacking=t}setShaderData(e){this.setShaderParts(e.shaderParts),this.setDefines(e.defines),this.setUniforms(e.uniforms),this.setExtensions(e.extensions)}setShaderParts(e){return this.fragmentShader=lr.replace(m.FRAGMENT_HEAD,e.get(m.FRAGMENT_HEAD)||"").replace(m.FRAGMENT_MAIN_UV,e.get(m.FRAGMENT_MAIN_UV)||"").replace(m.FRAGMENT_MAIN_IMAGE,e.get(m.FRAGMENT_MAIN_IMAGE)||""),this.vertexShader=ur.replace(m.VERTEX_HEAD,e.get(m.VERTEX_HEAD)||"").replace(m.VERTEX_MAIN_SUPPORT,e.get(m.VERTEX_MAIN_SUPPORT)||""),this.needsUpdate=!0,this}setDefines(e){for(const t of e.entries())this.defines[t[0]]=t[1];return this.needsUpdate=!0,this}setUniforms(e){for(const t of e.entries())this.uniforms[t[0]]=t[1];return this}setExtensions(e){this.extensions={};for(const t of e)this.extensions[t]=!0;return this}get encodeOutput(){return this.defines.ENCODE_OUTPUT!==void 0}set encodeOutput(e){this.encodeOutput!==e&&(e?this.defines.ENCODE_OUTPUT="1":delete this.defines.ENCODE_OUTPUT,this.needsUpdate=!0)}isOutputEncodingEnabled(e){return this.encodeOutput}setOutputEncodingEnabled(e){this.encodeOutput=e}get time(){return this.uniforms.time.value}set time(e){this.uniforms.time.value=e}setDeltaTime(e){this.uniforms.time.value+=e}adoptCameraSettings(e){this.copyCameraSettings(e)}copyCameraSettings(e){e&&(this.uniforms.cameraNear.value=e.near,this.uniforms.cameraFar.value=e.far,e instanceof vt?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(e,t){const s=this.uniforms;s.resolution.value.set(e,t),s.texelSize.value.set(1/e,1/t),s.aspect.value=e/t}static get Section(){return m}};function Me(e,t,s){for(const i of t){const r="$1"+e+i.charAt(0).toUpperCase()+i.slice(1),n=new RegExp("([^\\.])(\\b"+i+"\\b)","g");for(const a of s.entries())a[1]!==null&&s.set(a[0],a[1].replace(n,r))}}function hr(e,t,s){let i=t.getFragmentShader(),r=t.getVertexShader();const n=i!==void 0&&/mainImage/.test(i),a=i!==void 0&&/mainUv/.test(i);if(s.attributes|=t.getAttributes(),i===void 0)throw new Error(`Missing fragment shader (${t.name})`);if(a&&s.attributes&z.CONVOLUTION)throw new Error(`Effects that transform UVs are incompatible with convolution effects (${t.name})`);if(!n&&!a)throw new Error(`Could not find mainImage or mainUv function (${t.name})`);{const c=/\w+\s+(\w+)\([\w\s,]*\)\s*{/g,l=s.shaderParts;let d=l.get(m.FRAGMENT_HEAD)||"",h=l.get(m.FRAGMENT_MAIN_UV)||"",u=l.get(m.FRAGMENT_MAIN_IMAGE)||"",g=l.get(m.VERTEX_HEAD)||"",S=l.get(m.VERTEX_MAIN_SUPPORT)||"";const R=new Set,_=new Set;if(a&&(h+=`	${e}MainUv(UV);
`,s.uvTransformation=!0),r!==null&&/mainSupport/.test(r)){const y=/mainSupport *\([\w\s]*?uv\s*?\)/.test(r);S+=`	${e}MainSupport(`,S+=y?`vUv);
`:`);
`;for(const b of r.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))for(const B of b[1].split(/\s*,\s*/))s.varyings.add(B),R.add(B),_.add(B);for(const b of r.matchAll(c))_.add(b[1])}for(const y of i.matchAll(c))_.add(y[1]);for(const y of t.defines.keys())_.add(y.replace(/\([\w\s,]*\)/g,""));for(const y of t.uniforms.keys())_.add(y);_.delete("while"),_.delete("for"),_.delete("if"),t.uniforms.forEach((y,b)=>s.uniforms.set(e+b.charAt(0).toUpperCase()+b.slice(1),y)),t.defines.forEach((y,b)=>s.defines.set(e+b.charAt(0).toUpperCase()+b.slice(1),y));const H=new Map([["fragment",i],["vertex",r]]);Me(e,_,s.defines),Me(e,_,H),i=H.get("fragment"),r=H.get("vertex");const I=t.blendMode;if(s.blendModes.set(I.blendFunction,I),n){t.inputColorSpace!==null&&t.inputColorSpace!==s.colorSpace&&(u+=t.inputColorSpace===E?`color0 = sRGBTransferOETF(color0);
	`:`color0 = sRGBToLinear(color0);
	`),t.outputColorSpace!==Ue?s.colorSpace=t.outputColorSpace:t.inputColorSpace!==null&&(s.colorSpace=t.inputColorSpace);const y=/MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;u+=`${e}MainImage(color0, UV, `,s.attributes&z.DEPTH&&y.test(i)&&(u+="depth, ",s.readDepth=!0),u+=`color1);
	`;const b=e+"BlendOpacity";s.uniforms.set(b,I.opacity),u+=`color0 = blend${I.blendFunction}(color0, color1, ${b});

	`,d+=`uniform float ${b};

`}if(d+=i+`
`,r!==null&&(g+=r+`
`),l.set(m.FRAGMENT_HEAD,d),l.set(m.FRAGMENT_MAIN_UV,h),l.set(m.FRAGMENT_MAIN_IMAGE,u),l.set(m.VERTEX_HEAD,g),l.set(m.VERTEX_MAIN_SUPPORT,S),t.extensions!==null)for(const y of t.extensions)s.extensions.add(y)}}var fr=class extends w{constructor(e,...t){super("EffectPass"),this.fullscreenMaterial=new dr(null,null,null,e),this.listener=s=>this.handleEvent(s),this.effects=[],this.setEffects(t),this.skipRendering=!1,this.minTime=1,this.maxTime=Number.POSITIVE_INFINITY,this.timeScale=1}set mainScene(e){for(const t of this.effects)t.mainScene=e}set mainCamera(e){this.fullscreenMaterial.copyCameraSettings(e);for(const t of this.effects)t.mainCamera=e}get encodeOutput(){return this.fullscreenMaterial.encodeOutput}set encodeOutput(e){this.fullscreenMaterial.encodeOutput=e}get dithering(){return this.fullscreenMaterial.dithering}set dithering(e){const t=this.fullscreenMaterial;t.dithering=e,t.needsUpdate=!0}setEffects(e){for(const t of this.effects)t.removeEventListener("change",this.listener);this.effects=e.sort((t,s)=>s.attributes-t.attributes);for(const t of this.effects)t.addEventListener("change",this.listener)}updateMaterial(){const e=new ss;let t=0;for(const a of this.effects)if(a.blendMode.blendFunction===p.DST)e.attributes|=a.getAttributes()&z.DEPTH;else{if(e.attributes&a.getAttributes()&z.CONVOLUTION)throw new Error(`Convolution effects cannot be merged (${a.name})`);hr("e"+t++,a,e)}let s=e.shaderParts.get(m.FRAGMENT_HEAD),i=e.shaderParts.get(m.FRAGMENT_MAIN_IMAGE),r=e.shaderParts.get(m.FRAGMENT_MAIN_UV);const n=/\bblend\b/g;for(const a of e.blendModes.values())s+=a.getShaderCode().replace(n,`blend${a.blendFunction}`)+`
`;e.attributes&z.DEPTH?(e.readDepth&&(i=`float depth = readDepth(UV);

	`+i),this.needsDepthTexture=this.getDepthTexture()===null):this.needsDepthTexture=!1,e.colorSpace===E&&(i+=`color0 = sRGBToLinear(color0);
	`),e.uvTransformation?(r=`vec2 transformedUv = vUv;
`+r,e.defines.set("UV","transformedUv")):e.defines.set("UV","vUv"),e.shaderParts.set(m.FRAGMENT_HEAD,s),e.shaderParts.set(m.FRAGMENT_MAIN_IMAGE,i),e.shaderParts.set(m.FRAGMENT_MAIN_UV,r);for(const[a,c]of e.shaderParts)c!==null&&e.shaderParts.set(a,c.trim().replace(/^#/,`
#`));this.skipRendering=t===0,this.needsSwap=!this.skipRendering,this.fullscreenMaterial.setShaderData(e)}recompile(){this.updateMaterial()}getDepthTexture(){return this.fullscreenMaterial.depthBuffer}setDepthTexture(e,t=X){this.fullscreenMaterial.depthBuffer=e,this.fullscreenMaterial.depthPacking=t;for(const s of this.effects)s.setDepthTexture(e,t)}render(e,t,s,i,r){for(const n of this.effects)n.update(e,t,i);if(!this.skipRendering||this.renderToScreen){const n=this.fullscreenMaterial;n.inputBuffer=t.texture,n.time+=i*this.timeScale,e.setRenderTarget(this.renderToScreen?null:s),e.render(this.scene,this.camera)}}setSize(e,t){this.fullscreenMaterial.setSize(e,t);for(const s of this.effects)s.setSize(e,t)}initialize(e,t,s){this.renderer=e;for(const i of this.effects)i.initialize(e,t,s);this.updateMaterial(),s!==void 0&&s!==V&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}dispose(){super.dispose();for(const e of this.effects)e.removeEventListener("change",this.listener),e.dispose()}handleEvent(e){switch(e.type){case"change":this.recompile();break}}},pr=class extends w{constructor(e,t,{renderTarget:s,resolutionScale:i=1,width:r=M.AUTO_SIZE,height:n=M.AUTO_SIZE,resolutionX:a=r,resolutionY:c=n}={}){super("NormalPass"),this.needsSwap=!1,this.renderPass=new Pe(e,t,new ut);const l=this.renderPass;l.ignoreBackground=!0,l.skipShadowMapUpdate=!0;const d=l.getClearPass();d.overrideClearColor=new re(7829503),d.overrideClearAlpha=1,this.renderTarget=s,this.renderTarget===void 0&&(this.renderTarget=new D(1,1,{minFilter:se,magFilter:se}),this.renderTarget.texture.name="NormalPass.Target");const h=this.resolution=new M(this,a,c,i);h.addEventListener("change",u=>this.setSize(h.baseWidth,h.baseHeight))}set mainScene(e){this.renderPass.mainScene=e}set mainCamera(e){this.renderPass.mainCamera=e}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}render(e,t,s,i,r){const n=this.renderToScreen?null:this.renderTarget;this.renderPass.render(e,n,n)}setSize(e,t){const s=this.resolution;s.setBaseSize(e,t),this.renderTarget.setSize(s.width,s.height)}};const vr=f.createContext(null),we=e=>(e.getAttributes()&z.CONVOLUTION)===z.CONVOLUTION,mr=K.memo(f.forwardRef(({children:e,camera:t,scene:s,resolutionScale:i,enabled:r=!0,renderPriority:n=1,autoClear:a=!0,depthBuffer:c,enableNormalPass:l,stencilBuffer:d,multisampling:h=8,frameBufferType:u=xt},g)=>{const{gl:S,scene:R,camera:_,size:H}=ue(),I=s||R,y=t||_,[b,B,j]=f.useMemo(()=>{const N=Ge(),U=new ts(S,{depthBuffer:c,stencilBuffer:d,multisampling:h>0&&N?h:0,frameBufferType:u});U.addPass(new Pe(I,y));let P=null,C=null;return l&&(C=new pr(I,y),C.enabled=!1,U.addPass(C),i!==void 0&&N&&(P=new ar({normalBuffer:C.texture,resolutionScale:i}),P.enabled=!1,U.addPass(P))),[U,C,P]},[y,S,c,d,h,u,I,l,i]);f.useEffect(()=>b==null?void 0:b.setSize(H.width,H.height),[b,H]),O((N,U)=>{if(r){const P=S.autoClear;S.autoClear=a,d&&!a&&S.clearStencil(),b.render(U),S.autoClear=P}},r?n:0);const ve=f.useRef(null);f.useLayoutEffect(()=>{var N;const U=[],P=(N=ve.current)==null?void 0:N.__r3f;if(P&&b){const C=P.objects;for(let G=0;G<C.length;G++){const q=C[G];if(q instanceof Q){const me=[q];if(!we(q)){let ne=null;for(;(ne=C[G+1])instanceof Q&&!we(ne);)me.push(ne),G++}const Ne=new fr(y,...me);U.push(Ne)}else q instanceof w&&U.push(q)}for(const G of U)b==null||b.addPass(G);B&&(B.enabled=!0),j&&(j.enabled=!0)}return()=>{for(const C of U)b==null||b.removePass(C);B&&(B.enabled=!1),j&&(j.enabled=!1)}},[b,e,y,B,j]),f.useEffect(()=>{const N=S.toneMapping;return S.toneMapping=bt,()=>{S.toneMapping=N}},[S]);const Oe=f.useMemo(()=>({composer:b,normalPass:B,downSamplingPass:j,resolutionScale:i,camera:y,scene:I}),[b,B,j,i,y,I]);return f.useImperativeHandle(g,()=>b,[b]),o.jsx(vr.Provider,{value:Oe,children:o.jsx("group",{ref:ve,children:e})})}));let gr=0;const Re=new WeakMap,pe=(e,t)=>K.forwardRef(function({blendFunction:i=t==null?void 0:t.blendFunction,opacity:r=t==null?void 0:t.opacity,...n},a){let c=Re.get(e);if(!c){const h=`@react-three/postprocessing/${e.name}-${gr++}`;He({[h]:e}),Re.set(e,c=h)}const l=ue(h=>h.camera),d=K.useMemo(()=>{var h,u;return[...(h=t==null?void 0:t.args)!=null?h:[],...(u=n.args)!=null?u:[{...t,...n}]]},[JSON.stringify(n)]);return o.jsx(c,{camera:l,"blendMode-blendFunction":i,"blendMode-opacity-value":r,...n,ref:a,args:d})}),xr=pe(Js,{blendFunction:p.ADD}),br=pe(sr),Sr=pe(cr);function yr({count:e=150}){const t=f.useRef(),s=f.useMemo(()=>{const r=new Float32Array(e*3),n=new Float32Array(e*3);for(let a=0;a<e;a++){const c=a*3,l=Math.pow(Math.random(),2)*8,d=Math.random()*Math.PI*2,h=Math.acos(Math.random()*2-1);r[c]=l*Math.sin(h)*Math.cos(d),r[c+1]=l*Math.sin(h)*Math.sin(d),r[c+2]=l*Math.cos(h);const u=new re,g=.6+Math.random()*.2,S=.6+Math.random()*.3,R=.4+Math.random()*.3;u.setHSL(g,S,R),n[c]=u.r,n[c+1]=u.g,n[c+2]=u.b}return{positions:r,colors:n}},[e]),i=f.useMemo(()=>{const r=new Float32Array(e);for(let n=0;n<e;n++)r[n]=Math.random()*.08+.02;return r},[e]);return O(r=>{if(t.current){t.current.rotation.x=r.clock.elapsedTime*.02,t.current.rotation.y=r.clock.elapsedTime*.01;const n=r.clock.elapsedTime,a=t.current.geometry.attributes.position.array;for(let c=0;c<e;c++){const l=c*3;a[l+1]+=Math.sin(n+c)*.001}t.current.geometry.attributes.position.needsUpdate=!0}}),o.jsxs(Ve,{ref:t,children:[o.jsxs("bufferGeometry",{children:[o.jsx("bufferAttribute",{attach:"attributes-position",count:e,array:s.positions,itemSize:3}),o.jsx("bufferAttribute",{attach:"attributes-color",count:e,array:s.colors,itemSize:3}),o.jsx("bufferAttribute",{attach:"attributes-size",count:e,array:i,itemSize:1})]}),o.jsx("pointsMaterial",{size:.05,vertexColors:!0,transparent:!0,opacity:.4,sizeAttenuation:!0,depthWrite:!1,blending:ie})]})}function Tr(){const e=f.useRef([]),t=[{position:[4,1,-4],color:"#4cc9f0",speed:.3,size:.4},{position:[-3,-1,-5],color:"#4361ee",speed:.4,size:.35},{position:[2,-2,-6],color:"#7209b7",speed:.5,size:.3},{position:[-2,2,-3],color:"#4cc9f0",speed:.35,size:.35}];return O(s=>{e.current.forEach((i,r)=>{if(i){const n=s.clock.elapsedTime,{speed:a,position:c}=t[r];i.position.x=c[0]+Math.sin(n*a)*.5,i.position.y=c[1]+Math.cos(n*a*1.2)*.3,i.position.z=c[2]+Math.sin(n*a*.8)*.4,i.rotation.x=n*.2,i.rotation.y=n*.3}})}),o.jsx(o.Fragment,{children:t.map((s,i)=>o.jsxs(de,{ref:r=>e.current[i]=r,args:[s.size,32,32],position:s.position,children:[o.jsx(We,{color:s.color,emissive:s.color,emissiveIntensity:.2,metalness:.8,roughness:.2,factor:.3,speed:.5,transparent:!0,opacity:.6}),o.jsx("pointLight",{color:s.color,intensity:1.5,distance:8,decay:2})]},i))})}function Er({currentPage:e}){const t=f.useRef([]);O(r=>{t.current.forEach(n=>{n&&(n.rotation.y=r.clock.elapsedTime*.1)})});const s={0:()=>o.jsx(qe,{ref:r=>t.current[0]=r,args:[1.2,0],position:[0,0,0],children:o.jsx("meshPhysicalMaterial",{color:"#4cc9f0",emissive:"#4cc9f0",emissiveIntensity:.2,metalness:.8,roughness:.2,clearcoat:1,clearcoatRoughness:0,transparent:!0,opacity:.9,wireframe:!0})}),1:()=>o.jsx(Xe,{ref:r=>t.current[1]=r,args:[1.3,0],position:[0,0,0],children:o.jsx("meshPhysicalMaterial",{color:"#4361ee",emissive:"#4361ee",emissiveIntensity:.2,metalness:.7,roughness:.3,clearcoat:.5,transparent:!0,opacity:.8,wireframe:!0})}),2:()=>o.jsx(Mr,{ref:r=>t.current[2]=r,args:[.8,.2,128,16,3,7],position:[0,0,0],children:o.jsx("meshPhysicalMaterial",{color:"#7209b7",emissive:"#7209b7",emissiveIntensity:.3,metalness:.9,roughness:.1,clearcoat:1,wireframe:!0})}),3:()=>o.jsx(Ke,{ref:r=>t.current[3]=r,args:[1.4,0],position:[0,0,0],children:o.jsx("meshPhysicalMaterial",{color:"#4cc9f0",emissive:"#4cc9f0",emissiveIntensity:.2,metalness:.8,roughness:.2,clearcoat:1,transparent:!0,opacity:.7,wireframe:!0})}),4:()=>o.jsx($e,{ref:r=>t.current[4]=r,args:[.7,.7,1.8,16],position:[0,0,0],children:o.jsx("meshPhysicalMaterial",{color:"#4361ee",emissive:"#4361ee",emissiveIntensity:.2,metalness:.6,roughness:.3,clearcoat:.8,wireframe:!0})}),5:()=>o.jsx(de,{ref:r=>t.current[5]=r,args:[1.1,64,64],position:[0,0,0],children:o.jsx("meshPhysicalMaterial",{color:"#7209b7",emissive:"#7209b7",emissiveIntensity:.2,metalness:.9,roughness:.1,clearcoat:1,transparent:!0,opacity:.6,wireframe:!0})})},i=s[e]||s[0];return o.jsx(f.Suspense,{fallback:null,children:o.jsx(i,{})})}const Mr=f.forwardRef(function({args:t,children:s,...i},r){return o.jsxs("mesh",{ref:r,...i,children:[o.jsx("torusKnotGeometry",{args:t}),s]})});function wr(){const e=f.useRef(),t=f.useRef([]);f.useRef([]);const s=f.useMemo(()=>{const n=[];for(let a=0;a<15;a++)n.push({position:[(Math.random()-.5)*8,(Math.random()-.5)*4,(Math.random()-.5)*8],size:Math.random()*.2+.1,color:new re().setHSL(a/15,.7,.5)});return n},[]),i=f.useMemo(()=>{const r=[];for(let n=0;n<s.length;n++)for(let a=n+1;a<s.length;a++)Math.random()>.7&&Math.sqrt(Math.pow(s[n].position[0]-s[a].position[0],2)+Math.pow(s[n].position[1]-s[a].position[1],2)+Math.pow(s[n].position[2]-s[a].position[2],2))<4&&r.push({from:s[n].position,to:s[a].position,opacity:.1+Math.random()*.1});return r},[s]);return O(r=>{e.current&&(e.current.rotation.y=r.clock.elapsedTime*.05),t.current.forEach((n,a)=>{if(n){const c=r.clock.elapsedTime,l=1+Math.sin(c*2+a)*.1;n.scale.setScalar(l)}})}),o.jsxs("group",{ref:e,position:[3,2,-5],children:[s.map((r,n)=>o.jsx(de,{ref:a=>t.current[n]=a,args:[r.size,16,16],position:r.position,children:o.jsx("meshBasicMaterial",{color:r.color,transparent:!0,opacity:.3,blending:ie})},n)),i.map((r,n)=>o.jsx($,{points:[r.from,r.to],color:"#4cc9f0",opacity:r.opacity,lineWidth:1,transparent:!0,dashed:!0,dashSize:.2,gapSize:.1},n))]})}function Rr(){const e=f.useRef(),t=f.useRef([]),s=f.useMemo(()=>{const i=[];for(let n=0;n<30;n++){const a=n/30,c=a*Math.PI*4,l=3+Math.sin(a*Math.PI*2)*.5;i.push({position:[Math.cos(c)*l,(a-.5)*8,Math.sin(c)*l],size:Math.random()*.1+.05,speed:Math.random()*.5+.5,offset:Math.random()*Math.PI*2})}return i},[]);return O(i=>{e.current&&(e.current.rotation.y=i.clock.elapsedTime*.02),t.current.forEach((r,n)=>{if(r){const a=i.clock.elapsedTime,c=s[n];r.position.y=c.position[1]+Math.sin(a*c.speed+c.offset)*.5;const l=1+Math.sin(a*c.speed*2+c.offset)*.3;r.scale.setScalar(l)}})}),o.jsxs("group",{ref:e,position:[-4,0,-3],children:[s.map((i,r)=>o.jsx(Ze,{ref:n=>t.current[r]=n,args:[i.size,i.size,i.size],position:i.position,children:o.jsx("meshBasicMaterial",{color:"#7209b7",transparent:!0,opacity:.4,blending:ie})},r)),o.jsx(_r,{points:s.map(i=>i.position)})]})}function _r({points:e}){const t=f.useMemo(()=>{const s=e.map(i=>new St(...i));return new yt(s)},[e]);return o.jsxs("mesh",{children:[o.jsx("tubeGeometry",{args:[t,100,.02,8,!1]}),o.jsx("meshBasicMaterial",{color:"#4361ee",transparent:!0,opacity:.2,blending:ie})]})}function Br({currentPage:e}){const{mouse:t}=ue(),s=f.useRef(),[i,r]=f.useState(!1);return O(n=>{s.current&&i&&(s.current.rotation.y=t.x*.2,s.current.rotation.x=t.y*.1)}),f.useEffect(()=>{const n=()=>r(!i);return window.addEventListener("click",n),()=>window.removeEventListener("click",n)},[i]),o.jsxs(o.Fragment,{children:[o.jsx("ambientLight",{intensity:.15,color:"#4cc9f0"}),o.jsx("directionalLight",{position:[10,10,5],intensity:.3,color:"#4361ee",castShadow:!0}),o.jsx("pointLight",{position:[5,3,0],intensity:.2,color:"#7209b7",distance:20,decay:2}),o.jsx("pointLight",{position:[-5,-3,0],intensity:.2,color:"#4cc9f0",distance:20,decay:2}),o.jsx("pointLight",{position:[0,5,-5],intensity:.15,color:"#4361ee",distance:15,decay:2}),o.jsxs("group",{ref:s,children:[o.jsx(Ye,{speed:1,rotationIntensity:.3,floatIntensity:.5,children:o.jsx(Er,{currentPage:e})}),o.jsx(wr,{}),o.jsx(Rr,{}),o.jsx(Tr,{}),o.jsx(yr,{count:200})]}),o.jsx(Ur,{}),o.jsx(Cr,{}),o.jsx(Qe,{count:50,size:1.5,scale:30,speed:.1,color:"#4cc9f0",opacity:.3}),o.jsxs(mr,{children:[o.jsx(xr,{luminanceThreshold:.2,luminanceSmoothing:.9,height:300,intensity:.5}),o.jsx(Sr,{eskil:!1,offset:.1,darkness:.4}),o.jsx(br,{offset:[.001,.001]})]})]})}function Ur(){const e=f.useRef();O(r=>{e.current&&(e.current.rotation.y=r.clock.elapsedTime*.01)});const t=[],s=20,i=20;for(let r=0;r<=i;r++){const a=(r/i-.5)*s;t.push(o.jsx($,{points:[[a,-s/2,-s/2],[a,-s/2,s/2]],color:"#4361ee",opacity:.05,lineWidth:1,transparent:!0},`x-${r}`)),t.push(o.jsx($,{points:[[-s/2,-s/2,a],[s/2,-s/2,a]],color:"#4361ee",opacity:.05,lineWidth:1,transparent:!0},`z-${r}`))}return o.jsx("group",{ref:e,children:t})}function Cr(){const e=f.useRef();return O(t=>{e.current&&(e.current.rotation.y=t.clock.elapsedTime*.02)}),o.jsxs("group",{ref:e,position:[-8,-3,-8],children:[o.jsx($,{points:[[0,0,0],[4,0,0]],color:"#ff4757",lineWidth:2,opacity:.3,transparent:!0}),o.jsx(ae,{position:[4.5,0,0],fontSize:.3,color:"#ff4757",opacity:.5,children:"X"}),o.jsx($,{points:[[0,0,0],[0,4,0]],color:"#00ffaa",lineWidth:2,opacity:.3,transparent:!0}),o.jsx(ae,{position:[0,4.5,0],fontSize:.3,color:"#00ffaa",opacity:.5,children:"Y"}),o.jsx($,{points:[[0,0,0],[0,0,4]],color:"#4cc9f0",lineWidth:2,opacity:.3,transparent:!0}),o.jsx(ae,{position:[0,0,4.5],fontSize:.3,color:"#4cc9f0",opacity:.5,children:"Z"})]})}const kr=it`
  from { opacity: 1; }
  to { opacity: 0; visibility: hidden; }
`,Ar=x.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: #000;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  animation: ${kr} 0.5s ease-out 2.5s forwards;
`,Ir=x.div`
  width: 60px;
  height: 60px;
  border: 3px solid transparent;
  border-top-color: #00a8ff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`,zr=x.p`
  margin-top: 2rem;
  font-size: 1.2rem;
  color: #aaa;
`;function Dr({onLoaded:e}){const[t,s]=f.useState(0);return f.useEffect(()=>{const i=setInterval(()=>{s(r=>r>=100?(clearInterval(i),setTimeout(e,500),100):r+2)},30);return()=>clearInterval(i)},[e]),o.jsxs(Ar,{children:[o.jsx(Ir,{}),o.jsxs(zr,{children:["Loading Portfolio... ",t,"%"]})]})}const Pr=x(k.div)`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
`,Or=x(k.button)`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  
  svg {
    width: 24px;
    height: 24px;
    color: var(--color-primary, #4cc9f0);
  }
  
  &:hover {
    background: rgba(0, 200, 255, 0.1);
    border-color: rgba(0, 200, 255, 0.3);
  }
`,Nr=x(k.div)`
  position: absolute;
  top: 60px;
  right: 0;
  background: rgba(10, 15, 30, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 1.5rem;
  min-width: 220px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
`,Lr=x(k.div)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: 10px;
  cursor: pointer;
  margin-bottom: 0.8rem;
  background: ${e=>e.$active?"rgba(0, 200, 255, 0.1)":"transparent"};
  border: 1px solid ${e=>e.$active?"rgba(0, 200, 255, 0.3)":"transparent"};
  
  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }
  
  svg {
    width: 20px;
    height: 20px;
    color: ${e=>e.$active?"var(--color-accent, #7209b7)":"#888"};
  }
  
  span {
    color: ${e=>e.$active?"var(--color-light, #ffffff)":"#aaa"};
    font-size: 0.95rem;
    font-weight: ${e=>e.$active?"600":"400"};
  }
`,Y=[{id:"research",name:"Research Lab",colors:{primary:"#4cc9f0",secondary:"#4361ee",accent:"#7209b7",background:"#0a0f1e",light:"#ffffff",dark:"#000000"},icon:o.jsx(Rt,{})},{id:"cyber",name:"Cyber Tech",colors:{primary:"#00ffaa",secondary:"#00a8ff",accent:"#ff00ff",background:"#050510",light:"#ffffff",dark:"#000000"},icon:o.jsx(Ut,{})},{id:"dark",name:"Dark Pro",colors:{primary:"#3a86ff",secondary:"#8338ec",accent:"#ff006e",background:"#0a0a0f",light:"#ffffff",dark:"#000000"},icon:o.jsx(kt,{})},{id:"light",name:"Light",colors:{primary:"#4361ee",secondary:"#3a0ca3",accent:"#7209b7",background:"#f8f9fa",light:"#000000",dark:"#ffffff"},icon:o.jsx(zt,{})}];function Fr(){const[e,t]=f.useState(!1),[s,i]=f.useState("research"),r=a=>{if(!a||!a.colors){console.warn("Invalid theme selected:",a);return}const c=document.documentElement;Object.entries(a.colors).forEach(([l,d])=>{c.style.setProperty(`--color-${l}`,d)}),document.body.style.backgroundColor=a.colors.background,localStorage.setItem("portfolio-theme",a.id)};f.useEffect(()=>{try{const a=localStorage.getItem("portfolio-theme");let c=Y.find(l=>l.id===a);c||(c=Y[0]),i(c.id),r(c)}catch(a){console.error("Error loading theme:",a),r(Y[0])}},[]);const n=a=>{const c=Y.find(l=>l.id===a);c&&(i(a),r(c)),t(!1)};return o.jsxs(Pr,{children:[o.jsx(Or,{onClick:()=>t(!e),whileHover:{scale:1.1},whileTap:{scale:.95},children:o.jsx(At,{})}),o.jsx(nt,{children:e&&o.jsx(Nr,{initial:{opacity:0,y:-10,scale:.95},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:-10,scale:.95},transition:{duration:.2},children:Y.map(a=>o.jsxs(Lr,{$active:s===a.id,onClick:()=>n(a.id),whileHover:{x:5},whileTap:{scale:.98},children:[a.icon,o.jsx("span",{children:a.name})]},a.id))})})]})}const Hr=x.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 2rem;
`,jr=x(k.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 100, 100, 0.3);
  border-radius: 20px;
  padding: 3rem;
  max-width: 500px;
  text-align: center;
`,Gr=x.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: rgba(255, 100, 100, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 2rem;
  
  svg {
    width: 40px;
    height: 40px;
    color: #ff6464;
  }
`,Vr=x.h2`
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #ff6464;
`,Wr=x.p`
  color: #aaa;
  line-height: 1.6;
  margin-bottom: 2rem;
`,$r=x.code`
  display: block;
  background: rgba(0, 0, 0, 0.5);
  padding: 1rem;
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  color: #ffaa00;
  margin-bottom: 2rem;
  font-size: 0.9rem;
  text-align: left;
  overflow-x: auto;
`,Kr=x(k.button)`
  background: linear-gradient(45deg, #00a8ff, #00ffaa);
  color: #000;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 auto;
  
  svg {
    width: 20px;
    height: 20px;
  }
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(0, 200, 255, 0.4);
  }
`;class Xr extends K.Component{constructor(s){super(s);ge(this,"handleRetry",()=>{this.setState({hasError:!1,error:null,errorInfo:null}),window.location.reload()});this.state={hasError:!1,error:null,errorInfo:null}}static getDerivedStateFromError(s){return{hasError:!0}}componentDidCatch(s,i){this.setState({error:s,errorInfo:i}),console.error("Portfolio Error:",s,i)}render(){return this.state.hasError?o.jsx(Hr,{children:o.jsxs(jr,{initial:{scale:.9,opacity:0},animate:{scale:1,opacity:1},transition:{duration:.3},children:[o.jsx(Gr,{children:o.jsx(wt,{})}),o.jsx(Vr,{children:"Something went wrong"}),o.jsx(Wr,{children:"The portfolio encountered an error. This is likely due to browser compatibility issues with Web Audio API or 3D rendering."}),this.state.error&&o.jsxs($r,{children:["Error: ",this.state.error.toString(),this.state.errorInfo&&o.jsxs(o.Fragment,{children:[o.jsx("br",{}),o.jsx("br",{}),"Component Stack:",o.jsx("br",{}),this.state.errorInfo.componentStack]})]}),o.jsxs(Kr,{onClick:this.handleRetry,whileHover:{scale:1.05},whileTap:{scale:.95},children:[o.jsx(It,{}),"Reload Portfolio"]})]})}):this.props.children}}const qr=K.lazy(()=>Je(()=>import("./PageContent-DN2kLqYF.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url)),Zr=x.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    linear-gradient(rgba(76, 201, 240, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(76, 201, 240, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
  z-index: -4;
`,Yr=x.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--color-primary, #4cc9f0), transparent);
  animation: scanline 3s linear infinite;
  z-index: -3;
  pointer-events: none;
  opacity: 0.3;
  
  @keyframes scanline {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }
`,Qr=x.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 100;
  
  .ui-content {
    pointer-events: auto;
  }
`,Jr=x.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  color: var(--color-gray, #8a8f98);
  font-size: 12px;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(10px);
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-family: var(--font-mono, 'Courier New', monospace);
  
  .hint-title {
    color: var(--color-primary, #4cc9f0);
    font-weight: 600;
    margin-bottom: 2px;
  }
  
  .hint-text {
    font-size: 11px;
    color: var(--color-gray, #8a8f98);
  }
`,_e={colors:{primary:"#4cc9f0",secondary:"#4361ee",accent:"#7209b7",background:"#0a0f1e",light:"#ffffff",dark:"#000000",gray:"#8a8f98"}};function ei(){const[e,t]=f.useState(0),[s,i]=f.useState(!0),[r,n]=f.useState(!1),a=[{id:0,title:"Home",component:"Home"},{id:1,title:"About",component:"About"},{id:2,title:"Skills",component:"Skills"},{id:3,title:"Projects",component:"Projects"},{id:4,title:"Experience",component:"Experience"},{id:5,title:"Contact",component:"Contact"}];return f.useEffect(()=>{const c=document.documentElement;Object.entries(_e.colors).forEach(([d,h])=>{c.style.setProperty(`--color-${d}`,h)}),document.body.style.backgroundColor=_e.colors.background;const l=setTimeout(()=>i(!1),2e3);return()=>clearTimeout(l)},[]),f.useEffect(()=>{const c=l=>{switch(l.key){case"ArrowLeft":e>0&&t(e-1);break;case"ArrowRight":e<a.length-1&&t(e+1);break;case"Home":t(0);break;case"End":t(a.length-1);break;case"i":case"I":n(!r);break;default:const d=parseInt(l.key);d>=1&&d<=6&&t(d-1)}};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[e,a.length,r]),o.jsxs(Xr,{children:[o.jsx(Tt,{}),s&&o.jsx(Dr,{onLoaded:()=>i(!1)}),o.jsx(Zr,{}),o.jsx(Yr,{}),o.jsxs("div",{style:{position:"relative",width:"100vw",height:"100vh",opacity:s?0:1,transition:"opacity 0.5s ease"},children:[o.jsx(Qr,{children:o.jsxs("div",{className:"ui-content",children:[o.jsx(Kt,{pages:a,currentPage:e,onChangePage:t}),o.jsx(Fr,{})]})}),o.jsx(f.Suspense,{fallback:o.jsx("div",{style:{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%, -50%)",color:"var(--color-primary, #4cc9f0)",fontFamily:"var(--font-mono, monospace)"},children:"Loading content..."}),children:o.jsx(qr,{currentPage:e})}),o.jsx(je,{camera:{position:[0,0,10],fov:50,near:.1,far:1e3},style:{position:"fixed",top:0,left:0,width:"100%",height:"100%",zIndex:-5},dpr:Math.min(window.devicePixelRatio,2),gl:{antialias:!0,alpha:!0,powerPreference:"high-performance",stencil:!1,depth:!0},shadows:!1,performance:{min:.5},children:o.jsxs(f.Suspense,{fallback:null,children:[o.jsx(Br,{currentPage:e}),o.jsx(et,{enableZoom:r,enablePan:r,enableRotate:r,maxPolarAngle:Math.PI,minPolarAngle:0,maxDistance:25,minDistance:5,enableDamping:!0,dampingFactor:.05,rotateSpeed:.5,zoomSpeed:.8,panSpeed:.8}),o.jsx(tt,{all:!0})]})}),o.jsxs(Jr,{children:[o.jsxs("div",{className:"hint-title",children:["Interaction Mode: ",r?"ON":"OFF"]}),o.jsx("div",{className:"hint-text",children:"Press 'I' to toggle • ←→ Navigate • 1-6 Pages"}),r&&o.jsx("div",{className:"hint-text",style:{color:"var(--color-accent, #7209b7)",marginTop:"4px"},children:"Click & drag to orbit • Scroll to zoom"})]}),o.jsxs("div",{style:{position:"fixed",bottom:"20px",left:"20px",color:"var(--color-gray, #8a8f98)",fontSize:"11px",fontFamily:"var(--font-mono, monospace)",opacity:.5},children:["© ",new Date().getFullYear()," Sourav Mukherjee"]})]})]})}st.createRoot(document.getElementById("root")).render(o.jsx(K.StrictMode,{children:o.jsx(ei,{})}));export{Rt as B,Ut as C,A as c};
