/* Modeling Tools pages: filters, animated counters, copy buttons, embedded demo and the coupling stepper. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(selector, root) { return (root || document).querySelector(selector); }
  function $$(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

  /* ---------- Filters ---------- */
  // A scope holds chips (data-mt-chip, data-key, data-value) and items (data-mt-item with data-<key> attributes).
  $$('[data-mt-filterable]').forEach(function (scope) {
    var chips = $$('[data-mt-chip]', scope);
    var items = $$('[data-mt-item]', scope);
    var groups = $$('[data-mt-group]', scope);
    var empty = $('[data-mt-empty]', scope);
    var state = {};

    function apply() {
      var visible = 0;
      items.forEach(function (item) {
        var show = Object.keys(state).every(function (key) {
          return state[key] === 'all' || item.getAttribute('data-' + key) === state[key];
        });
        item.classList.toggle('mt-hidden', !show);
        if (show) visible++;
      });
      groups.forEach(function (group) {
        var any = $$('[data-mt-item]', group).some(function (item) { return !item.classList.contains('mt-hidden'); });
        group.classList.toggle('mt-hidden', !any);
      });
      if (empty) empty.classList.toggle('hidden', visible > 0);
    }

    chips.forEach(function (chip) {
      var key = chip.getAttribute('data-key');
      if (!(key in state)) state[key] = 'all';
      chip.addEventListener('click', function () {
        state[key] = chip.getAttribute('data-value');
        chips.forEach(function (other) {
          if (other.getAttribute('data-key') === key) {
            other.setAttribute('aria-pressed', other === chip ? 'true' : 'false');
          }
        });
        apply();
      });
    });
  });

  /* ---------- Tool families (tabs that open their tools below, on the same page) ---------- */
  $$('[data-mt-families]').forEach(function (root) {
    var tabs = $$('[data-mt-family]', root);
    var panels = $$('[data-mt-family-panel]', root);

    function select(key, fromUser) {
      tabs.forEach(function (tab) {
        var on = tab.getAttribute('data-mt-family') === key;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.setAttribute('tabindex', on ? '0' : '-1');
        var label = $('[data-mt-family-label]', tab);
        if (label) label.textContent = on ? 'Showing below' : 'Show the tools';
      });
      panels.forEach(function (panel) {
        panel.classList.toggle('mt-hidden', panel.getAttribute('data-mt-family-panel') !== key);
      });
      if (fromUser && window.history && history.replaceState) {
        try { history.replaceState(null, '', '#' + key); } catch (e) { /* ignore */ }
      }
    }

    // On a phone the three cards are stacked, so bring the opened tools into view.
    function reveal(key) {
      if (!window.matchMedia || !window.matchMedia('(max-width: 767px)').matches) return;
      var panel = panels.filter(function (p) { return p.getAttribute('data-mt-family-panel') === key; })[0];
      if (panel && panel.scrollIntoView) panel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-mt-family');
        select(key, true);
        reveal(key);
      });
      tab.addEventListener('keydown', function (event) {
        var move = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!move) return;
        var target = tabs[(i + move + tabs.length) % tabs.length];
        target.focus();
        select(target.getAttribute('data-mt-family'), true);
        event.preventDefault();
      });
    });

    // A link such as /modeling-tools/#software opens that family.
    function fromHash() {
      var wanted = (window.location.hash || '').replace('#', '');
      if (wanted && tabs.some(function (tab) { return tab.getAttribute('data-mt-family') === wanted; })) {
        select(wanted, false);
      }
    }
    fromHash();
    window.addEventListener('hashchange', fromHash);
  });

  /* ---------- Counters ---------- */
  var counters = $$('[data-count]');
  function runCounter(el) {
    var end = parseFloat(el.getAttribute('data-count'));
    var prefix = el.getAttribute('data-prefix') || '';
    var start = performance.now();
    var duration = 900;
    (function frame(now) {
      var p = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(end * eased).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(frame);
    })(start);
  }
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        runCounter(entry.target);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Copy buttons ---------- */
  $$('[data-mt-copy]').forEach(function (button) {
    var label = $('[data-mt-copy-label]', button);
    button.addEventListener('click', function () {
      var text = button.getAttribute('data-mt-copy');
      function done(ok) {
        if (!label) return;
        label.textContent = ok ? 'Copied' : 'Press Ctrl+C';
        setTimeout(function () { label.textContent = 'Copy'; }, 1600);
      }
      function fallback() {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.cssText = 'position:fixed;opacity:0;';
        document.body.appendChild(area);
        area.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        area.remove();
        done(ok);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
      } else {
        fallback();
      }
    });
  });

  /* ---------- Embedded live tool ---------- */
  $$('[data-mt-demo]').forEach(function (box) {
    var button = $('[data-mt-demo-load]', box);
    var frame = $('[data-mt-demo-frame]', box);
    var loaded = false;
    button.addEventListener('click', function () {
      if (!loaded) {
        var iframe = document.createElement('iframe');
        iframe.className = 'mt-demo-iframe';
        iframe.src = box.getAttribute('data-src');
        iframe.title = box.getAttribute('data-title');
        iframe.setAttribute('loading', 'lazy');
        iframe.setAttribute('referrerpolicy', 'no-referrer');
        iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-downloads allow-popups');
        frame.appendChild(iframe);
        frame.hidden = false;
        button.innerHTML = '<i class="fas fa-xmark text-xs" aria-hidden="true"></i> Close the embedded tool';
      } else {
        frame.textContent = '';
        frame.hidden = true;
        button.innerHTML = '<i class="fas fa-play text-xs" aria-hidden="true"></i> Load the tool here';
      }
      loaded = !loaded;
    });
  });

  /* ---------- Coupling stepper ---------- */
  $$('[data-mt-stepper]').forEach(function (root) {
    var svg = $('.mt-diagram', root);
    var tabs = $$('[data-mt-mode]', root);
    var panels = $$('[data-mt-mode-panel]', root);
    var dayLabel = $('[data-mt-day]', root);
    var caption = $('[data-mt-caption]', root);
    var progress = $('[data-mt-progress]', root);
    var playButton = $('[data-mt-play]', root);
    var playLabel = $('[data-mt-play-label]', root);
    var playIcon = $('i', playButton);
    var mode = tabs[0].getAttribute('data-mt-mode');
    var index = 0;
    var timer = null;

    function currentSteps() {
      var panel = panels.filter(function (p) { return p.getAttribute('data-mt-mode-panel') === mode; })[0];
      return panel ? $$('[data-mt-step]', panel) : [];
    }

    function show(i) {
      var steps = currentSteps();
      if (!steps.length) return;
      index = (i + steps.length) % steps.length;
      steps.forEach(function (li, k) {
        $('button', li).setAttribute('aria-current', k === index ? 'true' : 'false');
      });
      var step = steps[index];
      svg.setAttribute('data-mode', mode);
      svg.setAttribute('data-actor', step.getAttribute('data-actor'));
      svg.setAttribute('data-flow', step.getAttribute('data-flow'));
      svg.setAttribute('data-loop', step.getAttribute('data-loop'));
      dayLabel.textContent = 'Day ' + step.getAttribute('data-day');
      caption.textContent = $('[data-mt-step-title]', step).textContent;
      progress.textContent = 'Step ' + (index + 1) + ' of ' + steps.length;
    }

    function stop() {
      clearInterval(timer);
      timer = null;
      playButton.setAttribute('aria-pressed', 'false');
      playLabel.textContent = 'Play';
      playIcon.className = 'fas fa-play';
    }

    function play() {
      if (timer) return;
      playButton.setAttribute('aria-pressed', 'true');
      playLabel.textContent = 'Pause';
      playIcon.className = 'fas fa-pause';
      timer = setInterval(function () { show(index + 1); }, 2600);
    }

    function setMode(next) {
      mode = next;
      tabs.forEach(function (tab) {
        tab.setAttribute('aria-selected', tab.getAttribute('data-mt-mode') === next ? 'true' : 'false');
      });
      panels.forEach(function (panel) {
        panel.classList.toggle('mt-hidden', panel.getAttribute('data-mt-mode-panel') !== next);
      });
      stop();
      show(0);
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { setMode(tab.getAttribute('data-mt-mode')); });
      tab.addEventListener('keydown', function (event) {
        var move = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
        if (!move) return;
        var target = tabs[(i + move + tabs.length) % tabs.length];
        target.focus();
        setMode(target.getAttribute('data-mt-mode'));
        event.preventDefault();
      });
    });

    panels.forEach(function (panel) {
      $$('[data-mt-step]', panel).forEach(function (li, k) {
        $('button', li).addEventListener('click', function () { stop(); show(k); });
      });
    });

    $('[data-mt-prev]', root).addEventListener('click', function () { stop(); show(index - 1); });
    $('[data-mt-next]', root).addEventListener('click', function () { stop(); show(index + 1); });
    playButton.addEventListener('click', function () { if (timer) { stop(); } else { play(); } });

    show(0);
  });
})();
