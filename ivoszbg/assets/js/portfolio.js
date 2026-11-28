// Achievements page helpers.
(() => {
  // Landscape videos take a full row like landscape photos do. Hugo can't
  // read a video's size at build time, so this is decided once it loads.
  for (const v of document.querySelectorAll('.work-media video')) {
    const mark = () => v.classList.toggle('wide', v.videoWidth > v.videoHeight);
    if (v.readyState >= 1) mark();
    else v.addEventListener('loadedmetadata', mark, { once: true });
  }

  // Live GitHub numbers for entries that set `github`.
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  for (const el of document.querySelectorAll('.repo-stats')) {
    fetch(`https://api.github.com/repos/${el.dataset.repo}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => {
        const p = new Date(d.pushed_at);
        el.textContent = `${d.stargazers_count} stars · ${d.forks_count} forks · ` +
          `last commit ${p.getDate()} ${MONTHS[p.getMonth()]} ${p.getFullYear()}`;
      })
      .catch(() => el.remove()); // rate limited or offline: just show nothing
  }
})();
