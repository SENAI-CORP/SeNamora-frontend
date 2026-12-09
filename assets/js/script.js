const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

$$('.tela[data-topo]').forEach(t => {
  const tipo = t.dataset.topo;
  if (tipo === 'perfil') {
    t.insertAdjacentHTML('afterbegin', `<header class="topo topo-logo"><img class="logo" src="assets/images/logo_senamora.svg" alt="SeNamora" /><a data-destino="tela-perfil" href="#"><img class="avatar-mini header-perfil-img" data-foto="jason" src="assets/images/perfil.svg" alt="Perfil" /></a></header>`);
  } else if (tipo === 'editar') {
    t.insertAdjacentHTML('afterbegin', `<header class="topo topo-logo"><img class="logo" src="assets/images/logo_senamora.svg" alt="SeNamora" /><a data-destino="tela-cadastro" href="#"><img class="icone" src="assets/images/edit.svg" alt="Editar" /></a></header>`);
  }
});

$$('.tela[data-titulo]').forEach(t => {
  const sub = t.dataset.subtitulo ? `<div class="texto"><h2>${t.dataset.titulo}</h2><p class="subtitulo">${t.dataset.subtitulo}</p></div>` : `<h2>${t.dataset.titulo}</h2>`;
  t.insertAdjacentHTML('afterbegin', `<header class="topo"><a class="botao-voltar" data-destino="tela-perfil" href="#"><img src="assets/images/seta_voltar.svg" alt="Voltar" /></a>${sub}</header>`);
});

const perfis = [
  { id: 'shelby', nome: 'Shelby Wellinder, 25', profissao: 'Projetista Industrial', curso: 'SENAI Paulo Ernesto Tolle • Mecatrônica', local: 'Na mesma unidade · Santo Amaro, SP', foto: 'shelby', tags: ['Praia', 'Impressão 3D', 'Viagens', 'Música'] },
  { id: 'lucia', nome: 'Lucia Caminos, 24', profissao: 'Desenvolvedora Web', curso: 'SENAI Suíço-Brasileiro • Análise de Sistemas', local: 'A 1 km de você · Santo Amaro, SP', foto: 'lucia', tags: ['Pôr do sol', 'Programação', 'Praia', 'Café'] },
  { id: 'hannah', nome: 'Hannah Miller, 23', profissao: 'Técnica em Automação', curso: 'SENAI Santo Amaro • Eletroeletrônica', local: 'A 2 km de você · Santo Amaro, SP', foto: 'hannah', tags: ['Robótica', 'Séries', 'Trilhas', 'Culinária'] },
  { id: 'mandy', nome: 'Mandy Russel, 26', profissao: 'Empresária', curso: 'SENAI Informática • Comunicação Visual', local: 'A 3 km de você · Santo Amaro, SP', foto: 'mandy', tags: ['Vinho', 'Fotografia', 'Praia', 'Cachorros'] }
];

const likesRecebidos = [
  { id: 'lucia', nome: 'Lucia, 24', foto: 'lucia' },
  { id: 'hannah', nome: 'Hannah, 23', foto: 'hannah' },
  { id: 'shelby', nome: 'Shelby, 25', foto: 'shelby' }
];

const matchesIniciais = [
  { id: 'mandy', nome: 'Mandy, 26', foto: 'mandy-perfil' },
  { id: 'lucia', nome: 'Lucia, 24', foto: 'lucia' }
];

const conversas = [
  { id: 'lucia', nome: 'Lucia Caminos', foto: 'lucia', hora: '14:28', msg: 'Vamos sair para ver o pôr do sol na praia?', nova: true },
  { id: 'mandy', nome: 'Mandy Russel', foto: 'mandy-perfil', hora: '14:35', msg: 'Eu conheço um bom lugar em Vice City; inclusive, fui hoje de manhã!', nova: true },
  { id: 'shelby', nome: 'Shelby Wellinder', foto: 'shelby', hora: 'Ontem', msg: 'Foi incrível conversar com você! Boa noite ✨', nova: false },
  { id: 'hannah', nome: 'Hannah Miller', foto: 'hannah', hora: 'Terça', msg: 'Você: Perfeito, combinado então!', nova: false }
];

const chats = {
  lucia: [{ tipo: 'recebido', texto: 'Oi! Tudo bem? Vi que você também estuda no SENAI 😊', hora: '14:25' }, { tipo: 'recebido', texto: 'Vamos sair para ver o pôr do sol na praia?', hora: '14:28' }],
  mandy: [
    { tipo: 'recebido', texto: 'Oi! Te achei muito lindo e vi que um dos seus interesses é pescar! Eu também gosto muito. Em quais lugares você pesca? 😊', hora: '14:28' },
    { tipo: 'enviado', texto: 'Oi, Mandy! Sim! Sou completamente apaixonado por pesca. Eu pesco por Vice City mesmo, e você?', hora: '14:30' },
    { tipo: 'recebido', texto: 'Eu conheço um bom lugar em Vice City; inclusive, fui hoje de manhã!', hora: '14:32' },
    { tipo: 'enviado', texto: 'Nossa, que lugar lindo! Já me diga onde fica. Pegou algum dos grandes?', hora: '14:35' }
  ],
  shelby: [{ tipo: 'recebido', texto: 'Foi incrível conversar com você! Boa noite ✨', hora: 'Ontem' }],
  hannah: [{ tipo: 'enviado', texto: 'Perfeito, combinado então!', hora: 'Terça' }]
};

const notificacoes = [
  ['Conexões e mensagens', 'coracao.svg', [
    ['matches.svg', 'Novas Conexões', 'Quando houver interesse mútuo', 1],
    ['conversas.svg', 'Novas Mensagens', 'Respostas e novos convites na conversa', 1],
    ['coracao.svg', 'Curtidas Recebidas', 'Saiba quem demonstrou interesse', 1]
  ]]
];

const bloqueados = [['LO', 'Lucas Oliveira', '+55 (11) 98765-4321'], ['MC', 'Mariana Costa', '+55 (11) 98374-4332'], ['RS', 'Rafael Santos', '+55 (11) 93424-5432', 1]];

const guias = [
  ['cracha.svg', 'Como funciona a verificação SENAI', 'Validação de matrícula e selo de perfil', 'Cadastre seu e-mail @senaisp.edu.br ou envie o comprovante na aba Vínculo SENAI.'],
  ['local.svg', 'Dicas de segurança para encontros na unidade', 'Boas práticas para o primeiro café', 'Marque o primeiro encontro em áreas comuns como a cantina ou biblioteca.', 1],
  ['estrela.svg', 'Gerenciar assinatura Senamora Ouro', 'Renovação, benefícios e cancelamento', 'O plano Ouro libera curtidas ilimitadas e filtros por curso técnico.'],
  ['recusar.svg', 'Denunciar comportamento inadequado', 'Proteção imediata e sigilosa', 'Abra o perfil ou conversa do usuário e selecione Denunciar ou Bloquear.']
];

const hobbiesExistentes = [
  'Pesca', 'Mecatrônica', 'Música', 'Jogos', 'Games', 'Futebol', 'Leitura', 'Literatura',
  'Cinema', 'Filmes', 'Séries', 'Viagens', 'Fotografia', 'Academia', 'Musculação',
  'Robótica', 'Programação', 'Culinária', 'Gastronomia', 'Praia', 'Café', 'Arte',
  'Dança', 'Desenho', 'Pintura', 'Trilhas', 'Acampamento', 'Esportes', 'Tecnologia',
  'Design', 'Design Gráfico', 'Automação', 'Eletrônica', 'Mecânica', 'Carros', 'Motos',
  'Animais', 'Cachorros', 'Gatos', 'Moda', 'Teatro', 'Yoga', 'Corrida', 'Natação',
  'Ciclismo', 'Basquete', 'Vôlei', 'Tênis', 'Skate', 'Surf', 'Xadrez', 'Impressão 3D',
  'Vinho', 'Churrasco', 'Astronomia', 'História', 'Idiomas', 'Violão', 'Guitarra', 'Piano'
];

$('#sugestoes-hobbies').innerHTML = hobbiesExistentes.map(h => `<option value="${h}">`).join('');

const avatarReserva = (nome) => {
  const letra = (nome || 'S')[0].toUpperCase();
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="100%" height="100%" fill="%23ffdad8"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="84" font-weight="bold" fill="%23b31217">${letra}</text></svg>`;
};

function fotoSegura(img, base) {
  if (!img || !base) return;
  const exts = ['jpg', 'jpeg', 'png', 'svg'];
  let i = 0;
  img.onerror = () => {
    i++;
    if (i < exts.length) {
      img.src = `assets/images/${base}.${exts[i]}`;
    } else {
      img.onerror = null;
      img.src = avatarReserva(base);
    }
  };
  img.src = `assets/images/${base}.jpg`;
}

function atualizarContadoresReais() {
  const qtdLikes = likesRecebidos.length;
  const qtdMatches = matchesIniciais.length;
  $('#badge-qtd-likes').textContent = qtdLikes;
  $('#badge-qtd-matches').textContent = qtdMatches;
  $('#stat-curtidas').textContent = qtdLikes;
  $('#stat-conexoes').textContent = qtdMatches;
}

function renderLikesRecebidos() {
  $('#carrossel-likes-recebidos').innerHTML = likesRecebidos.map(l => `
    <div class="item-like-perfil" data-perfil-like="${l.id}">
      <div class="foto-like-borrada">
        <img data-foto="${l.foto}" alt="${l.nome}" />
        <span class="icone-like-badge">❤️</span>
      </div>
      <span>${l.nome}</span>
    </div>`).join('');
  $$('#carrossel-likes-recebidos img[data-foto]').forEach(img => fotoSegura(img, img.dataset.foto));
  atualizarContadoresReais();
}
renderLikesRecebidos();

function renderMatches() {
  $('#grid-matches-recentes').innerHTML = matchesIniciais.map(m => `
    <div class="item-match-recente" data-destino="tela-conversas">
      <div class="foto-match">
        <img data-foto="${m.foto}" alt="${m.nome}" />
        <span class="badge-estrela">🌟</span>
      </div>
      <span>${m.nome}</span>
    </div>`).join('');
  $$('#grid-matches-recentes img[data-foto]').forEach(img => fotoSegura(img, img.dataset.foto));
  atualizarContadoresReais();
}
renderMatches();

$('#lista-conversas').innerHTML = conversas.map(c => `<a class="conversa" data-chat-id="${c.id}" data-chat-nome="${c.nome}" data-chat-foto="${c.foto}" href="#"><div class="foto"><img data-foto="${c.foto}" alt="${c.nome}" /><span class="status ${c.nova ? 'nova' : ''}"></span></div><div class="corpo"><div class="linha-topo"><h3 class="nome">${c.nome}</h3><span class="hora ${c.nova ? 'nova' : ''}">${c.hora}</span></div><p class="mensagem ${c.nova ? 'nova' : ''}">${c.msg}</p></div>${c.nova ? '<span class="ponto"></span>' : ''}</a>`).join('');
$$('img[data-foto]').forEach(img => fotoSegura(img, img.dataset.foto));

$('#lista-notificacoes').innerHTML = notificacoes.map(([g, ic, itens]) => `<div class="secao-rotulo"><span class="maiusculo">${g}</span><img class="icone" src="assets/images/${ic}" alt="" /></div>` + itens.map(([i, t, d, on, off]) => `<div class="item-notificacao"><div class="icone-redondo ${off ? 'apagado' : ''}"><img src="assets/images/${i}" alt="" /></div><div class="textos"><h3 class="nome">${t}</h3><p class="desc">${d}</p></div><span class="toggle ${on ? 'ligado' : ''}"><span class="bolinha"></span></span></div>`).join('')).join('');
$('#lista-bloqueados').innerHTML = bloqueados.map(([ini, n, tel, off]) => `<li class="linha linha-card item-bloqueado"><span class="iniciais ${off ? 'apagado' : ''}">${ini}</span><div class="textos"><h3 class="nome">${n}</h3><p class="desc pequeno">${tel}</p></div><a class="botao-pequeno btn-desbloquear" href="#">Desbloquear</a></li>`).join('');
$('#lista-guias').innerHTML = guias.map(([ic, t, d, r, off]) => `<li class="guia"><div class="linha"><div class="icone-redondo ${off ? 'apagado' : ''}"><img src="assets/images/${ic}" alt="" /></div><div class="textos"><h3 class="nome">${t}</h3><p class="desc">${d}</p></div><span>⌄</span></div><p class="resposta-guia pequeno cinza">${r}</p></li>`).join('');

const abas = { 'tela-descobrir': 'tela-descobrir', 'tela-mural': 'tela-mural', 'tela-conversas': 'tela-conversas', 'tela-chat': 'tela-conversas', 'tela-perfil': 'tela-perfil', 'tela-vinculo': 'tela-perfil', 'tela-notificacoes': 'tela-perfil', 'tela-bloqueados': 'tela-perfil', 'tela-termos': 'tela-perfil', 'tela-ajuda': 'tela-perfil' };
let idxPerfil = 0, chatId = 'mandy', modoLogin = false;
let fotoPerfilUsuario = '';

const STORAGE_KEY = 'senamora_contas_cadastradas';
function obterContas() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}
function salvarConta(conta) {
  const contas = obterContas().filter(c => c.email.toLowerCase() !== conta.email.toLowerCase());
  contas.push(conta);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contas));
}

function abrirTela(id) {
  $$('.tela').forEach(t => t.classList.remove('tela-ativa'));
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('tela-ativa');
  const menu = $('#menu-inferior'), aba = abas[id];
  menu.style.display = aba ? 'block' : 'none';
  $$('a[data-aba]', menu).forEach(a => a.classList.toggle('ativo', a.dataset.aba === aba));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderPerfil() {
  const p = perfis[idxPerfil], img = $('#descobrir-foto');
  img.alt = p.nome;
  fotoSegura(img, p.foto);
  $('#descobrir-nome').textContent = p.nome;
  $('#descobrir-profissao').textContent = p.profissao;
  $('#descobrir-curso').textContent = p.curso;
  $('#descobrir-local').textContent = p.local;
  $('#descobrir-tags').innerHTML = `<div class="chip"><img src="assets/images/mulher.svg" alt="" /><span>Mulher</span></div><div class="chip chip-vermelho"><img src="assets/images/email.svg" alt="" /><span>${p.curso.split('•')[0].trim()}</span></div>` + p.tags.map((t, i) => `<div class="chip ${i ? '' : 'chip-rosa'}"><span>${t}</span></div>`).join('');
}
renderPerfil();

function renderChat() {
  const box = $('#chat-mensagens'), msgs = chats[chatId] || [];
  box.innerHTML = '<span class="chat-data">Hoje</span>' + (msgs.length ? msgs.map((m, i) => `<div class="msg-grupo ${m.tipo}"><div class="balao-linha"><p class="balao ${m.tipo}">${m.texto}</p><button class="btn-deletar-msg" type="button" data-msg-index="${i}">✕</button></div><span class="hora-chat ${m.tipo === 'enviado' ? 'direita' : ''}">${m.hora}${m.tipo === 'enviado' ? ' ✓✓' : ''}</span></div>`).join('') : '<p class="pequeno cinza" style="text-align:center;padding:24px 0">Nenhuma mensagem nesta conversa.</p>');
  box.scrollTop = box.scrollHeight;
  const card = $(`.conversa[data-chat-id="${chatId}"]`);
  if (card) {
    const ult = msgs[msgs.length - 1];
    $('.mensagem', card).textContent = ult ? (ult.tipo === 'enviado' ? `Você: ${ult.texto}` : ult.texto) : 'Nenhuma mensagem';
    $('.hora', card).textContent = ult ? ult.hora : '';
  }
}

function dispararAnimacaoMatch(nomeMatch, fotoMatch) {
  $('#nome-match-animacao').textContent = nomeMatch.split(',')[0];
  const imgUser = $('#match-foto-usuario');
  if (fotoPerfilUsuario) {
    imgUser.src = fotoPerfilUsuario;
  } else {
    fotoSegura(imgUser, 'jason');
  }
  fotoSegura($('#match-foto-par'), fotoMatch);
  $('#modal-match').classList.add('ativo');
}

const generosValidos = ['homem', 'mulher', 'nao-binario', 'não-binário', 'genero fluido', 'gênero fluido', 'agenero', 'agênero', 'trans', 'transgenero', 'transgênero', 'homem trans', 'mulher trans', 'transmasculino', 'transfeminina', 'bigenero', 'bigênero', 'queer', 'intersexo'];
const sexualidadesValidas = ['heterossexual', 'hetero', 'hétero', 'homossexual', 'gay', 'lesbica', 'lésbica', 'bissexual', 'bi', 'pansexual', 'pan', 'assexual', 'ace', 'demissexual', 'demi', 'queer', 'arromantico', 'arromântico', 'polissexual', 'omnissexual', 'fluida', 'fluido'];

function normalizarTexto(txt) {
  return txt.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function encontrarHobbyExistente(texto) {
  const norm = normalizarTexto(texto);
  return hobbiesExistentes.find(h => normalizarTexto(h) === norm) || null;
}

function setErro(wrapId, erroId, mensagem) {
  const wrap = $(wrapId);
  const erro = $(erroId);
  if (mensagem) {
    wrap?.classList.add('campo-invalido');
    if (erro) { erro.textContent = mensagem; erro.classList.add('visivel'); }
    return false;
  } else {
    wrap?.classList.remove('campo-invalido');
    if (erro) { erro.textContent = ''; erro.classList.remove('visivel'); }
    return true;
  }
}

function aplicarDadosContaNaInterface(conta) {
  $('#perfil-nome').textContent = `${conta.nome}, ${conta.idade}`;
  $('#vinculo-nome').textContent = conta.nome;
  $('#vinculo-unidade').textContent = `${conta.unidade} - Santo Amaro`;
  $('#perfil-campus').textContent = `SENAI • Aluno (${conta.unidade})`;
  $('#perfil-email').textContent = conta.email;
  if (conta.foto) {
    fotoPerfilUsuario = conta.foto;
    $('#perfil-foto-principal').src = conta.foto;
    $$('.header-perfil-img').forEach(img => img.src = conta.foto);
  }
}

function validarFormulario() {
  let valido = true;
  $('#erro-geral-cadastro').classList.remove('visivel');

  const email = $('#cadastro-email').value.trim();
  const senha = $('#cadastro-senha').value;
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!regexEmail.test(email)) {
    valido = setErro('#wrap-email', '#erro-email', 'Digite um e-mail válido (ex.: nome@senaisp.edu.br).');
  } else {
    setErro('#wrap-email', '#erro-email', '');
  }

  if (senha.length < 8) {
    valido = setErro('#wrap-senha', '#erro-senha', `A senha deve ter no mínimo 8 caracteres (atual: ${senha.length}).`);
  } else {
    setErro('#wrap-senha', '#erro-senha', '');
  }

  if (modoLogin) {
    if (!valido) return false;
    const contas = obterContas();
    const contaEncontrada = contas.find(c => c.email.toLowerCase() === email.toLowerCase());

    if (!contaEncontrada) {
      setErro('#wrap-email', '#erro-email', 'Este e-mail não está cadastrado. Crie uma conta primeiro.');
      return false;
    }
    if (contaEncontrada.senha !== senha) {
      setErro('#wrap-senha', '#erro-senha', 'Senha incorreta para este e-mail.');
      return false;
    }

    aplicarDadosContaNaInterface(contaEncontrada);
    return true;
  }

  const nome = $('#cadastro-nome').value.trim();
  if (nome.length < 2 || !/^[A-Za-zÀ-ÿ\s]+$/.test(nome)) {
    valido = setErro('#wrap-nome', '#erro-nome', 'Digite um nome válido (apenas letras, mínimo 2 caracteres).');
  } else {
    setErro('#wrap-nome', '#erro-nome', '');
  }

  const dia = parseInt($('#cadastro-dia').value, 10);
  const mes = parseInt($('#cadastro-mes').value, 10);
  const ano = parseInt($('#cadastro-ano').value, 10);
  const dataTeste = new Date(ano, mes - 1, dia);
  const dataValida = dia >= 1 && dia <= 31 && mes >= 1 && mes <= 12 && ano >= 1941 && ano <= 2008 &&
    dataTeste.getFullYear() === ano && dataTeste.getMonth() === mes - 1 && dataTeste.getDate() === dia;

  if (!dataValida) {
    valido = setErro('#wrap-data', '#erro-data', 'Data inválida. Insira uma data real com ano entre 1941 e 2008 (mínimo 18 anos).');
  } else {
    setErro('#wrap-data', '#erro-data', '');
  }

  const opcaoGenero = $('#opcoes-genero .opcao.ativa')?.dataset.genero || '';
  const generoCustom = $('#cadastro-genero-custom').value.trim();
  if (opcaoGenero === 'Outro' && !generoCustom) {
    valido = setErro('#wrap-genero-custom', '#erro-genero', 'Como você selecionou "Outro", informe um gênero válido.');
  } else if (generoCustom && !generosValidos.some(g => normalizarTexto(g) === normalizarTexto(generoCustom))) {
    valido = setErro('#wrap-genero-custom', '#erro-genero', 'Gênero inválido. Exemplos: Gênero fluido, Agênero, Transmasculino.');
  } else {
    setErro('#wrap-genero-custom', '#erro-genero', '');
  }

  const sexualidade = $('#cadastro-sexualidade').value.trim();
  if (sexualidade && !sexualidadesValidas.some(s => normalizarTexto(s) === normalizarTexto(sexualidade))) {
    valido = setErro('#wrap-sexualidade', '#erro-sexualidade', 'Orientação sexual inválida. Exemplos: Heterossexual, Gay, Lésbica, Bissexual, Pansexual, Assexual.');
  } else {
    setErro('#wrap-sexualidade', '#erro-sexualidade', '');
  }

  const unidade = $('#cadastro-unidade').value.trim();
  if (unidade.length < 4) {
    valido = setErro('#wrap-unidade', '#erro-unidade', 'Informe o nome da sua unidade ou campus SENAI.');
  } else {
    setErro('#wrap-unidade', '#erro-unidade', '');
  }

  const chipsHobbies = $$('#lista-hobbies-cadastro .remover-chip');
  const textoPendenteHobby = $('#input-novo-hobby').value.trim();
  if (textoPendenteHobby) {
    valido = setErro('#wrap-hobbies', '#erro-hobbies', 'Pressione Enter para confirmar o interesse ou apague o texto digitado.');
  } else if (chipsHobbies.length === 0) {
    valido = setErro('#wrap-hobbies', '#erro-hobbies', 'Adicione pelo menos 1 interesse válido da lista.');
  } else {
    setErro('#wrap-hobbies', '#erro-hobbies', '');
  }

  if (!valido) {
    const geral = $('#erro-geral-cadastro');
    geral.textContent = 'Corrija os campos destacados em vermelho antes de continuar.';
    geral.classList.add('visivel');
  }

  return valido;
}

document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('[data-destino]')) { e.preventDefault(); return abrirTela(t.closest('[data-destino]').dataset.destino); }
  if (t.closest('.toggle')) return t.closest('.toggle').classList.toggle('ligado');
  if (t.closest('.opcao')) { const o = t.closest('.opcao'); $$('.opcao', o.parentElement).forEach(x => x.classList.remove('ativa')); return o.classList.add('ativa'); }
  if (t.closest('.remover-chip')) return t.closest('.remover-chip').remove();
  if (t.closest('.btn-deletar-msg')) { chats[chatId].splice(+t.closest('.btn-deletar-msg').dataset.msgIndex, 1); return renderChat(); }
  if (t.closest('.conversa')) {
    e.preventDefault();
    const c = t.closest('.conversa');
    chatId = c.dataset.chatId;
    $('#chat-nome').textContent = c.dataset.chatNome;
    fotoSegura($('#chat-avatar'), c.dataset.chatFoto);
    $$('.nova', c).forEach(x => x.classList.remove('nova'));
    $('.ponto', c)?.remove();
    const n = $$('#lista-conversas .mensagem.nova').length;
    $('#contador-nao-lidas').textContent = n ? `${n} não lida${n > 1 ? 's' : ''}` : 'Todas lidas';
    renderChat();
    return abrirTela('tela-chat');
  }
  if (t.closest('.btn-desbloquear')) { e.preventDefault(); t.closest('.item-bloqueado').remove(); const r = $$('.item-bloqueado').length; return $('#resumo-bloqueados').textContent = r ? `${r} contato${r > 1 ? 's' : ''} da agenda ocultos` : 'Nenhum contato bloqueado'; }
  if (t.closest('.abas-termos .aba')) {
    e.preventDefault();
    const a = t.closest('.abas-termos .aba');
    $$('.abas-termos .aba').forEach(x => x.classList.remove('ativa'));
    a.classList.add('ativa');
    $('#conteudo-termos').style.display = a.dataset.abaAlvo === 'conteudo-termos' ? 'flex' : 'none';
    return $('#conteudo-privacidade').style.display = a.dataset.abaAlvo === 'conteudo-privacidade' ? 'flex' : 'none';
  }
  if (t.closest('.guia')) { const r = $('.resposta-guia', t.closest('.guia')); r.style.display = r.style.display === 'block' ? 'none' : 'block'; }
  if (t.closest('.item-like-perfil')) {
    const pId = t.closest('.item-like-perfil').dataset.perfilLike;
    const p = perfis.find(x => x.id === pId);
    if (p) {
      if (!matchesIniciais.some(m => m.id === p.id)) {
        matchesIniciais.unshift({ id: p.id, nome: p.nome, foto: p.foto });
        renderMatches();
      }
      dispararAnimacaoMatch(p.nome, p.foto);
    }
  }
});

$('#btn-toggle-senha').onclick = () => {
  const inputSenha = $('#cadastro-senha');
  const mostrando = inputSenha.type === 'text';
  inputSenha.type = mostrando ? 'password' : 'text';
  $('#btn-toggle-senha').textContent = mostrando ? '👁️' : '🙈';
};

function alternarModoAutenticacao(forcarLogin = null) {
  modoLogin = forcarLogin !== null ? forcarLogin : !modoLogin;
  $$('.msg-erro').forEach(el => el.classList.remove('visivel'));
  $$('.campo-invalido').forEach(el => el.classList.remove('campo-invalido'));
  $('#titulo-cadastro-principal').textContent = modoLogin ? 'Faça seu Login' : 'Crie sua Conta';
  $('#texto-modo-login').textContent = modoLogin ? 'Criar nova conta' : 'Já tem conta? Entrar';
  $('#texto-botao-cadastro').textContent = modoLogin ? 'Entrar agora' : 'Cadastrar e Continuar';
  $('.campos-exclusivos-cadastro').style.display = modoLogin ? 'none' : 'block';
  $('.secao-foto-cadastro').style.display = modoLogin ? 'none' : 'flex';
}

$('#toggle-modo-login').onclick = (e) => {
  e.preventDefault();
  alternarModoAutenticacao();
};

$('#btn-sair-conta').onclick = (e) => {
  e.preventDefault();
  $('#cadastro-senha').value = '';
  alternarModoAutenticacao(true);
  abrirTela('tela-cadastro');
};

$('#preview-foto-cadastro').onclick = () => $('#input-foto-cadastro').click();
$('#input-foto-cadastro').onchange = (e) => {
  const arq = e.target.files[0];
  if (!arq) return;
  const r = new FileReader();
  r.onload = ev => {
    fotoPerfilUsuario = ev.target.result;
    $('#img-preview-cadastro').src = ev.target.result;
    $('#perfil-foto-principal').src = ev.target.result;
    $$('.header-perfil-img').forEach(img => img.src = ev.target.result);
  };
  r.readAsDataURL(arq);
};

$('#btn-curtir').onclick = e => {
  e.preventDefault();
  const pAtual = perfis[idxPerfil];
  const deuLikeEmMim = likesRecebidos.some(l => l.id === pAtual.id);

  if (deuLikeEmMim) {
    if (!matchesIniciais.some(m => m.id === pAtual.id)) {
      matchesIniciais.unshift({ id: pAtual.id, nome: pAtual.nome, foto: pAtual.foto });
      renderMatches();
    }
    dispararAnimacaoMatch(pAtual.nome, pAtual.foto);
  } else {
    $('#btn-passar').click();
  }
};

$('#btn-passar').onclick = e => { e.preventDefault(); idxPerfil = (idxPerfil + 1) % perfis.length; renderPerfil(); };
$('#btn-voltar-perfil').onclick = e => { e.preventDefault(); idxPerfil = (idxPerfil - 1 + perfis.length) % perfis.length; renderPerfil(); };

$('#btn-match-conversar').onclick = () => {
  $('#modal-match').classList.remove('ativo');
  abrirTela('tela-conversas');
};
$('#btn-match-continuar').onclick = () => {
  $('#modal-match').classList.remove('ativo');
  $('#btn-passar').click();
};

$('#form-chat').onsubmit = e => {
  e.preventDefault();
  const i = $('#input-mensagem');
  if (!i.value.trim()) return;
  chats[chatId].push({ tipo: 'enviado', texto: i.value.trim(), hora: new Date().toTimeString().slice(0, 5) });
  i.value = '';
  renderChat();
};

$('#input-novo-hobby').onkeydown = e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    const valor = e.target.value.trim();
    if (!valor) return;

    const hobbyOficial = encontrarHobbyExistente(valor);
    if (!hobbyOficial) {
      setErro('#wrap-hobbies', '#erro-hobbies', 'Hobby não encontrado. Escolha uma opção existente (ex.: Música, Jogos, Futebol, Leitura, Pesca).');
      return;
    }

    const jaExiste = $$('#lista-hobbies-cadastro .remover-chip').some(
      chip => normalizarTexto(chip.textContent.replace('✕', '')) === normalizarTexto(hobbyOficial)
    );
    if (jaExiste) {
      setErro('#wrap-hobbies', '#erro-hobbies', 'Este interesse já foi adicionado.');
      return;
    }

    setErro('#wrap-hobbies', '#erro-hobbies', '');
    $('#lista-hobbies-cadastro').insertAdjacentHTML('beforeend', `<span class="chip chip-rosa remover-chip">${hobbyOficial} ✕</span>`);
    e.target.value = '';
  }
};

$('#busca-bloqueados').oninput = e => $$('.item-bloqueado').forEach(el => el.style.display = el.textContent.toLowerCase().includes(e.target.value.toLowerCase()) ? 'flex' : 'none');
$('#busca-ajuda').oninput = e => $$('.guia').forEach(el => el.style.display = el.textContent.toLowerCase().includes(e.target.value.toLowerCase()) ? 'flex' : 'none');
$('#btn-atualizar-comprovante').onclick = e => { e.preventDefault(); alert('Comprovante enviado para validação!'); };

$('#btn-salvar-cadastro').onclick = e => {
  e.preventDefault();
  if (!validarFormulario()) return;

  if (!modoLogin) {
    const novaConta = {
      email: $('#cadastro-email').value.trim(),
      senha: $('#cadastro-senha').value,
      nome: $('#cadastro-nome').value.trim(),
      idade: 2026 - parseInt($('#cadastro-ano').value, 10),
      unidade: $('#cadastro-unidade').value.trim(),
      foto: fotoPerfilUsuario
    };
    salvarConta(novaConta);
    aplicarDadosContaNaInterface(novaConta);
  }

  abrirTela('tela-descobrir');
};