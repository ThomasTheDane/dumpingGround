(async()=>{if(`switch`in HTMLInputElement.prototype)return;let e=matchMedia(`(prefers-contrast: more)`),t=e.matches;e.addEventListener(`change`,e=>{t=e.matches});let n=Promise.resolve(`label:has(input[switch]),
input[switch] {
  animation: none;
}

/* Base styles for the polyfilled switch */
input.switch {
  /* Default fallback color */
  --switch-accent: #2196f3;
  --switch-background: rgba(192, 192, 192, 1);
  --switch-thumb: white;
  appearance: none;
  height: 1em;
  width: 2em;
  border-radius: 1em;
  box-shadow: inset -1em 0px 0px 0px var(--switch-background);
  background-color: var(--switch-thumb);
  border: 1px solid var(--switch-background);
  font-size: inherit;
  position: relative;
  top: 0.2em;
  touch-action: none;
}

input.switch:is(:hover, :active, :focus) {
  transition:
    box-shadow 0.2s,
    border 0.2s,
    opacity 0.2s;
}

[dir='rtl'] input.switch {
  transform: rotate(180deg);
}

.vertical-rl,
.vertical-lr {
  transform: rotate(90deg);
}

.sideways-rl {
  transform: rotate(90deg);
  right: 1.6em;
}

label:has(.sideways-rl) {
  margin-block-end: 0.8em;
}

.sideways-lr {
  transform: rotate(-90deg);
  left: 1.4em;
  margin-inline-start: 0.8em;
}

label:has(.sideways-lr) {
  margin-block-start: -1.2em;
}

input.switch:checked {
  box-shadow: inset 1em 0px 0px 0px var(--switch-accent);
  border: 1px solid var(--switch-accent);
}

input.switch[disabled] {
  opacity: 0.5;
}

@media (prefers-contrast: more) {
  input.switch {
    border: 1px solid ButtonText;
  }

  /* Shared styles for the indicator */
  input.switch::after {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50%;
    height: 100%;
    top: 0;
    font-size: 0.5em;
    font-family: Arial, sans-serif;
    line-height: 1;
  }

  /* Default (OFF) state: unchecked and not visually-on, OR visually-off */
  input.switch:not(:checked):not(.visually-on)::after,
  input.switch.visually-off::after {
    content: '◯';
    position: absolute;
    left: 50%;
  }

  /* Checked (ON) state: checked and not visually-off, OR visually-on */
  input.switch:checked:not(.visually-off),
  input.switch.visually-on {
    border-color: ButtonText;
  }

  input.switch:checked:not(.visually-off)::after,
  input.switch.visually-on::after {
    content: '❙';
    position: absolute;
    left: 0;
    color: contrast-color(var(--switch-accent));
  }
}

@media (forced-colors: active) {
  input.switch {
    forced-color-adjust: none;
    --switch-accent: Canvas;
    --switch-background: Canvas;
    --switch-thumb: ButtonText;
    border-color: ButtonText;
  }

  input.switch:checked {
    box-shadow: inset 1em 0px 0px 0px var(--switch-accent);
    border-color: ButtonText;
  }
}
`).then(e=>new CSSStyleSheet().replace(e));function r(e){if(e.classList.contains(`switch`))return;e.classList.add(`switch`),e.setAttribute(`role`,`switch`);let{"accent-color":n,"writing-mode":r}=getComputedStyle(e);r&&e.classList.add(r),n&&n!==`auto`&&e.style.setProperty(`--switch-accent`,n),e.addEventListener(`pointerdown`,n=>{if(e.disabled)return;let r=e;r.setPointerCapture(n.pointerId);let i=n.clientX,a=n.clientY,o=r.checked,s=getComputedStyle(r),c=parseFloat(s.fontSize),l=s.direction===`rtl`,u=r.classList.contains(`vertical-rl`)||r.classList.contains(`vertical-lr`)||r.classList.contains(`sideways-rl`),d=r.classList.contains(`sideways-lr`),f=+!!o,p=!1,m=e=>{if(!r.hasPointerCapture(e.pointerId))return;if(!p){if(Math.abs(e.clientX-i)>5||Math.abs(e.clientY-a)>5)p=!0,r.style.transition=`none`;else return}e.preventDefault();let n=0;u?n=e.clientY-a:d?n=-(e.clientY-a):(n=e.clientX-i,l&&(n=-n));let s=n/c,m=+!!o+s;m=Math.max(0,Math.min(1,m)),f=m;let h=(2*m-1)*c;m>.5?(r.classList.add(`visually-on`),r.classList.remove(`visually-off`),r.style.boxShadow=`inset ${h}px 0px 0px 0px var(--switch-accent)`,r.style.border=`1px solid ${t?`ButtonText`:`var(--switch-accent)`}`):(r.classList.add(`visually-off`),r.classList.remove(`visually-on`),r.style.boxShadow=`inset ${h}px 0px 0px 0px var(--switch-background)`,r.style.border=`1px solid ${t?`ButtonText`:`var(--switch-background)`}`)},h=e=>{if(r.releasePointerCapture(e.pointerId),r.removeEventListener(`pointermove`,m),r.removeEventListener(`pointerup`,h),r.removeEventListener(`pointercancel`,h),r.style.transition=``,r.style.boxShadow=``,r.style.border=``,r.classList.remove(`visually-on`),r.classList.remove(`visually-off`),p){let e=f>.5;e!==o&&(r.checked=e,r.dispatchEvent(new Event(`input`,{bubbles:!0})),r.dispatchEvent(new Event(`change`,{bubbles:!0}))),r.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation()},{once:!0,capture:!0})}};r.addEventListener(`pointermove`,m),r.addEventListener(`pointerup`,h),r.addEventListener(`pointercancel`,h)})}async function i(){document.querySelectorAll(`input[type="checkbox"][switch]`).forEach(r);let e=await n;document.adoptedStyleSheets.includes(e)||(document.adoptedStyleSheets=[...document.adoptedStyleSheets,e])}let a=new MutationObserver(e=>{e.forEach(e=>{e.type===`childList`&&e.addedNodes.forEach(e=>{e.nodeType===1&&(e.matches&&e.matches(`input[type="checkbox"][switch]`)&&r(e),(e.querySelectorAll?e.querySelectorAll(`input[type="checkbox"][switch]`):[]).forEach(r))})})});document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,()=>{i(),a.observe(document.body,{childList:!0,subtree:!0})}):(i(),a.observe(document.body,{childList:!0,subtree:!0}))})();