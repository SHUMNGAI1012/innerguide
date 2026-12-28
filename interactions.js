// Standalone utilities used by both static sites. No dependency on WebGL.
window.Interactions = (() => {
  const tip = document.createElement('div');
  tip.id = 'context-hint';
  tip.role = 'tooltip';
  tip.hidden = true;
  document.body.append(tip);
  let owner;
  function dismiss() {
    if (!owner) return;
    const ids = (owner.getAttribute('aria-describedby') || '').split(' ').filter(id => id !== tip.id);
    if (ids.length) owner.setAttribute('aria-describedby', ids.join(' '));
    else owner.removeAttribute('aria-describedby');
    owner = null;
    tip.hidden = true;
  }
  function reveal(button) {
    if (!button || owner === button || button.disabled) return;
    dismiss();
    owner = button;
    button.setAttribute('aria-describedby', [button.getAttribute('aria-describedby'), tip.id].filter(Boolean).join(' '));
    tip.textContent = button.dataset.tip;
    tip.hidden = false;
    const box = button.getBoundingClientRect();
    const w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, box.left + (box.width - w) / 2)) + 'px';
    tip.style.top = (box.top > h + 14 ? box.top - h - 9 : box.bottom + 9) + 'px';
  }
  document.addEventListener('pointerover', e => {
    if (e.pointerType === 'mouse') reveal(e.target.closest('[data-tip]'));
  });
  document.addEventListener('pointerout', e => {
    if (owner?.contains(e.target) && !owner.contains(e.relatedTarget)) dismiss();
  });
  document.addEventListener('focusin', e => {
    if (e.target.matches(':focus-visible')) reveal(e.target.closest('[data-tip]'));
  });
  document.addEventListener('focusout', dismiss);
  document.addEventListener('pointerdown', dismiss, true);
  window.addEventListener('scroll', dismiss, true);
  window.addEventListener('resize', dismiss);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && owner) {
      e.stopImmediatePropagation();
      dismiss();
      return;
    }
    const tab = e.target.closest('[role="tab"]');
    if (!tab || e.altKey || e.ctrlKey || e.metaKey) return;
    // Map shortcuts must never run while switching tabs.
    e.stopPropagation();
    const group = [...tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')];
    const i = group.indexOf(tab), n = group.length;
    const index = {ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[e.key];
    if (typeof index !== 'number') return;
    e.preventDefault();
    group[index].focus({preventScroll:true});
    if (index !== i) group[index].click();
  });
  function selectTab(tab) {
    for (const item of tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')) {
      item.tabIndex = item === tab ? 0 : -1;
      item.setAttribute('aria-selected',String(item === tab));
      item.removeAttribute('aria-pressed');
    }
  }
  // Timer measures the wait before fallback, never an invented download percentage.
  function loading(host, label, shape, timeout) {
    const panel = document.createElement('div');
    panel.className = 'wait-panel wait-' + shape;
    panel.setAttribute('role','status');
    panel.hidden = true;
    host.append(panel);
    host.setAttribute('aria-busy','true');
    const start = performance.now();
    let timer;
    function stop() {
      clearTimeout(timer);
      panel.remove();
      host.setAttribute('aria-busy','false');
    }
    function tick() {
      const seconds = Math.floor((performance.now()-start)/1000);
      if (seconds >= 30) { stop(); timeout(); return; }
      if (seconds >= 10) {
        if (!panel.querySelector('progress')) {
          panel.innerHTML = '<div class="wait-meter"><b></b><progress max="30" aria-label="Time until fallback"></progress><small aria-live="off"></small></div>';
          panel.querySelector('b').textContent = label;
        }
        const meter = panel.querySelector('progress');
        meter.value = seconds;
        meter.setAttribute('aria-label', shape === 'home' ? 'Time before retry' : 'Time before fallback');
        meter.setAttribute('aria-valuetext', (30 - seconds) + ' seconds remaining');
        panel.querySelector('small').textContent = (30 - seconds) + 's until ' + (shape === 'home' ? 'retry' : 'fallback');
      } else if (seconds >= 1 && panel.hidden) {
        panel.innerHTML = '<div class="wait-shape" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><span class="wait-status"></span>';
        panel.querySelector('span').textContent = label;
      }
      if (seconds >= 1) panel.hidden = false;
      timer = setTimeout(tick,Math.max(20,(seconds+1)*1000-(performance.now()-start)));
    }
    timer = setTimeout(tick,1000);
    return stop;
  }
  return {loading, selectTab, dismiss};
})();
