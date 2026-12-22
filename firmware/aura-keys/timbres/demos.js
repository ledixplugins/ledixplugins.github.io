/* AURA Keys: one player for the 28 sound demos, each with its waveform. A new one stops the one before; a tap on the wave seeks */
(function(){
  var W=['a3eee0dad9d7e2e9f4f4ecf0f7f4f0ece5e3e2e2e7e7f4fff7fdfbfdd3d2cdd2d5d7dedee5e7f4f4f4f0f0eef0eeeee30f0f0f0f0f0f0f0f',
    'ace5e3e9e9f0f2f0f4f4f9fbfffdf2e7dee2bfdeebe9ebe7e9eeece9ebecdee0dee5fbfdfde7f9f0eceef2ecdaf9eeab1c100f0f0f0f0f0f',
    'cdc4988d8e8e8c8a8a909393979694948e8c62ecb9a39b9a989a9a98d2b18a83868a898a89b7f6a0938d8e8ebeffab59110f0f0f0f0f0f0f',
    'afcde2d0c4c9cee5d2b98e9aaf9ba49794cbacdcd0e3f7c9d3d7d9e3c6c8b9bccdbfc9daf7f4d5c1cbdad2c3d2e3ffe9480f0f0f0f0f0f0f',
    'a9bcbcc1b17df7dee3e5e7d9e5ebdae0d7e0dcbc68f0dedadaded3d3d9e5cedae5e7b75bdceefff0ebe0c8ebe0dcdcd2c4c48820100f0f0f',
    'a4ac7b4e3920dcb9e7b45ac8c49068c1b97b4f3f1ecbace28d83cbff9e64d0c3795a321d221414121110100f0f0f0f0f0f0f0f0f0f0f0f0f',
    'b15152b9280fe055ff745c9d78bc50a3403fb4220fd24cb44f437e6b9d5ba95b5bd02d0fe378f0b7eec15ab95b5c5858584c0f0f0f0f0f0f',
    '8989f4e0a9e9afbfbae7aea1da919798d0b49ed0e29bc8cddad0ffa378a7e9d3da96cdc6b99ee2abd7aba3bac8a082a3972e14100f0f0f0f',
    'b2c4c8cd8d10f2d9fbf9f9a4e5e3d9d9d2dedc9010e5d3d9dede93d9c6cdc9e2e3da8d10f0f7f6e3e7ebc9d2bed9e7f7f7ff360f0f0f0f0f',
    'a7ab62a6e574e0bfabdade8e17d9b7b16a9effba14ceeba0bad3d29eb7b9b450a6c16fd7a9acecb7bc89be88af746c7b888d34100f0f0f0f',
    'bec466d0d298d9a9ace0e59714dcb1cba3b1da9e17ffd0a6bebebeafcbcdcd78ebf094f6b6aedc9ebc9dcea7c6bfc3b9b9b959100f0f0f0f',
    'bee337c9c96af7acb9e5e0830fe2b2ecac9be0860ff9fba6e9d7b997c3aed724c6c978f9a9acf294d7a6e2a1fff0e5e0e5c80f0f0f0f0f0f',
    '96a38db68d21e7d0ffd5b4a3e3d0baafa690a18224a798b4938394ac9dafa1b290ab8c26c6bcebbff9d7d5c8debcaeafaea95a160f0f0f0f',
    '8ecdc1c3f2ebbcd3dcd2c9c4ffd2bcaedee7d2c3bceee2d7cdc4e7c4aed0cdb9ced7b6c8dab6bce0f6c9babee0e0d0c1aed3a932100f0f0f',
    'a0b49db9b6afc9cb9de7e0c18adcaf88ffcea7c9d0dea9e0dec9f0dac4afaca482b2a957b19e9d6a91a168aba18c9d4651483b120f0f0f0f',
    'b99a13c3d596ee5db4f2ff5c0fe5c1dc8eb6e55d0ff6f078f9c4908d62be700fc1d598f97fb9d975b161c9aca9b1bed2ceb10f0f0f0f0f0f',
    '9ab7b4b7660faf7fffcebe76cdbab6c6aeacb46b10d098b7897a747b897e888c9db67110bcb9e2d5c4c8b2b6a9aca6a7a0971f0f0f0f0f0f',
    'ab9bbfbf490fe7a9ff8598a6bab9b6c9987ad36c0fd076d5bc97918cb2b7b48985da6f0fd3acd597f7bea6deb685acc39b700f0f0f0f0f0f',
    'e2d0d3c8e0ceebb9cbc3dee0d0b2dcffdcc18cc9d5d7d5c4afc4cbaccbd5dadcc3cbf0e7f2f2d5c9ae9bbee0e7d7d3730f0f0f0f0f0f0f0f',
    '9ec8eba9c6e2bad5cdf0c9da76c3c96bcea0a7b2a9ab6ebfba65c3c3ffcbe5f9d7f2c35bf6acb7e5a3b9d9d3b4eca16a68684d0f0f0f0f0f',
    'bea181b9ba9edac4d0d9d5a04bdababcabb4c6ab2be0dec6ffe9e0ced0dac897d9f7a9e9b7d0c8b4d0badcceb7abb1aba39e7823100f0f0f',
    'c8f9ffe5e3b6bc9b978d90a6aedcfdd2d3baa9a1978e8c9baba3cef7a48cb7e9a98ee9c994a9f0da9794bae3d5a69094b6e97b100f0f0f0f',
    '0f141e3758563a3c5c8a8eabc3c6a798a9a7c4c1cdfffbebc8ae9e5c342c2a211b181c2a4a5e6b74666a909ab4ab582a17121010100f0f0f',
    'b6bcecb7c1decbc6baffc1c39bc1b1a3e7bab1f0bfacbcd3bac9e0b9b4e5c6babfd2bfb4eeaeabd5b4bac1dcbfd3d0d7e0e0960f0f0f0f0f',
    'bededad0b7b7a1acc4cb9ecee9dedcbfbed3eccdc9b1cdbcb7cebfbcaed2a3789bbaabebf6beb1b2acced798b7d7ebc9c3d2ffc35e130f0f',
    'b4c3bcb4a9acbab9c4c9c8cbbfb7b18c88bec6ced3d5d7c991b1aea7a09ba09e7dafaeb4c1babcc1a3f9daffd5cbc4c1b9a7a42b100f0f0f',
    'b4beacffc6c9b7a1dab4d9c9a490bedccbc3dcc3c3d5ceb49ec4d0e3b9d0ecd5b6a1cedcdecdd0bfa6b1bec1d9e5aea6d0d564140f0f0f0f',
    'b9e5ebe5d7d5d3d2c9c9dcda94d2ced3c9d7dccecbdcd0c6e3cdeef6f6ecf7f6ffd3cec9d9b1bcd9d9ceced2d5cbcdd7d9d97d2815100f0f'];                                                  /* 56 levels a demo, two hex digits each */
  var a=new Audio(),cur=null,raf=0,en=document.documentElement.lang.indexOf('en')===0;
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  a.preload='none';
  var ps=[].map.call(document.querySelectorAll('.player'),function(el,i){
    var h=W[i],v=[];for(var k=0;k<h.length;k+=2)v.push(parseInt(h.substr(k,2),16)/255);
    return {el:el,b:el.querySelector('.play'),c:el.querySelector('.wave'),v:v};
  });
  function draw(p,pos,t){
    var c=p.c,w=c.clientWidth,h=c.clientHeight,d=Math.min(window.devicePixelRatio||1,3);if(!w)return;
    if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
    var g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
    var n=Math.min(p.v.length,Math.floor((w+2)/4.5)),st=w/n,bw=Math.max(2,st-2),base=Math.round(h*.7),top=base-2,on=pos>=0;
    var hot=g.createLinearGradient(0,0,0,base);hot.addColorStop(0,'#FFD27A');hot.addColorStop(.55,'#F5A524');hot.addColorStop(1,'#E0701B');
    function bar(x,y,bh){g.beginPath();if(g.roundRect)g.roundRect(x,y,bw,bh,Math.min(bw,bh)/2);else g.rect(x,y,bw,bh);g.fill()}
    for(var i=0;i<n;i++){
      var x0=i*p.v.length/n,x1=(i+1)*p.v.length/n,m=0;for(var k=Math.floor(x0);k<Math.ceil(x1);k++)m=Math.max(m,p.v[k]||0);
      var q=(i+.5)/n,s=1;
      if(on&&!calm){var z=(q-pos)*n;s=1+Math.exp(-z*z/7)*(.16+.12*Math.sin(t/70+i*1.7))}
      var bh=Math.max(bw,Math.min(top,m*top*.84*s)),x=i*st+(st-bw)/2,played=on&&q<=pos;
      g.fillStyle=hot;g.globalAlpha=on?(played?1:.3):.62;bar(x,base-bh,bh);
      g.globalAlpha=on?(played?.32:.1):.17;bar(x,base+2,Math.max(1.5,bh*.36));      /* the reflection */
    }
    g.globalAlpha=1;
    if(on){var px=Math.max(1,Math.min(w-1,pos*w));g.fillStyle='#FFF3DC';g.shadowColor='#F5A524';g.shadowBlur=8;g.fillRect(px-.75,0,1.5,h);g.shadowBlur=0}
  }
  function pos(){return a.duration?a.currentTime/a.duration:0}
  function loop(t){if(!cur)return;draw(cur,pos(),t);raf=requestAnimationFrame(loop)}
  function label(p,on){p.b.setAttribute('aria-pressed',on?'true':'false');p.el.classList.toggle('on',on);p.b.querySelector('.pl').textContent=on?(en?'Stop':'Parar'):(en?'Listen':'Ouvir')}
  function stop(){if(!cur)return;var p=cur;cur=null;cancelAnimationFrame(raf);a.pause();label(p,false);draw(p,-1,0)}
  function err(p){p.b.querySelector('.pl').textContent=en?'Error':'Erro'}
  function play(p,at){
    if(cur!==p){stop();cur=p;label(p,true);a.src=p.b.dataset.src;raf=requestAnimationFrame(loop)}
    if(at!=null){var go=function(){if(cur===p&&a.duration)a.currentTime=at*a.duration};if(a.readyState>0)go();else a.addEventListener('loadedmetadata',go,{once:true})}
    var r=a.play();if(r&&r.catch)r.catch(function(x){if(cur===p&&x.name!=='AbortError'){stop();err(p)}});
  }
  a.addEventListener('ended',stop);
  a.addEventListener('error',function(){var p=cur;stop();if(p)err(p)});
  ps.forEach(function(p){
    p.el.hidden=false;
    p.b.addEventListener('click',function(){cur===p?stop():play(p)});
    p.c.addEventListener('click',function(e){var r=p.c.getBoundingClientRect();play(p,Math.max(0,Math.min(.995,(e.clientX-r.left)/r.width)))});
  });
  function all(){ps.forEach(function(p){if(p!==cur)draw(p,-1,0)})}
  all();
  if(window.ResizeObserver&&ps[0])new ResizeObserver(all).observe(ps[0].c);else window.addEventListener('resize',all);
})();
