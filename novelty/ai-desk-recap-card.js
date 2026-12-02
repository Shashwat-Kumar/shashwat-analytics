// The 2026 AI Desk Recap Card: builds a year-end recap card for a team's AI
// systems in the reader's browser from the form on novelty.html. Nothing is
// sent or stored. The builder switches itself off after the item's expiry.
(function () {
  var root = document.getElementById('rc-tool');
  if (!root) return;
  var item = root.closest('[data-until]');
  var until = item ? Date.parse(item.getAttribute('data-until')) : NaN;
  if (!isNaN(until) && Date.now() > until) return; // novelty.js handles expiry display
  var nojs = document.getElementById('rc-nojs');
  if (nojs) nojs.hidden = true;
  root.hidden = false;

  function v(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
  function n(id) { var s = v(id); if (s === '') return null; var x = Number(s); return isNaN(x) || x < 0 ? null : Math.round(x); }
  function checked(name) {
    return Array.prototype.slice.call(root.querySelectorAll('input[name="' + name + '"]:checked'))
      .map(function (el) { return el.value; });
  }
  var CHECKS = {
    inventory: 'We have one list of every AI system, including AI inside vendor tools',
    owners: 'Every system on that list has a named owner',
    revalidated: 'Every system was re-checked (performance, drift, fairness) at least once this year',
    customer: 'We know which systems customers touch directly',
    switchoff: 'For each system we know how to switch it off, and someone has tried'
  };

  var out = document.getElementById('rc-out');
  var flagsEl = document.getElementById('rc-flags');
  var actions = document.getElementById('rc-actions');
  var canvas = document.getElementById('rc-canvas');
  var current = null;

  function build() {
    var d = {
      desk: v('rc-desk') || 'Our AI desk',
      live: n('rc-live'), added: n('rc-added'), retired: n('rc-retired'),
      changes: n('rc-changes'), incidents: n('rc-incidents'), overrides: n('rc-overrides'),
      top: v('rc-top'), surprise: v('rc-surprise'), drift: v('rc-drift'),
      stop: v('rc-stop'), owner: v('rc-owner'), date: v('rc-date'),
      checks: checked('rc-check')
    };
    var flags = [];
    if (d.live === null) flags.push('No count of live systems. If nobody can say how many there are, that is the first finding.');
    if (d.retired === 0) flags.push('Nothing retired this year. A recap with no endings usually means nobody is counting the old ones, not that they all still earn their place.');
    if (d.retired === null) flags.push('Retired count left blank. Recaps celebrate launches; the quiet endings are where risk hides.');
    if (d.incidents === 0) flags.push('Zero incidents or near misses. Either a genuinely quiet year or no one is logging them. Which one can you show?');
    if (d.incidents === null) flags.push('Incidents left blank. Count near misses too.');
    if (d.overrides === null) flags.push('No idea how often people overrode the model. That number tells you whether the humans in the loop are actually looking.');
    if (d.live !== null && d.added !== null && d.added > d.live) flags.push('More added than live: check whether some additions were switched off without being recorded as retired.');
    if (!d.drift) flags.push('Nothing named as drifting. Pick the one you would least like to be asked about.');
    if (!d.stop) flags.push('Nothing to stop in 2027. A recap that only adds is a wish list.');
    if (!d.owner || !d.date) flags.push('No owner or date for the first 2027 review. Without both, this card is a souvenir, not a plan.');
    Object.keys(CHECKS).forEach(function (k) {
      if (d.checks.indexOf(k) === -1) flags.push('Not yet true: ' + CHECKS[k].charAt(0).toLowerCase() + CHECKS[k].slice(1) + '.');
    });
    d.flags = flags;
    current = d;
    render(d);
  }

  function num(x) { return x === null ? '?' : String(x); }

  function toMarkdown(d) {
    var L = [];
    L.push('# ' + d.desk + ': 2026 AI recap card');
    L.push('');
    L.push('| 2026 in numbers | |');
    L.push('|---|---|');
    L.push('| AI systems live at year-end | ' + num(d.live) + ' |');
    L.push('| New this year | ' + num(d.added) + ' |');
    L.push('| Retired this year | ' + num(d.retired) + ' |');
    L.push('| Model or rule changes shipped | ' + num(d.changes) + ' |');
    L.push('| Incidents and near misses logged | ' + num(d.incidents) + ' |');
    L.push('| Human overrides (rough count) | ' + num(d.overrides) + ' |');
    L.push('');
    L.push('- **Top use of the year:** ' + (d.top || '(not stated)'));
    L.push('- **Biggest surprise:** ' + (d.surprise || '(not stated)'));
    L.push('- **What quietly drifted:** ' + (d.drift || '(not stated)'));
    L.push('- **One thing to stop in 2027:** ' + (d.stop || '(not stated)'));
    L.push('- **First 2027 review:** ' + (d.owner || '(no owner)') + ', ' + (d.date || '(no date)'));
    L.push('');
    L.push('## What this recap leaves out');
    if (d.flags.length) d.flags.forEach(function (f) { L.push('- ' + f); });
    else L.push('- Nothing flagged. Ask someone outside the team to read it and disagree.');
    L.push('');
    L.push('*Made with the 2026 AI Desk Recap Card (recap-season edition), readsigil.com/novelty.html. Self-reported numbers; built in the browser, nothing was sent anywhere.*');
    return L.join('\n');
  }

  function wrap(ctx, text, x, y, maxW, lh, maxLines) {
    var words = text.split(/\s+/), line = '', lines = 0;
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines++;
        if (maxLines && lines >= maxLines) { ctx.fillText(line + ' \u2026', x, y); return y + lh; }
        ctx.fillText(line, x, y); y += lh; line = words[i];
      } else line = test;
    }
    if (line) { ctx.fillText(line, x, y); y += lh; }
    return y;
  }

  function drawCard(d) {
    var W = 1080, H = 1500, ctx = canvas.getContext('2d');
    canvas.width = W; canvas.height = H;
    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#101b2d'); g.addColorStop(1, '#2a1640');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#f5c84c'; ctx.fillRect(60, 60, 120, 10);
    var sans = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 30px ' + sans; ctx.fillText('2026, RECAPPED', 60, 120);
    ctx.font = '700 64px ' + sans; var y = wrap(ctx, d.desk, 60, 200, 960, 72, 2);
    var stats = [['live at year-end', d.live], ['new this year', d.added], ['retired', d.retired],
      ['changes shipped', d.changes], ['incidents + near misses', d.incidents], ['human overrides', d.overrides]];
    y += 20;
    for (var i = 0; i < stats.length; i++) {
      var col = i % 3, row = Math.floor(i / 3);
      var x = 60 + col * 330, yy = y + row * 170;
      ctx.fillStyle = '#f5c84c'; ctx.font = '700 84px ' + sans; ctx.fillText(num(stats[i][1]), x, yy + 80);
      ctx.fillStyle = '#cfd6e4'; ctx.font = '400 26px ' + sans; wrap(ctx, stats[i][0], x, yy + 120, 300, 30, 2);
    }
    y += 360;
    var rows = [['Top use', d.top], ['Biggest surprise', d.surprise], ['Quietly drifted', d.drift], ['Stop in 2027', d.stop]];
    rows.forEach(function (r) {
      ctx.fillStyle = '#8fa3c7'; ctx.font = '600 24px ' + sans; ctx.fillText(r[0].toUpperCase(), 60, y);
      ctx.fillStyle = '#ffffff'; ctx.font = '400 32px ' + sans; y = wrap(ctx, r[1] || '(not stated)', 60, y + 42, 960, 40, 2) + 22;
    });
    ctx.fillStyle = '#8fa3c7'; ctx.font = '600 24px ' + sans; ctx.fillText('LEFT OUT OF THIS RECAP', 60, y);
    ctx.fillStyle = '#f5c84c'; ctx.font = '700 32px ' + sans;
    ctx.fillText(d.flags.length ? d.flags.length + (d.flags.length === 1 ? ' gap flagged' : ' gaps flagged') + ' (see the Markdown)' : 'Nothing flagged. Ask an outsider to disagree.', 60, y + 42);
    ctx.fillStyle = '#cfd6e4'; ctx.font = '400 26px ' + sans;
    ctx.fillText('First 2027 review: ' + (d.owner || 'no owner') + ', ' + (d.date || 'no date'), 60, y + 92);
    ctx.fillStyle = '#8fa3c7'; ctx.font = '400 22px ' + sans;
    ctx.fillText('Self-reported. Recap-season edition, The Signal \u00b7 readsigil.com/novelty.html', 60, H - 60);
  }

  function render(d) {
    out.textContent = toMarkdown(d);
    out.hidden = false;
    flagsEl.innerHTML = '';
    var h = document.createElement('p');
    h.innerHTML = '<strong>What this recap leaves out (' + d.flags.length + ')</strong>';
    flagsEl.appendChild(h);
    var ul = document.createElement('ul');
    (d.flags.length ? d.flags : ['Nothing flagged. Ask someone outside the team to read it and disagree.']).forEach(function (f) {
      var li = document.createElement('li'); li.textContent = f; ul.appendChild(li);
    });
    flagsEl.appendChild(ul);
    flagsEl.hidden = false;
    drawCard(d);
    canvas.hidden = false;
    actions.hidden = false;
  }

  function save(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  document.getElementById('rc-build').addEventListener('click', function (e) { e.preventDefault(); build(); });
  document.getElementById('rc-md').addEventListener('click', function () {
    if (current) save(new Blob([toMarkdown(current)], { type: 'text/markdown' }), 'ai-recap-card-2026.md');
  });
  document.getElementById('rc-png').addEventListener('click', function () {
    if (current) canvas.toBlob(function (b) { if (b) save(b, 'ai-recap-card-2026.png'); }, 'image/png');
  });
})();
