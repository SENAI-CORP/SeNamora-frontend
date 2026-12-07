/* ==========================================================================
   script.js — Interatividade e Renderização Dinâmica do SeNamora
   ========================================================================== */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ==========================================================================
// 1. DADOS DO APLICATIVO
// ==========================================================================

const perfisDescobrir = [
  {
    nome: "Shelby Wellinder, 25",
    profissao: "Projetista Industrial",
    curso: "SENAI Paulo Ernesto Tolle • Mecatrônica",
    local: "Na mesma unidade · Santo Amaro, SP",
    foto: "shelby",
    tags: ["Praia", "Impressão 3D", "Viagens", "Música"],
  },
  {
    nome: "Lucia Caminos, 24",
    profissao: "Desenvolvedora Web",
    curso: "SENAI Suíço-Brasileiro • Análise de Sistemas",
    local: "A 1 km de você · Santo Amaro, SP",
    foto: "lucia",
    tags: ["Pôr do sol", "Programação", "Praia", "Café"],
  },
  {
    nome: "Hannah Miller, 23",
    profissao: "Técnica em Automação",
    curso: "SENAI Santo Amaro • Eletroeletrônica",
    local: "A 2 km de você · Santo Amaro, SP",
    foto: "hannah",
    tags: ["Robótica", "Séries", "Trilhas", "Culinária"],
  },
  {
    nome: "Mandy Russel, 26",
    profissao: "Empresária",
    curso: "SENAI Informática • Comunicação Visual",
    local: "A 3 km de você · Santo Amaro, SP",
    foto: "mandy",
    tags: ["Vinho", "Fotografia", "Praia", "Cachorros"],
  },
];

const recadosIniciais = [
  {
    tag: "💌 Correio • Bloco C",
    tipoChip: "chip-vermelho",
    tempo: "Há 12 min",
    texto:
      "Para o rapaz de Mecatrônica que estava apresentando o braço robótico hoje: seu sorriso ganhou a mostra inteira.",
    autor: "Admiradora Secreta",
    likes: 14,
  },
  {
    tag: "☕ Cantina",
    tipoChip: "chip-rosa",
    tempo: "Há 1 hora",
    texto:
      "A menina de Comunicação Visual que pegou o último pão de queijo às 19h15: te devo um café na próxima semana!",
    autor: "Anônimo de Informática",
    likes: 23,
  },
  {
    tag: "📚 Biblioteca",
    tipoChip: "",
    tempo: "Ontem",
    texto:
      "Quem emprestou a caneta azul na sala de estudos ontem à noite, me manda um oi aqui no aplicativo!",
    autor: "Estudante da Noite",
    likes: 9,
  },
];

const conversasIniciais = [
  {
    id: "lucia",
    nome: "Lucia Caminos",
    foto: "lucia",
    hora: "14:28",
    msg: "Vamos sair para ver o pôr do sol na praia?",
    nova: true,
  },
  {
    id: "mandy",
    nome: "Mandy Russel",
    foto: "mandy-perfil",
    hora: "14:35",
    msg: "Eu conheço um bom lugar em Vice City; inclusive, fui hoje de manhã!",
    nova: true,
  },
  {
    id: "shelby",
    nome: "Shelby Wellinder",
    foto: "shelby",
    hora: "Ontem",
    msg: "Foi incrível conversar com você! Boa noite ✨",
    nova: false,
  },
  {
    id: "hannah",
    nome: "Hannah Miller",
    foto: "hannah",
    hora: "Terça",
    msg: "Você: Perfeito, combinado então!",
    nova: false,
  },
];

const historicoChats = {
  lucia: [
    {
      tipo: "recebido",
      texto: "Oi! Tudo bem? Vi que você também estuda no SENAI 😊",
      hora: "14:25",
    },
    {
      tipo: "recebido",
      texto: "Vamos sair para ver o pôr do sol na praia?",
      hora: "14:28",
    },
  ],
  mandy: [
    {
      tipo: "recebido",
      texto:
        "Oi! Te achei muito lindo e vi que um dos seus interesses é pescar! Eu também gosto muito. Em quais lugares você pesca? 😊",
      hora: "14:28",
    },
    {
      tipo: "enviado",
      texto:
        "Oi, Mandy! Sim! Sou completamente apaixonado por pesca. Eu pesco por Vice City mesmo, e você?",
      hora: "14:30",
    },
    {
      tipo: "recebido",
      texto:
        "Eu conheço um bom lugar em Vice City; inclusive, fui hoje de manhã!",
      hora: "14:32",
    },
    {
      tipo: "enviado",
      texto:
        "Nossa, que lugar lindo! Já me diga onde fica. Pegou algum dos grandes?",
      hora: "14:35",
    },
  ],
  shelby: [
    {
      tipo: "recebido",
      texto: "Foi incrível conversar com você! Boa noite ✨",
      hora: "Ontem",
    },
  ],
  hannah: [
    { tipo: "enviado", texto: "Perfeito, combinado então!", hora: "Terça" },
  ],
};

const notificacoesLista = [
  {
    grupo: "Conexões e mensagens",
    iconeGrupo: "coracao.svg",
    itens: [
      {
        icone: "matches.svg",
        titulo: "Novas Conexões",
        desc: "Quando houver interesse mútuo",
        ativo: true,
      },
      {
        icone: "conversas.svg",
        titulo: "Novas Mensagens",
        desc: "Respostas e novos convites na conversa",
        ativo: true,
      },
      {
        icone: "coracao.svg",
        titulo: "Curtidas Recebidas",
        desc: "Saiba quem demonstrou interesse",
        ativo: true,
      },
      {
        icone: "estrela.svg",
        titulo: "Super Curtidas",
        desc: "Alertas especiais de destaque",
        ativo: true,
      },
    ],
  },
  {
    grupo: "Comunidade SENAI",
    iconeGrupo: "email.svg",
    itens: [
      {
        icone: "local.svg",
        titulo: "Recados no Correio Elegante",
        desc: "Novas menções e recados na sua unidade",
        ativo: true,
        apagado: true,
      },
      {
        icone: "email.svg",
        titulo: "Resumo semanal por e-mail",
        desc: "Destaques da sua semana no Senamora",
        ativo: false,
        apagado: true,
      },
    ],
  },
];

const bloqueadosIniciais = [
  { iniciais: "LO", nome: "Lucas Oliveira", tel: "+55 (11) 98765-4321" },
  { iniciais: "MC", nome: "Mariana Costa", tel: "+55 (11) 98374-4332" },
  {
    iniciais: "RS",
    nome: "Rafael Santos",
    tel: "+55 (11) 93424-5432",
    apagado: true,
  },
];

const guiasAjuda = [
  {
    icone: "cracha.svg",
    titulo: "Como funciona a verificação SENAI",
    desc: "Validação de matrícula e selo de perfil",
    resp: "Basta cadastrar seu e-mail institucional @senaisp.edu.br ou enviar o comprovante de matrícula na aba Vínculo SENAI para receber o selo.",
  },
  {
    icone: "local.svg",
    titulo: "Dicas de segurança para encontros na unidade",
    desc: "Boas práticas para o primeiro café",
    resp: "Marque o primeiro encontro em áreas comuns e movimentadas da unidade, como a cantina ou biblioteca.",
    apagado: true,
  },
  {
    icone: "estrela.svg",
    titulo: "Gerenciar assinatura Senamora Ouro",
    desc: "Renovação, benefícios e cancelamento",
    resp: "O plano Ouro libera curtidas ilimitadas e filtros por curso técnico. Você pode cancelar a qualquer momento.",
  },
  {
    icone: "recusar.svg",
    titulo: "Denunciar comportamento inadequado",
    desc: "Proteção imediata e sigilosa",
    resp: "Abra o perfil ou a conversa do usuário, toque no ícone de mais opções e selecione Denunciar ou Bloquear.",
  },
];

// ==========================================================================
// 2. CARREGAMENTO INTELIGENTE DE FOTOS (TESTA .jpg, .jpeg, .png, .svg)
// ==========================================================================

function definirFotoSegura(imgEl, nomeBase) {
  const exts = ["jpg", "jpeg", "png", "svg"];
  let idx = 0;
  imgEl.onerror = () => {
    idx++;
    if (idx < exts.length) {
      imgEl.src = `assets/images/${nomeBase}.${exts[idx]}`;
    } else {
      imgEl.onerror = null;
    }
  };
  imgEl.src = `assets/images/${nomeBase}.${exts[0]}`;
}

// ==========================================================================
// 3. RENDERIZAÇÃO DAS LISTAS
// ==========================================================================

function criarCardRecado({ tag, tipoChip, tempo, texto, autor, likes }) {
  return `
    <div class="card card-recado">
      <div class="linha" style="justify-content: space-between;">
        <span class="chip ${tipoChip}">${tag}</span>
        <span class="pequeno cinza">${tempo}</span>
      </div>
      <p class="texto-recado">"${texto}"</p>
      <div class="linha" style="justify-content: space-between;">
        <span class="pequeno cinza">De: ${autor}</span>
        <a class="chip chip-rosa btn-curtir-recado" href="#">❤️ <span>${likes}</span></a>
      </div>
    </div>`;
}

$("#lista-recados-mural").innerHTML = recadosIniciais
  .map(criarCardRecado)
  .join("");

$("#lista-conversas").innerHTML = conversasIniciais
  .map(
    (c) => `
  <a class="conversa" data-chat-id="${c.id}" data-chat-nome="${c.nome}" data-chat-foto="${c.foto}" href="#">
    <div class="foto"><img data-foto-base="${c.foto}" alt="${c.nome}" /><span class="status ${c.nova ? "nova" : ""}"></span></div>
    <div class="corpo">
      <div class="linha-topo"><h3 class="nome">${c.nome}</h3><span class="hora ${c.nova ? "nova" : ""}">${c.hora}</span></div>
      <p class="mensagem ${c.nova ? "nova" : ""}">${c.msg}</p>
    </div>
    ${c.nova ? '<span class="ponto"></span>' : ""}
  </a>`,
  )
  .join("");

$$("img[data-foto-base]").forEach((img) =>
  definirFotoSegura(img, img.dataset.fotoBase),
);

$("#lista-notificacoes").innerHTML = notificacoesLista
  .map(
    (g) => `
  <div class="secao-rotulo"><span class="maiusculo">${g.grupo}</span><img class="icone" src="assets/images/${g.iconeGrupo}" alt="" /></div>
  ${g.itens
    .map(
      (i) => `
    <div class="item-notificacao">
      <div class="icone-redondo ${i.apagado ? "apagado" : ""}"><img src="assets/images/${i.icone}" alt="" /></div>
      <div class="textos"><h3 class="nome">${i.titulo}</h3><p class="desc">${i.desc}</p></div>
      <span class="toggle ${i.ativo ? "ligado" : ""}"><span class="bolinha"></span></span>
    </div>`,
    )
    .join("")}`,
  )
  .join("");

$("#lista-bloqueados").innerHTML = bloqueadosIniciais
  .map(
    (b) => `
  <li class="linha linha-card item-bloqueado">
    <span class="iniciais ${b.apagado ? "apagado" : ""}">${b.iniciais}</span>
    <div class="textos"><h3 class="nome">${b.nome}</h3><p class="desc pequeno">${b.tel}</p></div>
    <a class="botao-pequeno btn-desbloquear" href="#">Desbloquear</a>
  </li>`,
  )
  .join("");

$("#lista-guias").innerHTML = guiasAjuda
  .map(
    (g) => `
  <li class="guia">
    <div class="linha">
      <div class="icone-redondo ${g.apagado ? "apagado" : ""}"><img src="assets/images/${g.icone}" alt="" /></div>
      <div class="textos"><h3 class="nome">${g.titulo}</h3><p class="desc">${g.desc}</p></div>
      <span>⌄</span>
    </div>
    <p class="resposta-guia pequeno cinza">${g.resp}</p>
  </li>`,
  )
  .join("");

// ==========================================================================
// 4. NAVEGAÇÃO ENTRE TELAS E MENU INFERIOR ÚNICO
// ==========================================================================

const mapaAbas = {
  "tela-descobrir": "tela-descobrir",
  "tela-mural": "tela-mural",
  "tela-conversas": "tela-conversas",
  "tela-chat": "tela-conversas",
  "tela-perfil": "tela-perfil",
  "tela-vinculo": "tela-perfil",
  "tela-notificacoes": "tela-perfil",
  "tela-bloqueados": "tela-perfil",
  "tela-termos": "tela-perfil",
  "tela-ajuda": "tela-perfil",
};

function abrirTela(idTela) {
  $$(".tela").forEach((t) => t.classList.remove("tela-ativa"));
  const destino = document.getElementById(idTela);
  if (!destino) return;

  destino.classList.add("tela-ativa");
  const menu = $("#menu-inferior");
  const abaAtiva = mapaAbas[idTela];

  menu.style.display = abaAtiva ? "block" : "none";
  $$("a[data-aba]", menu).forEach((a) =>
    a.classList.toggle("ativo", a.dataset.aba === abaAtiva),
  );
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================================================
// 5. DESCOBRIR & CHAT
// ==========================================================================

let indicePerfil = 0;
let chatAtivoId = "mandy";

function renderizarPerfil() {
  const p = perfisDescobrir[indicePerfil];
  const img = $("#descobrir-foto");
  img.alt = p.nome;
  definirFotoSegura(img, p.foto);

  $("#descobrir-nome").textContent = p.nome;
  $("#descobrir-profissao").textContent = p.profissao;
  $("#descobrir-curso").textContent = p.curso;
  $("#descobrir-local").textContent = p.local;
  $("#descobrir-tags").innerHTML = `
    <div class="chip"><img src="assets/images/mulher.svg" alt="" /><span>Mulher</span></div>
    <div class="chip chip-vermelho"><img src="assets/images/email.svg" alt="" /><span>${p.curso.split("•")[0].trim()}</span></div>
    ${p.tags.map((t, i) => `<div class="chip ${i === 0 ? "chip-rosa" : ""}"><span>${t}</span></div>`).join("")}`;
}
renderizarPerfil();

function renderizarChat() {
  const box = $("#chat-mensagens");
  box.innerHTML =
    '<span class="chat-data">Hoje</span>' +
    (historicoChats[chatAtivoId] || [])
      .map(
        (m) => `
    <p class="balao ${m.tipo}">${m.texto}</p>
    <span class="hora-chat ${m.tipo === "enviado" ? "direita" : ""}">${m.hora}${m.tipo === "enviado" ? " ✓✓" : ""}</span>`,
      )
      .join("");
  box.scrollTop = box.scrollHeight;
}

// ==========================================================================
// 6. EVENTOS CENTRALIZADOS (DELEGAÇÃO)
// ==========================================================================

document.addEventListener("click", (e) => {
  const destinoEl = e.target.closest("[data-destino]");
  if (destinoEl) {
    e.preventDefault();
    abrirTela(destinoEl.dataset.destino);
    return;
  }

  const toggle = e.target.closest(".toggle");
  if (toggle) {
    toggle.classList.toggle("ligado");
    return;
  }

  const opcao = e.target.closest(".opcao");
  if (opcao) {
    $$(".opcao", opcao.parentElement).forEach((o) =>
      o.classList.remove("ativa"),
    );
    opcao.classList.add("ativa");
    return;
  }

  const chipRemover = e.target.closest(".remover-chip");
  if (chipRemover) {
    chipRemover.remove();
    return;
  }

  const btnLike = e.target.closest(".btn-curtir-recado");
  if (btnLike) {
    e.preventDefault();
    const span = $("span", btnLike);
    const curtiu = btnLike.classList.toggle("curtido");
    btnLike.classList.toggle("chip-vermelho", curtiu);
    span.textContent = parseInt(span.textContent, 10) + (curtiu ? 1 : -1);
    return;
  }

  const conversa = e.target.closest(".conversa");
  if (conversa) {
    e.preventDefault();
    chatAtivoId = conversa.dataset.chatId;
    $("#chat-nome").textContent = conversa.dataset.chatNome;
    definirFotoSegura($("#chat-avatar"), conversa.dataset.chatFoto);
    $$(".nova", conversa).forEach((el) => el.classList.remove("nova"));
    const ponto = $(".ponto", conversa);
    if (ponto) ponto.remove();
    const naoLidas = $$("#lista-conversas .mensagem.nova").length;
    $("#contador-nao-lidas").textContent =
      naoLidas === 0
        ? "Todas lidas"
        : `${naoLidas} não lida${naoLidas > 1 ? "s" : ""}`;
    renderizarChat();
    abrirTela("tela-chat");
    return;
  }

  const btnDesbloquear = e.target.closest(".btn-desbloquear");
  if (btnDesbloquear) {
    e.preventDefault();
    btnDesbloquear.closest(".item-bloqueado").remove();
    const rest = $$(".item-bloqueado").length;
    $("#resumo-bloqueados").textContent =
      rest === 0
        ? "Nenhum contato bloqueado"
        : `${rest} contato${rest > 1 ? "s" : ""} da agenda ocultos`;
    return;
  }

  const aba = e.target.closest(".abas-termos .aba");
  if (aba) {
    e.preventDefault();
    $$(".abas-termos .aba").forEach((a) => a.classList.remove("ativa"));
    aba.classList.add("ativa");
    $("#conteudo-termos").style.display =
      aba.dataset.abaAlvo === "conteudo-termos" ? "flex" : "none";
    $("#conteudo-privacidade").style.display =
      aba.dataset.abaAlvo === "conteudo-privacidade" ? "flex" : "none";
    return;
  }

  const guia = e.target.closest(".guia");
  if (guia) {
    const resp = $(".resposta-guia", guia);
    resp.style.display = resp.style.display === "block" ? "none" : "block";
  }
});

// Ações do Descobrir
$("#btn-passar").onclick = (e) => {
  e.preventDefault();
  indicePerfil = (indicePerfil + 1) % perfisDescobrir.length;
  renderizarPerfil();
};
$("#btn-voltar-perfil").onclick = (e) => {
  e.preventDefault();
  indicePerfil =
    (indicePerfil - 1 + perfisDescobrir.length) % perfisDescobrir.length;
  renderizarPerfil();
};
$("#btn-curtir").onclick = (e) => {
  e.preventDefault();
  $("#stat-curtidas").textContent = +$("#stat-curtidas").textContent + 1;
  $("#btn-passar").click();
};
$("#btn-superlike").onclick = (e) => {
  e.preventDefault();
  $("#stat-superlikes").textContent = +$("#stat-superlikes").textContent + 1;
  $("#btn-passar").click();
};

// Formulários e Buscas
$("#form-novo-recado").onsubmit = (e) => {
  e.preventDefault();
  const input = $("#input-recado-mural");
  if (!input.value.trim()) return;
  $("#lista-recados-mural").insertAdjacentHTML(
    "afterbegin",
    criarCardRecado({
      tag: "💌 Novo Recado",
      tipoChip: "chip-vermelho",
      tempo: "Agora",
      texto: input.value.trim(),
      autor: "Anônimo SENAI",
      likes: 1,
    }),
  );
  input.value = "";
};

$("#form-chat").onsubmit = (e) => {
  e.preventDefault();
  const input = $("#input-mensagem");
  if (!input.value.trim()) return;
  const hora = new Date().toTimeString().slice(0, 5);
  historicoChats[chatAtivoId].push({
    tipo: "enviado",
    texto: input.value.trim(),
    hora,
  });
  const card = $(`.conversa[data-chat-id="${chatAtivoId}"]`);
  if (card) {
    $(".mensagem", card).textContent = `Você: ${input.value.trim()}`;
    $(".hora", card).textContent = hora;
  }
  input.value = "";
  renderizarChat();
};

$("#input-novo-hobby").onkeydown = (e) => {
  if (e.key === "Enter" && e.target.value.trim()) {
    e.preventDefault();
    $("#lista-hobbies-cadastro").insertAdjacentHTML(
      "beforeend",
      `<span class="chip chip-rosa remover-chip">${e.target.value.trim()} ✕</span>`,
    );
    e.target.value = "";
  }
};

$("#slot-foto-cadastro").onclick = () => $("#input-foto-cadastro").click();
$("#input-foto-cadastro").onchange = (e) => {
  const arq = e.target.files[0];
  if (!arq) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    $("#slot-foto-cadastro").innerHTML =
      `<img src="${ev.target.result}" alt="Foto" style="width:100%;height:300px;object-fit:cover;border-radius:16px;" />`;
    $("#perfil-foto-principal").src = ev.target.result;
  };
  reader.readAsDataURL(arq);
};

$("#busca-bloqueados").oninput = (e) =>
  $$(".item-bloqueado").forEach(
    (el) =>
      (el.style.display = el.textContent
        .toLowerCase()
        .includes(e.target.value.toLowerCase())
        ? "flex"
        : "none"),
  );
$("#busca-ajuda").oninput = (e) =>
  $$(".guia").forEach(
    (el) =>
      (el.style.display = el.textContent
        .toLowerCase()
        .includes(e.target.value.toLowerCase())
        ? "flex"
        : "none"),
  );
$("#btn-atualizar-comprovante").onclick = (e) => {
  e.preventDefault();
  alert("Comprovante enviado para validação!");
};

$("#btn-salvar-cadastro").onclick = (e) => {
  e.preventDefault();
  const nome = $("#cadastro-nome").value.trim() || "Jason Duval";
  const idade = 2026 - (parseInt($("#cadastro-ano").value, 10) || 2000);
  const unidade =
    $("#cadastro-unidade").value.trim() || "SENAI Paulo Ernesto Tolle";
  $("#perfil-nome").textContent = `${nome}, ${idade}`;
  $("#vinculo-nome").textContent = nome;
  $("#vinculo-unidade").textContent = `${unidade} - Santo Amaro`;
  $("#perfil-campus").textContent = `SENAI • Aluno (${unidade})`;
  $("#perfil-email").textContent =
    $("#cadastro-email").value.trim() || "jason@senaisp.edu.br";
  abrirTela("tela-descobrir");
};
