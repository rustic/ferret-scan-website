// Fill the header repo links with live star/fork counts (cached for an hour per browser tab).
(function () {
  const TTL = 60 * 60 * 1000;
  const fmt = (n) => (n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + "k" : String(n));

  async function stats(slug) {
    const key = "fs-repo:" + slug;
    try {
      const hit = JSON.parse(sessionStorage.getItem(key));
      if (hit && Date.now() - hit.t < TTL) return hit.d;
    } catch (e) {}
    const res = await fetch("https://api.github.com/repos/" + slug);
    if (!res.ok) throw new Error(res.status);
    const j = await res.json();
    const d = { stars: j.stargazers_count, forks: j.forks_count };
    try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d })); } catch (e) {}
    return d;
  }

  document.querySelectorAll("[data-fs-repo]").forEach(async (a) => {
    try {
      const d = await stats(a.dataset.fsRepo);
      a.querySelector(".fs-facts").textContent = " · ★ " + fmt(d.stars) + " · ⑂ " + fmt(d.forks);
    } catch (e) { /* rate-limited or offline: leave the plain link */ }
  });
})();
