(() => {
 if(location.hostname!=='learn.ltonlinetools.com'||window.ltLearnViewStarted)return;
 window.ltLearnViewStarted=true;
 async function count(){
  try{
   const response=await fetch('/api/learn-views',{method:'POST',headers:{'X-Learn-View':'1'},cache:'no-store',credentials:'omit',keepalive:true});
   if(!response.ok)return;
   const {views}=await response.json();
   if(!Number.isSafeInteger(views)||views<0)return;
   document.querySelectorAll('[data-learn-views]').forEach(box=>{
    box.querySelector('strong').textContent=views.toLocaleString('en-IN');
    box.hidden=false;
   });
  }catch{}
 }
 if(document.prerendering)document.addEventListener('prerenderingchange',count,{once:true});
 else count();
})();
