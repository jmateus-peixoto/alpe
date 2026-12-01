function exerciseSlide(exercise,position,active,media,finished) {
  const seconds=/\d\s*s\b/i.test(exercise.sets||'');
  const rest=plannedRestSeconds(exercise);
  const title=active?`<h2>${esc(exercise.name)}</h2>`:`<h3>${esc(exercise.name)}</h3>`;
  return `<article class="exercise-slide" data-slide="${position}" aria-label="Exercício ${position+1}" ${active?'':'inert aria-hidden="true"'}>
    <div class="slide-title">${title}</div>
    <div class="slide-media ${active?'video-container':''}">${media}</div>
    <div class="slide-prescription">
      <button type="button" class="slide-rest" ${active?'data-rest-timer':''} aria-label="Iniciar descanso de ${rest} segundos" title="Iniciar descanso">${icon('timer')}</button>
      <dl><div><dd>${plannedSetCount(exercise)}</dd><dt>Séries</dt></div><div><dd>${plannedRepCount(exercise)}${seconds?' s':''}</dd><dt>${seconds?'Duração':'Repetições'}</dt></div><div><dd>${rest} s</dd><dt>Descanso</dt></div></dl>
      ${exercise.pausedForReview?'<p class="slide-coach-note">Exercício pausado. Converse com seu personal antes de realizar.</p>':''}
      ${exercise.coachAdjustment?`<p class="slide-coach-note">${esc(exercise.coachAdjustment)}</p>`:''}
      ${active && !exercise.pausedForReview?`<button type="button" class="slide-log-link" data-open-tools="sets">${icon('list-checks')} Registrar séries</button>`:''}
    </div>
    <div class="slide-actions"><button class="slide-feedback" ${active?'data-open-tools="feedback"':''} aria-label="Feedback do exercício">${icon('message-circle')}</button>
      <button class="primary-btn" ${active?'data-next':''}>${finished?'Continuar':exercise.pausedForReview?'Pular exercício':'Finalizar exercício'}</button></div>
  </article>`;
}

function exerciseMedia(exercise,active) {
  const url=exercise.video||'';
  const youtube=url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/);
  if(youtube)return `<button class="slide-play" type="button" ${active?`data-youtube="${youtube[1]}"`:''} aria-label="Reproduzir demonstração de ${esc(exercise.name)}">
    <img src="https://i.ytimg.com/vi/${youtube[1]}/hqdefault.jpg" alt="" loading="lazy"><span>${icon('play')}</span></button>`;
  if(active && exercise.videoId)return '<div class="video-placeholder">Carregando vídeo…</div>';
  if(active && /\.(mp4|webm|ogg)(?:$|\?)/i.test(url))return `<video src="${esc(url)}" controls playsinline preload="metadata"></video>`;
  return `<div class="slide-placeholder">${icon('dumbbell')}<span>${exercise.videoId||url?'Demonstração':'Sem vídeo cadastrado'}</span></div>`;
}

function bindExerciseDeck(dialog,index,onSelect) {
  const track=dialog.querySelector('.exercise-track'),cards=[...track.children];
  const target=i=>cards[i].offsetLeft+(cards[i].offsetWidth-track.clientWidth)/2;
  track.scrollLeft=target(index);
  const dots=dialog.querySelector('.slide-dots'),current=dots.querySelector('[aria-current]');
  dots.scrollLeft=current.offsetLeft-dots.offsetLeft-(dots.clientWidth-current.offsetWidth)/2;
  let settle;
  track.onscroll=()=>{
    clearTimeout(settle);
    settle=setTimeout(()=>{
      if(!track.isConnected || !dialog.open)return;
      const next=cards.reduce((best,card,i)=>Math.abs(target(i)-track.scrollLeft)<Math.abs(target(best)-track.scrollLeft)?i:best,index);
      if(next!==index)onSelect(next);
    },120);
  };
  function go(i) {
    if(i<0 || i>=cards.length || i===index)return;
    track.scrollTo({left:target(i),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  dialog.querySelectorAll('[data-slide-to]').forEach(button=>button.onclick=()=>go(Number(button.dataset.slideTo)));
  dialog.onkeydown=event=>{
    if(event.target.closest('.session-tools') || !['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();go(index+(event.key==='ArrowRight'?1:-1));
  };
}
