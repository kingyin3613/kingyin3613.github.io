// Renders the narrative, publications and path into index.html at build time,
// so the page is complete, fast and indexable without JavaScript.
import { profile } from '../data/profile.js';
import { chapters } from '../data/chapters.js';
import { publications, themes } from '../data/publications.js';
import { path, projects, teaching, talks, patents } from '../data/path.js';
import { starters } from '../data/prompts.js';
import { ringspy } from '../data/software.js';
import { techseed } from '../data/techseed.js';
import { glyph } from './glyphs.js';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function chapterHTML(c) {
  const notes = c.notes.length
    ? `<ul class="notes" data-reveal>${c.notes
        .map((n) => `<li>${n.ref ? `<a href="#pub-${n.ref}" data-pub-link="${n.ref}">${esc(n.text)}</a>` : esc(n.text)}</li>`)
        .join('')}</ul>`
    : '';
  const crack = c.id === 'fracture' ? ' data-crack-title' : '';
  const extra = c.id === 'ask' ? askInline() : '';
  return `
    <section class="chapter chapter--${c.id}" id="${c.id}" data-state="${c.state}" data-accent="${c.accent}" aria-labelledby="h-${c.id}">
      <div class="chapter__inner">
        <p class="chapter__era" data-reveal>${esc(c.era)}</p>
        <h2 class="chapter__title" id="h-${c.id}" data-text="${esc(c.title)}" data-strain${crack}>${esc(c.title)}</h2>
        <p class="chapter__lede" data-reveal>${esc(c.lede)}</p>
        <div class="chapter__body">${c.paras.map((p) => `<p data-reveal>${esc(p)}</p>`).join('')}</div>
        ${notes}${extra}
      </div>
    </section>`;
}

function ringspyHTML() {
  const r = ringspy;
  const ext = (h) => (h.startsWith('http') ? ' target="_blank" rel="noopener"' : '');
  const figs = r.figures
    .map(
      (f) => `
            <figure class="soft__fig${f.light ? ' soft__fig--light' : ''}">
              <a href="${f.full || f.src}" data-zoom aria-label="Enlarge: ${esc(f.caption)}">
                <img src="${f.src}" width="${f.width}" height="${f.height}" alt="${esc(f.alt)}" loading="lazy" decoding="async">
              </a>
              <figcaption>${esc(f.caption)}</figcaption>
            </figure>`,
    )
    .join('');
  const install = r.install
    .map(
      (i) => `
            <div class="soft__cmd"><span class="soft__cmdlabel">${esc(i.label)}</span><code>${esc(i.cmd)}</code><button type="button" class="copy" data-copy-cmd="${esc(i.cmd)}" aria-label="Copy the ${esc(i.label)} command">Copy</button></div>`,
    )
    .join('');
  return `
    <section class="soft" id="${r.id}" data-state="cells" data-accent="#c9a27a" aria-labelledby="h-${r.id}">
      <div class="soft__inner" data-no-indent>
        <div class="soft__head">
          <p class="soft__kicker" data-reveal>Open source · <a href="${r.links[0].href}/releases"${ext(r.links[0].href)}>${esc(r.version)}</a></p>
          <h3 class="soft__title" id="h-${r.id}" data-reveal>${esc(r.name)}</h3>
          <p class="soft__tagline" data-reveal>${esc(r.tagline)}</p>
        </div>
        <div class="soft__grid">
          <div class="soft__media" data-reveal>
            <video class="soft__video" data-soft-video muted loop playsinline preload="none" poster="${r.video.poster}" width="800" height="450" aria-label="${esc(r.video.alt)}">
              <source src="${r.video.mp4}" type="video/mp4">
            </video>
            <button type="button" class="soft__play" data-soft-play aria-label="Pause the animation" hidden>Pause</button>
          </div>
          <div class="soft__text">
            <p data-reveal>${esc(r.lede)}</p>
            <ul class="soft__features" data-reveal>${r.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
            <div class="soft__install" data-reveal>${install}
            </div>
            <ul class="soft__links" data-reveal>${r.links.map((l) => `<li><a href="${l.href}"${ext(l.href)}>${esc(l.label)}</a></li>`).join('')}</ul>
          </div>
        </div>
        <div class="soft__figs" data-reveal>${figs}
        </div>
      </div>
      <dialog class="zoom" data-zoom-dialog aria-label="Enlarged figure">
        <form method="dialog"><button class="icon-btn zoom__close" aria-label="Close">✕</button></form>
        <img alt="">
      </dialog>
    </section>`;
}

function techseedHTML() {
  const t = techseed;
  const flow = t.flow
    .map((f, i) => `<li class="ts__step${i === 3 ? ' ts__step--op' : ''}"><span class="ts__k">${esc(f.k)}</span><span class="ts__v">${esc(f.v)}</span></li>`)
    .join('');
  const projects = t.projects
    .map(
      (p, i) => `
          <article class="ts__proj" data-reveal>
            <p class="ts__num">0${i + 1}</p>
            <h4 class="ts__ptitle">${esc(p.title)}</h4>
            <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          </article>`,
    )
    .join('');
  return `
    <section class="soft ts" id="${t.id}" data-state="fields" data-accent="#b9f27c" aria-labelledby="h-${t.id}">
      <div class="soft__inner ts__inner" data-no-indent>
        <div class="soft__head">
          <p class="soft__kicker" data-reveal>${esc(t.role)} · ${esc(t.since)}</p>
          <h3 class="soft__title" id="h-${t.id}" data-reveal>${esc(t.name)}</h3>
          <p class="ts__org" data-reveal>${esc(t.org)}</p>
          <p class="soft__tagline" data-reveal>${esc(t.tagline)}</p>
        </div>
        <ol class="ts__flow" data-reveal aria-label="From design inputs to fields and back to design">${flow}</ol>
        <p class="ts__lede" data-reveal>${esc(t.lede)}</p>
        <div class="ts__projs">${projects}
        </div>
        <ul class="ts__tags" data-reveal>${t.tags.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <p class="ts__before" data-reveal>${esc(t.before)}</p>
      </div>
    </section>`;
}

function askInline() {
  return `
        <form class="ask" data-ask-inline data-no-indent>
          <label class="sr-only" for="ask-inline-input">Ask a question about Hao Yin’s research</label>
          <textarea id="ask-inline-input" rows="2" maxlength="1500" placeholder="Ask about a paper, a method, an idea…"></textarea>
          <button type="submit" class="cell-btn">Ask</button>
        </form>
        <div class="starters" data-no-indent>${starters.map((s) => `<button type="button" class="starter" data-starter="${esc(s)}">${esc(s)}</button>`).join('')}</div>
        <p class="fine">Answers are generated by AI from Hao’s public record and can be wrong. The papers are the source of truth.</p>`;
}

function labHTML() {
  return `
    <section class="lab" id="lab" data-state="lab" data-accent="#ffd27c" aria-labelledby="h-lab">
      <div class="lab__inner">
        <h3 class="lab__title" id="h-lab" data-reveal>This part is live.</h3>
        <p class="lab__lede" data-reveal>A small recurrent network is learning a plasticity law inside your browser, from noisy data, right now. Draw a strain path and see whether it has learned to remember.</p>
        <div class="lab__panel" data-no-indent data-lab>
          <div class="lab__cell lab__cell--path">
            <div class="lab__label"><span>Strain history</span><span class="lab__hint">draw here</span></div>
            <canvas class="lab__canvas" data-lab-path aria-label="Strain path editor. Drag to draw a strain history."></canvas>
            <div class="lab__presets" role="group" aria-label="Preset strain paths">
              <button type="button" data-lab-preset="cyclic" aria-pressed="true">Cyclic</button>
              <button type="button" data-lab-preset="growing">Growing</button>
              <button type="button" data-lab-preset="random">Random</button>
              <button type="button" data-lab-preset="monotonic">Monotonic</button>
            </div>
          </div>
          <div class="lab__cell lab__cell--plot">
            <div class="lab__label"><span>Stress against strain</span><span class="lab__legend"><i class="k-truth"></i>physics <i class="k-net"></i>network</span></div>
            <canvas class="lab__canvas" data-lab-plot aria-label="Stress-strain response: physics model and neural network prediction"></canvas>
            <div class="lab__stats" aria-live="off">
              <span>step <b data-lab-step>0</b></span>
              <span>loss <b data-lab-loss>—</b></span>
              <span>error on your path <b data-lab-err>—</b></span>
              <canvas class="lab__spark" data-lab-spark aria-hidden="true"></canvas>
            </div>
            <div class="lab__controls">
              <button type="button" data-lab-toggle>Pause training</button>
              <button type="button" data-lab-reset>Start from scratch</button>
            </div>
          </div>
        </div>
        <p class="lab__note" data-reveal>Ground truth comes from a classical return-mapping model with Armstrong–Frederick kinematic and Voce isotropic hardening, calibrated loosely to a titanium alloy. The network, a gated recurrent unit with sixteen hidden variables, never sees those equations: only random strain histories and stresses with measurement noise. Its hidden variables have to discover what back stress and accumulated plastic strain do. That is the idea behind recurrent neural operators, in miniature.</p>
      </div>
    </section>`;
}

const authorsHTML = (a) => esc(a).replace(/H\. Yin/g, '<strong>H. Yin</strong>');

function pubHTML(p) {
  const links = [];
  if (p.pdf) links.push(`<a href="${p.pdf}" target="_blank" rel="noopener">PDF</a>`);
  if (p.link) links.push(`<a href="${p.link}" target="_blank" rel="noopener">${esc(p.linkLabel || (p.link.includes('doi.org') ? 'DOI' : 'Link'))}</a>`);
  if (!p.pdf && !p.link) links.push(`<a href="${p.href}" target="_blank" rel="noopener">Find</a>`);
  if (p.code) links.push(`<a href="${p.code}" target="_blank" rel="noopener">Code</a>`);
  for (const x of p.more || []) links.push(`<a href="${x.href}" target="_blank" rel="noopener">${esc(x.label)}</a>`);
  links.push(`<button type="button" class="pub__ask" data-ask-pub="${p.id}">Ask about this</button>`);
  const tags = (p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('');
  return `
          <li class="pub" id="pub-${p.id}" data-theme="${p.theme}">
            <span class="pub__glyph">${glyph(p.theme, p.id)}</span>
            <div class="pub__body">
              <a class="pub__title" href="${p.href}" target="_blank" rel="noopener">${esc(p.title)}</a>
              <p class="pub__authors">${authorsHTML(p.authors)}</p>
              <p class="pub__venue">${esc(p.venue)}${tags}</p>
              <p class="pub__links">${links.join('')}</p>
            </div>
          </li>`;
}

function publicationsHTML() {
  const groups = new Map();
  for (const p of publications) {
    const k = p.year ? String(p.year) : 'In preparation';
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(p);
  }
  const keys = [...groups.keys()].sort((a, b) => (a === 'In preparation' ? -1 : b === 'In preparation' ? 1 : +b - +a));
  const counts = Object.fromEntries(themes.map((t) => [t.id, publications.filter((p) => p.theme === t.id).length]));
  const filters = [`<button type="button" class="filter" data-filter="all" aria-pressed="true">All <span>${publications.length}</span></button>`]
    .concat(themes.map((t) => `<button type="button" class="filter" data-filter="${t.id}" aria-pressed="false">${esc(t.label)} <span>${counts[t.id]}</span></button>`))
    .join('');
  return `
    <section class="pubs" id="publications" data-state="quiet" data-accent="#e8ab62" aria-labelledby="h-pubs">
      <div class="pubs__inner">
        <h2 class="section-title" id="h-pubs" data-strain data-text="Publications">Publications</h2>
        <p class="section-lede" data-reveal>${publications.length} works, from railway ballast to neural operators. First-author work is marked; every entry can be asked about.</p>
        <div class="filters" role="group" aria-label="Filter publications by theme" data-no-indent>${filters}</div>
        <div class="pubs__list">
          ${keys
            .map(
              (k) => `
          <div class="pubs__year" data-year-group>
            <h3 class="pubs__yearlabel">${esc(k)}</h3>
            <ol class="pubs__items">${groups.get(k).map(pubHTML).join('')}</ol>
          </div>`,
            )
            .join('')}
        </div>
      </div>
    </section>`;
}

function pathHTML() {
  const items = path
    .map(
      (p) => `
          <li class="step" data-ring="${p.from - 2012}" tabindex="0">
            <span class="step__years">${esc(p.years)}</span>
            <span class="step__role">${esc(p.role)}</span>
            <span class="step__place">${esc(p.place)}</span>
            ${p.detail ? `<span class="step__detail">${esc(p.detail)}</span>` : ''}
          </li>`,
    )
    .join('');
  const proj = projects
    .map((p) => `<li><span class="mini__title">${esc(p.title)}</span><span class="mini__meta">${esc(p.sponsor)} · ${esc(p.years)}</span><span class="mini__text">${esc(p.points.join(' '))}</span></li>`)
    .join('');
  const teach = teaching
    .map((t) => {
      const ev = t.pdf ? ` <a href="${t.pdf}" target="_blank" rel="noopener">evaluation</a>` : t.pdfs ? ' ' + t.pdfs.map((x) => `<a href="${x.href}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join(' ') : '';
      return `<li><span class="mini__title">${esc(t.title)}</span><span class="mini__meta">${esc(t.role)}, ${esc(t.place)} · ${esc(t.when)}${ev}</span></li>`;
    })
    .join('');
  const tk = talks
    .map((t) => `<li><a class="mini__title" href="${t.pdf}" target="_blank" rel="noopener">${esc(t.title)}</a><span class="mini__meta">${esc(t.venue)}, ${esc(t.place)} · ${esc(t.when)}</span></li>`)
    .join('');
  const pt = patents.map((p) => `<li><span class="mini__title">${esc(p.title)}</span><span class="mini__meta">${esc(p.id)} · ${p.year}</span></li>`).join('');
  return `
    <section class="path" id="path" data-state="career" data-accent="#ffd27c" aria-labelledby="h-path">
      <div class="path__inner">
        <h2 class="section-title" id="h-path" data-strain data-text="Path">Path</h2>
        <p class="section-lede" data-reveal>A career, read as growth rings: one ring for every year since 2012. Hover a step to find its ring.</p>
        <ol class="steps" data-no-indent>${items}</ol>
        <div class="minis">
          <div class="mini" data-reveal><h3>Projects</h3><ul>${proj}</ul></div>
          <div class="mini" data-reveal><h3>Teaching</h3><ul>${teach}</ul><h3>Talks</h3><ul>${tk}</ul><h3>Patents</h3><ul>${pt}</ul><h3>Tools</h3><ul>${profile.tools.map((t) => `<li><span class="mini__meta">${esc(t)}</span></li>`).join('')}</ul></div>
        </div>
      </div>
    </section>`;
}

function contactHTML() {
  const l = profile.links;
  return `
    <section class="contact" id="contact" data-state="contact" data-accent="#e8ab62" aria-labelledby="h-contact">
      <div class="contact__inner">
        <h2 class="section-title contact__title" id="h-contact" data-strain data-text="Write to me.">Write to me.</h2>
        <p class="section-lede" data-reveal>For collaborations on measurement-driven mechanics, lattice models or scientific machine learning, or just to argue about wood.</p>
        <p class="contact__email" data-reveal data-no-indent>
          <a href="#contact" data-email data-user="${esc(profile.emailUser)}" data-domain="${esc(profile.emailDomain)}">${esc(profile.emailUser)} [at] ${esc(profile.emailDomain)}</a>
          <button type="button" class="copy" data-copy-email>Copy</button>
        </p>
        <ul class="contact__links" data-reveal data-no-indent>
          <li><a href="${l.scholar}" target="_blank" rel="noopener">Google Scholar</a></li>
          <li><a href="${l.github}" target="_blank" rel="noopener">GitHub</a></li>
          <li><a href="${l.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
          <li><a href="${l.cv}" target="_blank" rel="noopener">CV (PDF)</a></li>
        </ul>
        <footer class="foot">
          <p>© 2026 Hao Yin · 银皓. The lattice is a real mass–spring network, the learning lab trains in your browser, and the guide is Claude.</p>
        </footer>
      </div>
    </section>`;
}

export function renderSections(html) {
  const before = chapters
    .filter((c) => c.id !== 'ask' && c.id !== 'fields')
    .map((c) => chapterHTML(c) + (c.id === 'cells' ? ringspyHTML() : ''))
    .join('');
  const fields = chapterHTML(chapters.find((c) => c.id === 'fields')) + techseedHTML();
  const ask = chapterHTML(chapters.find((c) => c.id === 'ask'));
  const rail = chapters
    .map((c) => `<li><a href="#${c.id}" data-rail="${c.id}"><span class="rail__tick"></span><span class="rail__label">${esc(c.title)}</span></a></li>`)
    .join('');
  return html
    .replace('<!--HERO_TITLE-->', esc(profile.hero.title))
    .replace('<!--HERO_SUB-->', esc(profile.hero.sub))
    .replace('<!--HERO_HINT-->', esc(profile.hero.hint))
    .replace('<!--RAIL-->', rail)
    .replace('<!--CHAPTERS-->', before + labHTML() + fields + ask)
    .replace('<!--PUBLICATIONS-->', publicationsHTML())
    .replace('<!--PATH-->', pathHTML())
    .replace('<!--CONTACT-->', contactHTML());
}
