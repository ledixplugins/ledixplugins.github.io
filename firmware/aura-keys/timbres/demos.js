/* AURA Keys: one player for the 28 sound demos; a new one stops the one before */
(function(){
  var a=new Audio(),cur=null,en=document.documentElement.lang.indexOf('en')===0;
  a.preload='none';
  function set(b,on){b.setAttribute('aria-pressed',on?'true':'false');b.querySelector('.pl').textContent=on?(en?'Stop':'Parar'):(en?'Listen':'Ouvir')}
  function stop(){if(!cur)return;set(cur,false);cur.style.setProperty('--p',0);cur=null}
  function err(b){b.querySelector('.pl').textContent=en?'Could not load':'Não carregou'}
  a.addEventListener('ended',stop);
  a.addEventListener('error',function(){var b=cur;stop();if(b)err(b)});
  a.addEventListener('timeupdate',function(){if(cur&&a.duration)cur.style.setProperty('--p',a.currentTime/a.duration)});
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.play');if(!b)return;
    if(cur===b){a.pause();stop();return}
    a.pause();stop();cur=b;set(b,true);a.src=b.dataset.src;
    var p=a.play();if(p&&p.catch)p.catch(function(x){if(cur===b&&x.name!=='AbortError'){stop();err(b)}});
  });
  document.querySelectorAll('.play').forEach(function(b){b.hidden=false});
})();
