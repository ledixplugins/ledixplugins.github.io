/* AURA Keys: one player for the 28 sound demos, each with its waveform and an oscilloscope. A new one stops the
   one before; a tap on the wave seeks. The scope draws the decoded file at the time being played: the audio path is untouched */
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
  var S=['7d8fa1b4c6d6e4eef6fbfefefdfaf6f0e8ded1c0ab9174563b26170c07040406090d12171e262e39455261708293a6b8cad9e6f0f8fcfefefcf9f4eee6dbcdbba58b6d503622140b050404060a0e13192028313c485564758698aabdcedce9f2f9fdfefefcf8f3ece4d8cab7a084664a311e1109050304070a0f141a212a333e4b596879',
    '84b7dbf0fcfefefefdfbf7f1e9dcc8a980573c302e35404f617384929b9a8a6e4c2e180c060404070d1a335e94c3e3f4fefefefefdfaf6efe5d7c09f744e383031394656687989969d97826341251309050304070f1f3d6da3cee9f8fefefefdfcf9f4ece1d1b89368473530343e4c5d6e7f8e9a9c927958371e0f07030304081226497d',
    '809db9d1e6f5fbf7ebd8bfa181603f220d02020a182d466382a2bfd4deded5c5b19980654c3425212839516d89a5bfd6e9f4f7f1e3ceb4977757381e0c0507122237516d8caac4d5dcd9cebda891785e453125242e415a7692acc4d9eaf3f3eadac5aa8d6e4f321a0c080d192b415a7794b1c8d6d9d3c7b5a0887057402e2629354a637e',
    '9ec5d6dfe5e9ebeceae6d9bb9267350f01030812213c6899bbccd5dbdedfdac799664e42321907040714326daacad9e2e7eaececebe5d5b3875b2a0901030a15254374a5c1cfd7dcdfdfd8bf8c5e4b3f2d12030308183d7db5cfdde4e9ecededebe4d1a87c4e1f0401040c172a4c81aec6d2d9dde0dfd5b57f58483c270c01020a1e498c',
    '7a828b9baebcc8cfd2d1d1d2be4f0f0917365970777a7d808898aebec8cdd0d1cb750c0207183755676e72777e8591a2b5c3ccd1d3d3d3d3b8460d081532576e777a7c808a9eb2c0c9ced1d0b43102040d2445606b71777a818998abbbc6cfd4d5d4d4d3b23f0b07132f546d797d7c818fa3b8c5cccfd1cc7c0f02061432516972777c7c',
    '63646e8bf7efe5dfd6d0c9c6c5bfb9b7b2b0aaa19d9b9d96919120080b131f23283140434449535f615f616866676a70b2f4ece1d8d4cbcbc8c5b9b3aea8a29f9d9c97938f8e7403061321272c3643484e52525b5b575b61696d757d94f9f2e6dfd6c6b7b2b2ada9acb1aba49d989595918f700b090f15232d323f4951616b6f6d665e58',
    '86a2bacedee5e6e7e7e6e4e1ddd8d1cac6c4c0b9b1a89d91847769543d2a1b0f08030101040916283b50657b91a4b6c6d1d4d5d6d6d5d3d0cdc8c2bbbbb9b4aea79e958a7f7467534030231a130f0e0f1219293a4c5e718496a7b7c4cbcccdcececdcbc8c4bfb9b6b6b3aea8a1988f857b70604d3d2f241c161313151824344456687a8c',
    '86929ca9baddb64d807b8994979b9fafb4b7b6bfc7cccfd4b9bdbbbe8b314a2b03150b111b27373f4955667a8292a0a5bfdda3597c7e8e949a9ba2adb3b3b9c2caced4c3bfbdbfbe6f3944080a0f12131d2b383e495a697b879ba3abcbd6926578848c989ba0a9aeb8b4b9c6c8d0d0bec0bfbabc583c23010b101514253140424e5e6c7d',
    '7359596e8ca1abaeaeafb2b5b9bcbcbcbbb7b0a89f9894938f580c010410499ebcbb9a360c08134395b9b69a72595a6f8ca2adb1b2b2b3b5b9bbbcbcbbb6afa59c96939285370402061b65acbeb88b280a09184f9dbab598715a5c718da3afb5b6b5b5b6b8babcbcbab5ada39a949291701c0102092b80b5bfb5771d090b1d5ca4bab395',
    '4ad3debfc2cee0daddcad4d0cbcb2510794215467559561b1c54605bb4c8aaa4bcbfbea6070d57231e4464576de1e2bec0dee5d8cccbd4cccea40f1e5d342c5b6f6c45152d5d6393b9b5a7b1b8bab54f011a312c314a6263a8e3e1bdcae5e1cdc9d5cfcbc6550d263f45465d657c2c173e6c9fb3ae9ba8b0b2b4a31605152a3e424e6171',
    '8ca0aab1b9c3cae8e0dbd7d3cc41556674858f96a0abb2b4b7bab9babc0a1a222e41470b121c28374f5f718293a1aab0b8b9bad1d2cfcbcabc666170818d97a0adacaeb3b5bab4b9b806152937502315171c2b4158697887959ea5acb5bdbcd8d2cdcdcd575c67767f8f999ca6adaaafadaeb0b1b926252d3e4b020c1525354151637982',
    '8ba0b1b9c0c4c6cadce1dfdbd6cfbb2e2157808e949ea9b0b0b6b4b248060819324a5d703301061f3950647e96a6afb8c0c6ccd3e1e1dedcd7d2921c2e6c898f97a1aab1b5b5b38508050f22384f627210030f2d485b718ba1acb5bbbfc5ccdbe5e1dcdbd8d1521b4276888f99a2aaaeb3b5ac2007101b2d465f72580204183a53667a93',
    '909fabb4babfc1c2bcb0aaa59d96908a86817d8799a1a7abaeb1b1b1b1b1aa9c03030e100f192127334b6c8195a3acb5babcbdbcb5aba59f968f8883807d7c8c9aa0a5a9abafb1b1b0afa48f01010f13131b272d3853718594a3aeb6bcbfc1c0b6aba49d948e8983807c7d8e9aa0a5a9acaeaeadaeaa9f6d02031319171d29323f5c778a',
    '3cdee2ebe5e2e8f0edecf1ebefeaf2f1ecf0e5ecf2e8e1250b0317110b080708050a114526171a23232326251cb4e0efe7e7e7eaf2eceaf1e9efeff5e9ebeae5f3e2b815060f10080c080b040408372a0f15181b22212b1d0daae4ebeae9edeeefeeececf2f0f3f5e8e8eee9e9e3540a050e050b08070b060c1c3716120e16191a1d2214',
    '7f8da2b6c1c9d2d8dee2e9ebedf0f1ebefefefefbe56514a3e2f292613120d02040b1118212d3b475464737f8f9ca8adb7bbc4c8ced3d7dbdddfe4e6e4e3e6e8a15b56504336322a1d1b160b060b121922313d4a5868768290a2b0aeb7bec4c8ced4d7dbdde1e3e4e3e2e7e58a5a5651413933251e1b1709060b131e2732404d5b6a7885',
    '787d81838699d0cfcbc8c2b9b6b7b0afadacaaa87107091b2a364148515b60666c6d7173747273767a7d7d7c7c7f828486a7d4cfcac7c0bdbebbb3aeababaaa964080a19273740464f5b5f646c6d71747674767a7d7c7d7e7c7f828587b5d7d1ccc8c2bec0bcb5b3b1afafa952050a1f2c3a434a535e61666f7073767674767a7c7d7b7a',
    '8796a1adb5bce9e7e5d823415a1b2e4a667c909fabafb6bdbebdbdc9e3dad49b091623020c192636475a6d7f8c9ba7b1b9d8e9e6e48f2944571f39536d8395a3adb4babdbebebedddfdad43f0e1b1707131e2c3c4d5e6f7f8e9ba7b0b9e7e6e4e23e2f4a2d253f59728899a5b0b6bbbfc0c0bfe1ded8d011101c050c15222e3d4f647484',
    '8991989ea2a4a6a5999188827c7876e6c8bcb2b0aca9a5a2a09c9a96962a1a212930373d42484d5262707c868e94999ea1a2a1978e87817c7875b7d0c0b6b2aeaaa6a3a09d9b98968d0323262e353b41474c51606e79838b91969a9d9fa0958e87817d797573e3c3bbb6b2adaaa6a29f9c99978f6812222a31383e454a4f5d6b7680888f',
    '868895a2a9aeb3b8bcbbb1a572352a191b3e779faba8a2a2a9afb1b1b0b1b1aa9b8846150f020725577f8c8a898d9aa6acafb4babdb7ac97522b2a1a224b83a6aeaba6a6aeb3b3b2b2b3b1a5977329100f020b2d61848e8d8c919faaaeb1b5bbbcb2aa7e382c2b1c29578eacb2aeaaabb2b7b6b4b3b3ad9f925415130e030f366a8a918f',
    '93a3aeb5b8b7b6b4b2b1afb0b3b5b8babebfbfbebcbdbcbbb8b2a38f765f4c362213080301020a182b4059728b9eabb6bdc0c0bfbcb8b2aba5a09c9a999b9ea0a3a7abafb0aa9d8c78634f3925160b0502020a162539516b869bacb8c0c5c8c9c9c7c6c4c2bfbdbcbbbbbab8b7b6b5b5b1a69885705d49342112070201030a1422364e68',
    '6e8eceaabfbcbdb9bbbbb7bc9e5e848386878f93838182b3cab3b8afa6a5092e4b341b172e2e3841454d5c6b73c2c7b0bab8bdbfc0c0c2b96364868181868789898c8acbbeaeb8aeaa8b07334c33091e322d39454b515f6880d7c2b0c1c2b2b8bebab79e4d69878b92919086858ca8d6c4b1b7b1ab3c05414e190528373039494d576273',
    '83878c919396999fa3a5a8abadaeabadb0b2b6b6b9babababbba620801113f543e2d3043555b5b5c626d767d8182858b8f93999a9b9ea2a6a9aaa9abafafb1b2b1b5b5b4b6b5550a05154561533b384559666564686e7a82888c8d9093969a9ea0a3a8acaeafaeacadb2b5b6b7b7b7b8baac3e0a06143d5e553f363e51626867656a747c',
    '888f97a0aab5c0ceddebf7fefdf7eee6ddd5c9b596817264584b3c2e2018120d07030814212f3d49515e7481899098a2adb7c3d2e1eefafefcf5ece4dbd3c6ae917f706356483a2b1e17110b05030a172432404b526478828a9199a4afbac6d6e4f1fcfefbf3eae2dad0c2a78d7d6f61544536281c150f0902040e1b2835434d54697a83',
    'b7d0d9dee1d4cecdd1d7e4f0f0efefe43c12100d0347cbd2d1d6c6ad8d6f4f33231a14100b0a08070a11389ac8d1d6dddccfcfd2d4dcedf0eeefeed119120e09038cd3d4d3d8c2a37a4f291a1a140e0b0a090606091b6cc0d3d8dbe0d2ced0d1d5e6f4f1f1f0ea9f0e0b08040bb5d8d8d8d9c1965a270f10130e0b0a0b0908091141a8d1',
    '8ea2b7c8d6e0e9eeebe5dfd7cfc9c5c3bebdc4c7c9c7bca8632c2e2b262a1d06050402010504081427436b889baec0cfdee8edeeebe6ded5cfcbc7c3bdc1c7c9cac3b998402c2e282a1e0b040302020303050e1e36587d95a6b7c7d9e7ededeeebe3d9d2cdc9c6bebbc3c9c9c6c0b184342d2d262712030202030405050a172b4a6d8aa0',
    '84898f929495999a9c9b9e9c9d9dc7a8b6aaaba9a5a4a09f9d989696210d58175b355b482e67496f65767c848c8e93939596989999989a9b9bbbbca7b5a5a9a39c9d9a9a9b979694052541195e375a2a476250746d7d83868e8d919295989a9a9a999a9a9fc3a5acad9fa69d9c9c9d9b9a95947001523121623c3e3458565c6e707a7f84',
    '89949ca5b8d9f2fdfcf7efd0772d1f292f3133373d42474d535a72a0c1ccccc6c29f4e19121f2b394a5c6d7b868e98a5c2e6f9fdfaf5edc871302022262e3943494e5051566184afcbd4d2cec69d4f22191d283c556c7e888d9198aacbe8f9fefbf5e9ba652b1a181d29394851524f4f54678fb6cbcfcbc7bc883e170e121f37546f828c',
    '46e8d1c7bcb6b0a6a09d9894031d2b39414b555d908b9df7e5d8cdc3bdb4aaa19e7b0e26323d464d5a583a466be2ccc1b8aea9a09995928005212f3945505965958f90f6e7d9ccc5baafa69f9b941028364248535f60404f5bddc8beb4aca29997928e7e0e2534424a535f7c908bbeedd7cbc3b7afa5a0989724283e4a5259615749579c'];                                                  /* three cycles of each sound, at rest */
  var a=new Audio(),cur=null,raf=0,en=document.documentElement.lang.indexOf('en')===0;
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  a.preload='none';
  var ps=[].map.call(document.querySelectorAll('.player'),function(el,i){
    var h=W[i],v=[];for(var k=0;k<h.length;k+=2)v.push(parseInt(h.substr(k,2),16)/255);
    var sh=S[i],sv=[];for(k=0;k<sh.length;k+=2)sv.push(parseInt(sh.substr(k,2),16)/127.5-1);
    return {el:el,b:el.querySelector('.play'),c:el.querySelector('.wave'),v:v,sc:el.querySelector('.scope'),s:sv};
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
  /* ---- the oscilloscope ---- */
  var RATE=22050,pcm=null,peak=1,per=0,tick={t:0,at:0};
  function trace(p,v,live){                                    /* v: samples in -1..1 across the screen */
    var c=p.sc,w=c.clientWidth,h=c.clientHeight,d=Math.min(window.devicePixelRatio||1,2);if(!w)return;
    if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
    var g=c.getContext('2d'),i,m=h/2,r=h*.4;g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
    g.lineWidth=1;g.strokeStyle='rgba(127,233,255,.07)';g.beginPath();
    for(i=1;i<8;i++){g.moveTo(Math.round(w*i/8)+.5,0);g.lineTo(Math.round(w*i/8)+.5,h)}
    g.moveTo(0,Math.round(m-r)+.5);g.lineTo(w,Math.round(m-r)+.5);g.moveTo(0,Math.round(m+r)+.5);g.lineTo(w,Math.round(m+r)+.5);g.stroke();
    g.strokeStyle='rgba(127,233,255,.2)';g.beginPath();g.moveTo(0,Math.round(m)+.5);g.lineTo(w,Math.round(m)+.5);g.stroke();
    g.beginPath();for(i=0;i<v.length;i++){var x=i*w/(v.length-1),y=m-Math.max(-1.15,Math.min(1.15,v[i]))*r;i?g.lineTo(x,y):g.moveTo(x,y)}
    g.lineJoin=g.lineCap='round';g.strokeStyle='#7FE9FF';
    if(live){g.globalAlpha=.1;g.lineWidth=11;g.stroke();g.globalAlpha=.22;g.lineWidth=6;g.stroke();g.globalAlpha=1;g.lineWidth=2.2;g.stroke()}
    else{g.globalAlpha=.12;g.lineWidth=6;g.stroke();g.globalAlpha=.6;g.lineWidth=1.8;g.stroke()}
    g.globalAlpha=1;
  }
  function load(p){                                            /* the file again (from the cache), as samples */
    var C=window.OfflineAudioContext||window.webkitOfflineAudioContext;pcm=null;per=0;
    if(!C||!window.fetch||calm)return;
    fetch(p.b.dataset.src).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){
      return new Promise(function(ok,no){new C(1,1,RATE).decodeAudioData(b,ok,no)});
    }).then(function(b){
      if(cur!==p)return;var l=b.getChannelData(0),r=b.numberOfChannels>1?b.getChannelData(1):l,o=new Float32Array(l.length),m=.01;
      for(var i=0;i<o.length;i++){o[i]=(l[i]+r[i])/2;m=Math.max(m,Math.abs(o[i]))}
      peak=m;pcm=o;
    }).catch(function(){});
  }
  function period(i){                                          /* autocorrelation, on every 4th sample: 30 to 690 Hz */
    var n=300,c=[],best=0,l,j;
    for(l=0;l<185;l++){var s=0,e=1e-6,f=1e-6;for(j=0;j<n;j++){var q=pcm[i+4*j]||0,u=pcm[i+4*(j+l)]||0;s+=q*u;e+=q*q;f+=u*u}c.push(s/Math.sqrt(e*f))}
    for(l=9;l<184;l++)if(c[l]>=c[l-1]&&c[l]>=c[l+1]&&c[l]>best)best=c[l];
    if(best<.5)return 0;
    for(l=9;l<184;l++)if(c[l]>best-.04&&c[l]>=c[l-1]&&c[l]>=c[l+1])return 4*l;
    return 0;
  }
  function scope(p,now){
    if(!pcm){trace(p,p.s,true);return}
    var ct=a.currentTime;if(ct!==tick.t){tick.t=ct;tick.at=now}                    /* some browsers move the clock in steps */
    var i=Math.floor((ct+Math.min(.25,Math.max(0,now-tick.at)/1000))*RATE),P=period(i);
    if(P)per=per&&Math.abs(P/per-1)<.12?per+(P-per)*.35:P;
    var L=Math.round(per||400),k=Math.max(2,L>>2),sum=0,j,bi=0,bs=-1,lp=[];
    for(j=-k;j<L+k;j++){sum+=(pcm[i+j]||0)-(pcm[i+j-k]||0);lp.push(sum)}            /* (low-passed: the trigger holds on the body of the note) */
    for(j=k;j<L+k-1;j++)if(lp[j-1]<=0&&lp[j]>0){var sl=lp[Math.min(lp.length-1,j+(k>>1))]-lp[j-(k>>1)];if(sl>bs){bs=sl;bi=j-k-(k>>1)}}
    var n=220,v=new Array(n);for(j=0;j<n;j++){var f=i+bi+j*3*L/(n-1),q=Math.floor(f),z=f-q;v[j]=((pcm[q]||0)*(1-z)+(pcm[q+1]||0)*z)/peak*1.05}
    trace(p,v,true);
  }
  function pos(){return a.duration?a.currentTime/a.duration:0}
  function loop(t){if(!cur)return;draw(cur,pos(),t);if(!calm)scope(cur,t);raf=requestAnimationFrame(loop)}
  function label(p,on){p.b.setAttribute('aria-pressed',on?'true':'false');p.el.classList.toggle('on',on);p.b.querySelector('.pl').textContent=on?(en?'Stop':'Parar'):(en?'Listen':'Ouvir')}
  function stop(){if(!cur)return;var p=cur;cur=null;cancelAnimationFrame(raf);a.pause();label(p,false);draw(p,-1,0);trace(p,p.s,false);pcm=null}
  function err(p){p.b.querySelector('.pl').textContent=en?'Error':'Erro'}
  function play(p,at){
    if(cur!==p){stop();cur=p;label(p,true);a.src=p.b.dataset.src;load(p);raf=requestAnimationFrame(loop)}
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
  function all(){ps.forEach(function(p){if(p!==cur){draw(p,-1,0);trace(p,p.s,false)}})}
  all();
  if(window.ResizeObserver&&ps[0])new ResizeObserver(all).observe(ps[0].c);else window.addEventListener('resize',all);
})();
