// Live upstream Linux patch tracker. Nothing is baked in at build time:
// every page load asks the sources below directly.
//
//   mainline    GitHub's mirror of torvalds/linux (commit search by author)
//   linux-next  GitLab's mirror of linux-next (commits by author, minus mainline)
(() => {
  const root = document.getElementById('patches');
  if (!root) return;

  const cfg = root.dataset;
  const limit = parseInt(cfg.limit, 10) || 0;
  const NEXT_DAYS = 180;

  const statusEl = root.querySelector('.patches-status');
  const listEl = root.querySelector('.patches-list');

  const daysAgo = (n) => new Date(Date.now() - n * 864e5);
  // "[PATCH v2 3/5] soc: foo" -> "soc: foo"
  const norm = (s) => s.replace(/^(\s*\[[^\]]*\])+\s*/, '').trim().toLowerCase();
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmtDate = (d) => `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;

  async function getJSON(url, headers) {
    const r = await fetch(url, { headers, cache: 'no-store' });
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }

  async function mainline() {
    const out = [];
    for (let page = 1; page <= 10; page++) {
      const q = encodeURIComponent(`repo:torvalds/linux author:${cfg.githubUser}`);
      let d;
      try {
        d = await getJSON(
          `https://api.github.com/search/commits?q=${q}&sort=author-date&order=desc&per_page=100&page=${page}`,
          { Accept: 'application/vnd.github+json' });
      } catch (e) {
        if (!out.length) throw e;
        break; // rate limited on a later page, show what we have
      }
      for (const c of d.items) {
        out.push({
          state: 'mainline',
          sha: c.sha,
          title: c.commit.message.split('\n')[0],
          date: new Date(c.commit.author.date),
          url: `https://git.kernel.org/torvalds/c/${c.sha.slice(0, 12)}`,
        });
      }
      if (out.length >= d.total_count || !d.items.length) break;
    }
    return out;
  }

  async function next() {
    const d = await getJSON(
      'https://gitlab.com/api/v4/projects/linux-kernel%2Flinux-next/repository/commits' +
      `?author=${encodeURIComponent(cfg.authorName)}` +
      `&since=${daysAgo(NEXT_DAYS).toISOString()}&per_page=100`);
    return d.filter((c) => c.author_name === cfg.authorName).map((c) => ({
      state: 'next',
      sha: c.id,
      title: c.title,
      date: new Date(c.authored_date),
      url: `https://git.kernel.org/pub/scm/linux/kernel/git/next/linux-next.git/commit/?id=${c.id}`,
    }));
  }

  function chip(state, text) {
    const el = document.createElement('span');
    el.className = `patch-chip patch-${state}`;
    el.textContent = text;
    return el;
  }

  function row(p) {
    const line = document.createElement('div');
    line.className = 'post-line patch-line';

    const date = document.createElement('p');
    date.className = 'line-date';
    date.textContent = fmtDate(p.date);

    const body = document.createElement('p');
    body.className = 'line-title';
    const a = document.createElement('a');
    a.href = p.url;
    a.textContent = p.title;
    body.append(a, ' ');
    if (p.state === 'mainline') body.append(chip('mainline', 'mainline'));
    if (p.state === 'next') body.append(chip('next', 'linux-next'));

    line.append(date, body);
    return line;
  }

  function heading(text) {
    const h = document.createElement('h2');
    h.textContent = text;
    return h;
  }

  function fail() {
    statusEl.textContent = "Couldn't reach the git mirrors right now. ";
    const a = document.createElement('a');
    a.href = cfg.fallback;
    a.textContent = 'The same list on git.kernel.org';
    statusEl.append(a, '.');
  }

  async function load() {
    const [m, n] = await Promise.allSettled([mainline(), next()]);
    if (m.status !== 'fulfilled') return fail();

    const merged = m.value;
    const shas = new Set(merged.map((c) => c.sha));
    const titles = new Set(merged.map((c) => norm(c.title)));

    const queued = (n.status === 'fulfilled' ? n.value : [])
      .filter((c) => !shas.has(c.sha) && !titles.has(norm(c.title)));
    const parts = [`${merged.length} commits in mainline`];
    if (queued.length) parts.push(`${queued.length} queued in linux-next`);
    statusEl.textContent = parts.join(' · ');
    if (n.status !== 'fulfilled') statusEl.append(' · linux-next unreachable');

    const byDate = (a, b) => b.date - a.date;
    listEl.replaceChildren();

    if (limit) {
      const all = [...queued, ...merged].sort(byDate);
      listEl.append(...all.slice(0, limit).map(row));
      return;
    }

    if (queued.length) listEl.append(heading('Queued in linux-next'), ...queued.sort(byDate).map(row));
    let year = 0;
    for (const c of merged.sort(byDate)) {
      if (c.date.getFullYear() !== year) {
        year = c.date.getFullYear();
        const count = merged.filter((x) => x.date.getFullYear() === year).length;
        listEl.append(heading(`Mainline, ${year} (${count})`));
      }
      listEl.append(row(c));
    }
  }

  load().catch(fail);
})();
