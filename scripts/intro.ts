/**
 * The first-load intro curtain (homepage only). It sits outside React, shows
 * the official logo while the page genuinely loads, then lifts as soon as the
 * window load event fires — there is no artificial minimum duration. Skipped
 * for reduced-motion visitors and hidden entirely without JavaScript.
 */
export const INTRO_STYLE = `<style>
#intro{position:fixed;inset:0;z-index:200;display:grid;place-items:center;background:radial-gradient(50% 50% at 50% 45%,rgba(121,43,255,.45),transparent 70%),#08091A;clip-path:inset(0 0 0 0);transition:clip-path .9s cubic-bezier(.65,0,.35,1)}
#intro .intro-inner{display:grid;justify-items:center;gap:28px;transition:transform .9s cubic-bezier(.65,0,.35,1),opacity .5s ease}
#intro .intro-logo{width:min(320px,62vw);padding:16px 24px;border-radius:20px;background:#fff;box-shadow:0 30px 80px -20px rgba(121,43,255,.6);animation:intro-in .9s cubic-bezier(.16,1,.3,1) both}
#intro .intro-logo img{display:block;width:100%;height:auto}
#intro .intro-bar{width:min(220px,46vw);height:2px;border-radius:2px;background:rgba(255,255,255,.12);overflow:hidden}
#intro .intro-bar span{display:block;height:100%;background:linear-gradient(90deg,#00D9FF,#286BFF,#792BFF,#F000C8,#FF4D86,#FF852E,#FFD84A);transform:scaleX(.08);transform-origin:0 50%;transition:transform .5s cubic-bezier(.16,1,.3,1)}
#intro.is-done{clip-path:inset(0 0 100% 0)}
#intro.is-done .intro-inner{transform:translateY(-60px);opacity:0}
@keyframes intro-in{from{opacity:0;transform:translateY(16px) scale(.96)}}
@media (prefers-reduced-motion:reduce){#intro{display:none}}
</style>
<noscript><style>#intro{display:none}</style></noscript>`;

export const INTRO_MARKUP = `<div id="intro" aria-hidden="true"><div class="intro-inner"><div class="intro-logo"><img src="/brand/livett-logo-720.webp" width="720" height="307" alt="" fetchpriority="high"></div><div class="intro-bar"><span></span></div></div></div>`;

export const INTRO_SCRIPT = `<script>(function(){var d=document.documentElement,el=document.getElementById('intro');if(!el)return;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||d.dataset.motion==='paused'){el.remove();return}d.classList.add('intro-active');var bar=el.querySelector('.intro-bar span'),p=0,done=false;function set(v){if(v>p){p=v;bar.style.transform='scaleX('+v+')'}}function finish(){if(done)return;done=true;set(1);el.classList.add('is-done');d.classList.remove('intro-active');setTimeout(function(){el.remove()},1000)}set(.3);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){set(.7)});var f=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();function ready(){f.then(function(){requestAnimationFrame(finish)})}if(document.readyState!=='loading')ready();else document.addEventListener('DOMContentLoaded',ready);setTimeout(finish,4000)})();</script>`;
