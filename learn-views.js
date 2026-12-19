(() => {
 if(location.hostname!=='learn.ltonlinetools.com'||window.ltLearnViewStarted)return;
 window.ltLearnViewStarted=true;
 async function count(){
  try{
   const response=await fetch('/api/learn-views?path='+encodeURIComponent(location.pathname),{method:'POST',headers:{'X-Learn-View':'1'},cache:'no-store',credentials:'omit',keepalive:true});
   if(!response.ok)return;
   const data=await response.json();
   const home=/^\/(?:index\.html?\/?)?$/i.test(location.pathname);
   const views=home?data.views:data.pageViews;
   if(!Number.isSafeInteger(views)||views<0)return;
   if(!document.querySelector('[data-learn-views]')){
    const title=document.querySelector('main h1')||document.querySelector('h1');
    if(!title)return;
    const badge=document.createElement('div');
    badge.dataset.learnViews='';
    badge.style.cssText='margin:6px 0 12px;line-height:1.5';
    badge.innerHTML='<span style="display:inline-block;padding:4px 12px;border:1px solid #c8def5;background:#eaf4ff;border-radius:20px;color:#17497c;font:14px/1.5 system-ui,sans-serif">'+(home?'Total Learn page views':'This page’s views')+' · <strong></strong></span>';
    (title.closest('.heading')||title).after(badge);
   }
   document.querySelectorAll('[data-learn-views]').forEach(box=>{
    box.querySelector('strong').textContent=views.toLocaleString('en-IN');
    box.hidden=false;
   });
  }catch{}
 }
 if(document.prerendering)document.addEventListener('prerenderingchange',count,{once:true});
 else count();
})();
