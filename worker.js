// Na raiz de tone.ledixplugins.com.br mostra o AURA Tone (/auratone/app/).
// Em synth.ledixplugins.com.br mostra a versão online do AURA Synth (pasta /synth/): link secreto para amigos e
// parceiros, fora do site e do sitemap, com robots.txt bloqueando tudo e X-Robots-Tag noindex em cada resposta.
// O script só é chamado nos caminhos listados em run_worker_first (wrangler.jsonc); em qualquer outro endereço,
// e em qualquer outro caminho, o site segue estático como antes.
const SYNTH_HOST = "synth.ledixplugins.com.br";
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "tone.ledixplugins.com.br" && url.pathname === "/") {
      url.pathname = "/auratone/app/";
      return env.ASSETS.fetch(new Request(url, request));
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
