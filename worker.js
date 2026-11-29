// Na raiz de tone.ledixplugins.com.br mostra o AURA Tone (/auratone/app/).
// Em qualquer outro endereço, e em qualquer outro caminho, o site segue estático como antes.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "tone.ledixplugins.com.br" && url.pathname === "/") {
      url.pathname = "/auratone/app/";
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};
