// Gamepad focus is independent of the browser's keyboard focus ring. Dialog
// content can be replaced in place, so never activate a detached button.
export function menuPad(content){
 let selected=null,held='',again=0
 function clear(){
  selected?.classList.remove('padFocus')
  selected=null;held=''
 }
 function focus(el){
  if(!el)return
  selected?.classList.remove('padFocus')
  selected=el
  el.classList.add('padFocus')
  el.focus({preventScroll:true})
  el.scrollIntoView?.({block:'nearest',inline:'nearest'})
 }
 content.addEventListener('pointerdown',clear)
 content.addEventListener('keydown',clear)
 function navigate(pad,now){
  const e=pad.edges,b=pad.lastButtons
  const dir=b.up?'up':b.down?'down':b.prev?'prev':b.next?'next':''
  let move=false
  if(dir!==held){
   held=dir;again=now+390
   // Ignore a stick already tilted while driving until it is released.
   move=!!e[dir]
   if(!move)again=Infinity
  }else if(dir&&now>=again){move=true;again=now+145}
  if(!move&&!e.ok)return
  const items=Array.from(content.querySelectorAll('button,input[type="range"]'))
   .filter(el=>!el.disabled&&!el.closest('[hidden],[inert]'))
  if(!items.length)return
  const current=items.includes(selected)?selected:document.activeElement
  const i=items.indexOf(current)
  if(move){
   const sign=dir==='prev'||dir==='up'?-1:1
   if(i>=0&&current.type==='range'&&(dir==='prev'||dir==='next')){
    if(sign===1)current.stepUp(5);else current.stepDown(5)
    current.dispatchEvent(new Event('input',{bubbles:true}))
    return
   }
   focus(items[i<0?0:(i+sign+items.length)%items.length])
  }else if(e.ok){
   const el=items[Math.max(i,0)]
   if(el.type!=='range')el.click()
  }
 }
 return {clear,focus,navigate}
}
