// Include once in the head of each learning page using defer.
(() => {
  if(document.querySelector('lt-learn-header')) return;
  const root = new URL('./', document.currentScript.src);
  const home = new URL('index.html',root);
  if(root.protocol !== 'file:') home.pathname = '/';
  const css = `
  :host{display:block;font:15px/1.5 system-ui,sans-serif;color:#122c49;text-align:left}
  *{box-sizing:border-box}
  .inner{max-width:1180px;margin:auto;padding:4px 24px;display:flex;align-items:center;justify-content:space-between;gap:16px}
  header{background:white;border-bottom:1px solid #dbe4ef}
  img{display:block;width:min(275px,40vw);height:auto}
  nav{display:flex;gap:20px;align-items:center;flex-wrap:wrap}
  a{color:#0758b5;font-weight:650;text-decoration:none;display:inline-flex;align-items:center;min-height:44px}
  a:hover{text-decoration:underline}
  a:focus-visible,summary:focus-visible{outline:3px solid #f99826;outline-offset:3px}
  footer{margin-top:38px;background:#102b49;color:#d7e3f2;border-top:3px solid #fa8614;font-size:14px}
  footer .inner{padding-block:22px;align-items:flex-start;flex-wrap:wrap}
  footer a{color:white;min-height:30px}
  summary{cursor:pointer;color:white;padding:5px 0;font-weight:600}
  details{max-width:460px}
  @media(max-width:720px){.inner{flex-direction:column;gap:2px;padding:4px 12px 8px;text-align:center}img{width:min(255px,85vw)}nav{justify-content:center;gap:0 15px;font-size:14px}footer .inner{align-items:center;gap:12px}}
  `;
  function add(name,html){
    const host=document.createElement('lt-learn-'+name);
    host.attachShadow({mode:'open'}).innerHTML='<style>'+css+'</style>'+html;
    return host;
  }
  document.body.prepend(add('header',`
    <header><div class="inner">
    <a href="${home}" aria-label="LT Online Tools learning home"><img src="${root}learn-logo.webp" width="800" height="267" alt="LT Online Tools"></a>
    <nav aria-label="Learning"><a href="${home}">Home</a><a href="${home}#quizzes">Quizzes</a><a href="${home}#electronics">Tutorials</a><a href="https://ltonlinetools.com/">All tools ↗</a></nav>
    </div></header>`));
  const date=document.querySelector('meta[name="last-updated"]')?.content;
  const stamp=/^\d{4}-\d{2}-\d{2}$/.test(date)?new Date(date+'T00:00:00Z'):null;
  const updated=stamp && Number.isFinite(+stamp)?'<br>Last updated <time datetime="'+date+'">'+stamp.toLocaleDateString('en-GB',{dateStyle:'long',timeZone:'UTC'})+'</time>':'';
  const foot=add('footer',`
    <footer><div class="inner">
    <div>© ${new Date().getFullYear()} LT Online Tools${updated}</div>
    <div><details><summary>About &amp; privacy</summary>Free quizzes and tutorials from LT Online Tools. Homepage searches and quiz scores are processed in your browser. Google advertising services may use cookies. <a href="https://policies.google.com/technologies/partner-sites">How Google uses data</a></details>
    <a href="mailto:care@linkversetechnologies.com">Contact us</a></div>
    <div>Developed and maintained by<br><a href="https://linkversetechnologies.com/">Linkverse Technologies ↗</a></div>
    </div></footer>`);
  foot.id='contact';
  document.body.append(foot);
})();
