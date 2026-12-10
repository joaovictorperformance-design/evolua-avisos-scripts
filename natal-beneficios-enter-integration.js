
(() => {
  "use strict";

  // NATAL DE BENEFICIOS EVOLUA - ENTER (VERSAO 2)
  // A arte continua hospedada no proprio aviso do ENTER.
  // A Black Friday e seus scripts permanecem independentes.

  if (location.pathname.replace(/\/+$/, "").toLowerCase() !== "/inicio/painel") return;
  if (window.__evoluaNatalBeneficiosLoaded) return;
  window.__evoluaNatalBeneficiosLoaded = true;

  const C = Object.freeze({
    marker: "evolua-natal-beneficios",
    destino: "https://evolua-friday.lovable.app/natal",
    tokenPath: "/Configuracoes/TokenPolo",
    timeout: 8000,
    observarMs: 60000
  });

  const iniciados = new WeakSet();
  let observer = null;
  let poloPromise = null;

  // Metodo original, validado no ENTER, sem expor credenciais.
  async function obterPolo() {
    if (!poloPromise) {
      poloPromise = (async () => {
        if (typeof window.axios?.get !== "function") throw new Error("Axios indisponivel");
        const resposta = await window.axios.get(C.tokenPath, { timeout: C.timeout });
        const doc = new DOMParser().parseFromString(String(resposta.data || ""), "text/html");
        const campos = [
          "#inputCodigo", "#CodigoPolo", '[name="CodigoPolo"]',
          '[name="CodigoExterno"]', '[name="CodigoExternoPolo"]'
        ];
        for (const seletor of campos) {
          const el = doc.querySelector(seletor);
          if (!el) continue;
          const valor = String(el.value || el.getAttribute("value") || el.textContent || "");
          const digitos = valor.replace(/\D/g, "");
          if (digitos.length >= 1 && digitos.length <= 6) return digitos.padStart(6, "0");
        }
        throw new Error("Codigo do polo nao encontrado");
      })().catch(erro => {
        poloPromise = null;
        throw erro;
      });
    }
    return poloPromise;
  }

  function urlDoNatal(polo) {
    if (!/^\d{6}$/.test(polo)) throw new Error("Codigo de polo invalido");
    const url = new URL(C.destino);
    url.searchParams.set("polo", polo);
    return url.toString();
  }

  // Busca a imagem original ANTES de substituir o conteudo do aviso.
  function capturarImagem(body) {
    const imgs = Array.from(body.querySelectorAll("img"))
      .filter(img => !img.closest(".enatal-card"));
    imgs.sort((a, b) =>
      (b.naturalWidth || b.width || 1) * (b.naturalHeight || b.height || 1) -
      (a.naturalWidth || a.width || 1) * (a.naturalHeight || a.height || 1)
    );
    return imgs[0] || null;
  }

  function esconderNaoMostrar(dialog) {
    if (!dialog) return;
    const re = /n[aã]o\s+mostrar\s+novamente/i;
    // No ENTER esse botao pode estar em um footer FORA do modal-body.
    for (const el of dialog.querySelectorAll("button, a, input[type='button'], input[type='submit'], label")) {
      if (el.closest(".enatal-card")) continue;
      const titulo = [el.textContent, el.value, el.getAttribute("aria-label")]
        .filter(Boolean).join(" ").replace(/\s+/g, " ");
      if (!re.test(titulo)) continue;
      el.style.setProperty("display", "none", "important");
      el.setAttribute("aria-hidden", "true");
      el.tabIndex = -1;
      const wrapper = el.closest(".form-check, .custom-control, .checkbox");
      if (wrapper) wrapper.style.setProperty("display", "none", "important");
    }
    // Se o footer do ENTER ficar vazio, removemos apenas a faixa vazia.
    for (const footer of dialog.querySelectorAll(".modal-footer")) {
      const visiveis = Array.from(footer.children).filter(el => {
        const st = getComputedStyle(el);
        return st.display !== "none" && st.visibility !== "hidden";
      });
      if (!visiveis.length) {
        footer.style.setProperty("display", "none", "important");
      }
    }
  }

  function inserirEstilos() {
    if (document.getElementById("enatal-enter-v2-css")) return;
    const css = document.createElement("style");
    css.id = "enatal-enter-v2-css";
    css.textContent = `
      .enatal-card, .enatal-card * { box-sizing: border-box; }
      .enatal-card {
        width: 100%; margin: 0 auto; overflow: hidden;
        border: 1px solid #bc914e; border-radius: 18px;
        background: #04162d; color: #fff;
        font-family: Arial, Helvetica, sans-serif;
        box-shadow: 0 14px 45px rgba(0,0,0,.3);
      }
      .enatal-banner {
        display: block !important; position: relative; width: 100%;
        padding: 0 !important; margin: 0 !important; border: 0 !important;
        background: #04162d; cursor: pointer; overflow: hidden;
        line-height: 0; text-align: center;
      }
      .enatal-banner img {
        display: block !important; width: 100% !important;
        min-width: 100% !important; max-width: none !important;
        height: auto !important; max-height: none !important;
        margin: 0 !important; padding: 0 !important;
        border: 0 !important; border-radius: 0 !important;
        object-fit: contain !important;
        pointer-events: none !important;
        transition: filter .2s ease;
      }
      .enatal-banner:hover img { filter: brightness(1.07); }
      .enatal-banner::after {
        content: ""; position: absolute; inset: 0;
        border: 3px solid transparent; pointer-events: none;
        transition: border-color .2s ease;
      }
      .enatal-banner:hover::after { border-color: rgba(255,221,143,.7); }
      .enatal-banner:focus-visible, .enatal-action:focus-visible {
        outline: 3px solid #fff; outline-offset: -4px;
      }
      .enatal-banner-fallback {
        display: block; padding: 75px 15px;
        font-size: clamp(20px,3vw,34px); font-weight: 900;
        line-height: 1.25; color: #ffe4a2;
      }
      .enatal-bottom {
        display: flex; align-items: center; justify-content: space-between;
        gap: 20px; padding: 23px 30px; flex-wrap: wrap;
        background: linear-gradient(95deg,#061a35,#104060);
        border-top: 1px solid rgba(244,199,103,.55);
      }
      .enatal-info { flex: 1 1 450px; min-width: 0; }
      .enatal-title {
        display: block; margin: 0 0 8px;
        color: #ffdc83 !important;
        font: 900 clamp(18px,2vw,27px)/1.22 Arial,sans-serif !important;
      }
      .enatal-subtitle {
        display: block; color: #e8f0fa !important;
        font: 400 clamp(13px,1.2vw,16px)/1.5 Arial,sans-serif !important;
      }
      .enatal-action {
        flex: 0 1 390px; min-height: 64px; padding: 16px 22px;
        border: 1px solid #ffe3a0; border-radius: 14px;
        background: linear-gradient(135deg,#ffe7a7,#dfa537);
        color: #2b1a06 !important; font: 900 18px Arial,sans-serif;
        cursor: pointer; box-shadow: 0 5px 18px rgba(255,193,75,.25);
        animation: enatal-v2-pulse 2.2s ease-in-out infinite;
      }
      .enatal-action:hover { filter: brightness(1.08); }
      .enatal-action:disabled { cursor: wait; opacity: .8; animation: none; }
      .enatal-status { display: block; margin: 0; color: #ffe4a2 !important;
        font: 400 13px/1.5 Arial,sans-serif !important; }
      .enatal-status:not(:empty) { padding: 0 25px 14px; }
      .enatal-fallback { display: block; margin: 0 25px 14px;
        color: #ffe4a2 !important; font: 700 13px Arial,sans-serif; }
      .enatal-fallback[hidden] { display: none !important; }
      @keyframes enatal-v2-pulse { 0%,100% { transform:scale(1); }
        50% { transform:scale(1.022); } }
      @media(max-width:760px) {
        .enatal-card { border-radius: 12px; }
        .enatal-bottom { padding: 15px; gap: 14px; }
        .enatal-info { flex-basis: 100%; text-align: center; }
        .enatal-title { font-size: 19px !important; }
        .enatal-action { flex: 1 1 100%; width: 100%; min-height: 55px; font-size: 15px; }
      }
      @media(prefers-reduced-motion:reduce) {
        .enatal-action { animation: none; }
        .enatal-banner img { transition: none; }
      }
    `;
    document.head.appendChild(css);
  }

  function iniciar(marker) {
    const content = marker.closest(".modal-content");
    const body = content?.querySelector(".modal-body");
    if (!content || !body) return false;
    if (iniciados.has(body)) return true;

    const original = capturarImagem(body);
    const imagem = original?.cloneNode(true) || null;
    if (imagem) {
      // Remove limitacoes inline do HTML gerado pelo editor do ENTER.
      imagem.removeAttribute("style");
      imagem.removeAttribute("width");
      imagem.removeAttribute("height");
      imagem.removeAttribute("sizes");
      imagem.alt = "Natal de Beneficios Evolua. Clique para escolher seu presente.";
      imagem.loading = "eager";
      imagem.draggable = false;
    }

    inserirEstilos();
    const dialog = content.closest(".modal-dialog");
    if (dialog) {
      dialog.style.setProperty("width", "min(98vw, 1550px)", "important");
      dialog.style.setProperty("max-width", "1550px", "important");
      dialog.style.setProperty("margin", "5px auto", "important");
    }
    body.style.setProperty("padding", "5px", "important");
    body.style.setProperty("overflow-y", "auto", "important");
    body.style.setProperty("max-height", "calc(100dvh - 115px)", "important");

    const card = document.createElement("section");
    card.className = "enatal-card";
    card.setAttribute("aria-label", "Natal de Beneficios Evolua");

    // Um botao de sobreposicao recebe qualquer clique da area da imagem.
    // Evita problemas com links ou eventos nativos do HTML do ENTER.
    const banner = document.createElement("button");
    banner.type = "button";
    banner.className = "enatal-banner";
    banner.title = "Clique para escolher seu presente de Natal";
    banner.setAttribute("aria-label", banner.title);
    if (imagem) banner.appendChild(imagem);
    else {
      const fallback = document.createElement("span");
      fallback.className = "enatal-banner-fallback";
      fallback.textContent = "NATAL DE BENEFICIOS EVOLUA - ESCOLHA SEU PRESENTE!";
      banner.appendChild(fallback);
      console.warn("[Evolua Natal] Imagem nao encontrada no aviso do ENTER.");
    }

    const bottom = document.createElement("div");
    bottom.className = "enatal-bottom";
    bottom.innerHTML = `
      <div class="enatal-info">
        <strong class="enatal-title">SEU PRESENTE DE NATAL ESTA ESPERANDO! 🎁</strong>
        <span class="enatal-subtitle">Um presente por polo. Escolha uma caixa e descubra seu beneficio especial.</span>
      </div>
      <button type="button" class="enatal-action">🎁 ESCOLHER MEU PRESENTE</button>
    `;
    const acao = bottom.querySelector(".enatal-action");
    const status = document.createElement("p");
    status.className = "enatal-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    const fallback = document.createElement("a");
    fallback.className = "enatal-fallback";
    fallback.href = C.destino;
    fallback.textContent = "Abrir o Natal e informar meu polo manualmente";
    fallback.hidden = true;

    let ocupado = false;
    async function participar(event) {
      event?.preventDefault();
      event?.stopPropagation();
      if (ocupado) return;
      ocupado = true;
      banner.disabled = true;
      acao.disabled = true;
      acao.textContent = "IDENTIFICANDO SUA ESCOLA...";
      status.textContent = "Identificando seu polo no ENTER...";
      fallback.hidden = true;
      try {
        const polo = await obterPolo();
        const destino = urlDoNatal(polo);
        status.textContent = "Abrindo sua arvore de presentes...";
        acao.textContent = "ABRINDO OS PRESENTES...";
        location.assign(destino);
      } catch (erro) {
        console.warn("[Evolua Natal] Falha ao identificar polo:", erro);
        status.textContent = "Nao foi possivel identificar o polo automaticamente. Tente novamente ou informe-o no site.";
        fallback.hidden = false;
        banner.disabled = false;
        acao.disabled = false;
        acao.textContent = "🎁 TENTAR NOVAMENTE";
        ocupado = false;
      }
    }

    // Captura para impedir que handlers nativos do ENTER interceptem o clique.
    banner.addEventListener("click", participar, true);
    acao.addEventListener("click", participar, true);

    marker.style.display = "none";
    card.append(banner, bottom, status, fallback);
    body.replaceChildren(marker, card);
    esconderNaoMostrar(dialog || content);
    iniciados.add(body);

    console.info("[Evolua Natal] Aviso V2 carregado: imagem inteira clicavel.");
    return true;
  }

  function verificar() {
    const marker = document.getElementById(C.marker);
    if (marker && iniciar(marker)) observer?.disconnect();
  }
  observer = new MutationObserver(verificar);
  verificar();
  observer.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(() => observer?.disconnect(), C.observarMs);
})();
