// Na raiz de tone.ledixplugins.com.br mostra o AURA Tone (/auratone/app/).
// Em synth.ledixplugins.com.br mostra a versão online do AURA Synth (pasta /synth/), com robots.txt e X-Robots-Tag noindex.
// O AURA Synth online tem um endereço só: em ledixplugins.com.br, /synth/ leva a synth.ledixplugins.com.br.
// O script só é chamado nos caminhos listados em run_worker_first (wrangler.jsonc); em qualquer outro endereço,
// e em qualquer outro caminho, o site segue estático como antes.
// Arquivos do AURA Tone que a raiz de tone.ledixplugins.com.br entrega (sw.js e manifest.json: abrir sem internet e instalar).
const TONE_APP = { "/": "/auratone/app/", "/index.html": "/auratone/app/", "/sw.js": "/auratone/app/sw.js", "/manifest.json": "/auratone/app/manifest.json" };
// O AURA Tone está em testes: fora do site, só em tone.ledixplugins.com.br (não vai ao Google). No resto, /auratone/ leva ao início.
// Os arquivos continuam em auratone/app/ porque é dessa pasta que o endereço de testes é servido: não apagar.
const TONE_HOST = "tone.ledixplugins.com.br";
// Quem guardou o app no endereço antigo (/auratone/app/) tem a cópia apagada.
const swFim = (p) => "self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('" + p + "')).map(n=>caches.delete(n)))).then(()=>self.registration.unregister())));";
const SYNTH_HOST = "synth.ledixplugins.com.br";
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === TONE_HOST && TONE_APP[url.pathname]) {
      url.pathname = TONE_APP[url.pathname];
      const r = await env.ASSETS.fetch(new Request(url, request));
      const out = new Response(r.body, r);
      out.headers.set("x-robots-tag", "noindex, nofollow");
      return out;
    }
    if (url.pathname === "/auratone" || url.pathname.startsWith("/auratone/")) {
      if (url.pathname === "/auratone/app/sw.js") return new Response(swFim("tone-"), { headers: { "content-type": "text/javascript", "cache-control": "no-store" } });
      return new Response(null, { status: 302, headers: { location: "/", "cache-control": "no-store", "x-robots-tag": "noindex, nofollow" } });
    }
    if (url.pathname === "/synth" || url.pathname.startsWith("/synth/")) {
      if (url.hostname !== SYNTH_HOST && url.pathname === "/synth/sw.js") return new Response(swFim("aura-"), { headers: { "content-type": "text/javascript", "cache-control": "no-store" } });
      return new Response(null, { status: 302, headers: { location: "https://" + SYNTH_HOST + "/", "cache-control": "no-store", "x-robots-tag": "noindex, nofollow" } });
    }
    if (url.hostname === SYNTH_HOST) {
      if (url.pathname === "/robots.txt") {
        return new Response("User-agent: *\nDisallow: /\n", { headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex, nofollow" } });
      }
      url.pathname = "/synth" + (url.pathname === "/index.html" ? "/" : url.pathname);
      const r = await env.ASSETS.fetch(new Request(url, request));
      const out = new Response(r.body, r);
      out.headers.set("x-robots-tag", "noindex, nofollow");
      return out;
    }
    return env.ASSETS.fetch(request);
  },
};
