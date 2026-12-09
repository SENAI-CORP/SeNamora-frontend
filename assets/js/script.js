const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];


$$('.tela[data-topo]').forEach(t => {
  const tipo = t.dataset.topo;
  const dir = tipo === 'perfil'
    ? '<a data-destino="tela-perfil" href="#"><img class="avatar-mini" src="assets/images/perfil.svg" alt="Perfil" /></a>'
    : tipo === 'editar'
      ? '<a data-destino="tela-cadastro" href="#"><img class="icone" src="assets/images/edit.svg" alt="Editar" /></a>'
      : '';
  t.insertAdjacentHTML('afterbegin', `<header class="topo topo-logo"><img class="logo" src="assets/images/logo_senamora.svg" alt="SeNamora" />${dir}</header>`);
});

$$('.tela[data-titulo]').forEach(t => {
  const sub = t.dataset.subtitulo ? `<div class="texto"><h2>${t.dataset.titulo}</h2><p class="subtitulo">${t.dataset.subtitulo}</p></div>` : `<h2>${t.dataset.titulo}</h2>`;
  t.insertAdjacentHTML('afterbegin', `<header class="topo"><a class="botao-voltar" data-destino="tela-perfil" href="#"><img src="assets/images/seta_voltar.svg" alt="Voltar" /></a>${sub}</header>`);
});


const perfis = [
  { nome: 'Shelby Wellinder, 25', profissao: 'Projetista Industrial', curso: 'SENAI Paulo Ernesto Tolle • Mecatrônica', local: 'Na mesma unidade · Santo Amaro, SP', foto: 'shelby', tags: ['Praia', 'Impressão 3D', 'Viagens', 'Música'] },
  { nome: 'Lucia Caminos, 24', profissao: 'Desenvolvedora Web', curso: 'SENAI Suíço-Brasileiro • Análise de Sistemas', local: 'A 1 km de você · Santo Amaro, SP', foto: 'lucia', tags: ['Pôr do sol', 'Programação', 'Praia', 'Café'] },
  { nome: 'Hannah Miller, 23', profissao: 'Técnica em Automação', curso: 'SENAI Santo Amaro • Eletroeletrônica', local: 'A 2 km de você · Santo Amaro, SP', foto: 'hannah', tags: ['Robótica', 'Séries', 'Trilhas', 'Culinária'] },
  { nome: 'Mandy Russel, 26', profissao: 'Empresária', curso: 'SENAI Informática • Comunicação Visual', local: 'A 3 km de você · Santo Amaro, SP', foto: 'mandy', tags: ['Vinho', 'Fotografia', 'Praia', 'Cachorros'] }
];

const recados = [
  { tag: '💌 Correio • Bloco C', chip: 'chip-vermelho', tempo: 'Há 12 min', texto: 'Para o rapaz de Mecatrônica que estava apresentando o braço robótico hoje: seu sorriso ganhou a mostra inteira.', autor: 'Admiradora Secreta', likes: 14 },
  { tag: '☕ Cantina', chip: 'chip-rosa', tempo: 'Há 1 hora', texto: 'A menina de Comunicação Visual que pegou o último pão de queijo às 19h15: te devo um café na próxima semana!', autor: 'Anônimo de Informática', likes: 23 },
  { tag: '📚 Biblioteca', chip: '', tempo: 'Ontem', texto: 'Quem emprestou a caneta azul na sala de estudos ontem à noite, me manda um oi aqui no aplicativo!', autor: 'Estudante da Noite', likes: 9 }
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
  ['Conexões e mensagens', 'coracao.svg', [['matches.svg', 'Novas Conexões', 'Quando houver interesse mútuo', 1], ['conversas.svg', 'Novas Mensagens', 'Respostas e novos convites na conversa', 1], ['coracao.svg', 'Curtidas Recebidas', 'Saiba quem demonstrou interesse', 1], ['estrela.svg', 'Super Curtidas', 'Alertas especiais de destaque', 1]]],
  ['Comunidade SENAI', 'email.svg', [['local.svg', 'Recados no Correio Elegante', 'Novas menções e recados na sua unidade', 1, 1], ['email.svg', 'Resumo semanal por e-mail', 'Destaques da sua semana no Senamora', 0, 1]]]
];

const bloqueados = [['LO', 'Lucas Oliveira', '+55 (11) 98765-4321'], ['MC', 'Mariana Costa', '+55 (11) 98374-4332'], ['RS', 'Rafael Santos', '+55 (11) 93424-5432', 1]];

const guias = [
  ['cracha.svg', 'Como funciona a verificação SENAI', 'Validação de matrícula e selo de perfil', 'Cadastre seu e-mail @senaisp.edu.br ou envie o comprovante na aba Vínculo SENAI.'],
  ['local.svg', 'Dicas de segurança para encontros na unidade', 'Boas práticas para o primeiro café', 'Marque o primeiro encontro em áreas comuns como a cantina ou biblioteca.', 1],
  ['estrela.svg', 'Gerenciar assinatura Senamora Ouro', 'Renovação, benefícios e cancelamento', 'O plano Ouro libera curtidas ilimitadas e filtros por curso técnico.'],
  ['recusar.svg', 'Denunciar comportamento inadequado', 'Proteção imediata e sigilosa', 'Abra o perfil ou conversa do usuário e selecione Denunciar ou Bloquear.']
];


function fotoSegura(img, base) {
  const exts = ['jpg', 'jpeg', 'png', 'svg'];
  let i = 0;
  img.onerror = () => (++i < exts.length ? img.src = `assets/images/${base}.${exts[i]}` : img.onerror = null);
  img.src = `assets/images/${base}.jpg`;
}

const cardRecado = r => `<div class="card card-recado"><div class="linha" style="justify-content:space-between"><span class="chip ${r.chip}">${r.tag}</span><span class="pequeno cinza">${r.tempo}</span></div><p class="texto-recado">"${r.texto}"</p><div class="linha" style="justify-content:space-between"><span class="pequeno cinza">De: ${r.autor}</span><a class="chip chip-rosa btn-curtir-recado" href="#">❤️ <span>${r.likes}</span></a></div></div>`;

$('#lista-recados-mural').innerHTML = recados.map(cardRecado).join('');
$('#lista-conversas').innerHTML = conversas.map(c => `<a class="conversa" data-chat-id="${c.id}" data-chat-nome="${c.nome}" data-chat-foto="${c.foto}" href="#"><div class="foto"><img data-foto="${c.foto}" alt="${c.nome}" /><span class="status ${c.nova ? 'nova' : ''}"></span></div><div class="corpo"><div class="linha-topo"><h3 class="nome">${c.nome}</h3><span class="hora ${c.nova ? 'nova' : ''}">${c.hora}</span></div><p class="mensagem ${c.nova ? 'nova' : ''}">${c.msg}</p></div>${c.nova ? '<span class="ponto"></span>' : ''}</a>`).join('');
$$('img[data-foto]').forEach(img => fotoSegura(img, img.dataset.foto));

$('#lista-notificacoes').innerHTML = notificacoes.map(([g, ic, itens]) => `<div class="secao-rotulo"><span class="maiusculo">${g}</span><img class="icone" src="assets/images/${ic}" alt="" /></div>` + itens.map(([i, t, d, on, off]) => `<div class="item-notificacao"><div class="icone-redondo ${off ? 'apagado' : ''}"><img src="assets/images/${i}" alt="" /></div><div class="textos"><h3 class="nome">${t}</h3><p class="desc">${d}</p></div><span class="toggle ${on ? 'ligado' : ''}"><span class="bolinha"></span></span></div>`).join('')).join('');
$('#lista-bloqueados').innerHTML = bloqueados.map(([ini, n, tel, off]) => `<li class="linha linha-card item-bloqueado"><span class="iniciais ${off ? 'apagado' : ''}">${ini}</span><div class="textos"><h3 class="nome">${n}</h3><p class="desc pequeno">${tel}</p></div><a class="botao-pequeno btn-desbloquear" href="#">Desbloquear</a></li>`).join('');
$('#lista-guias').innerHTML = guias.map(([ic, t, d, r, off]) => `<li class="guia"><div class="linha"><div class="icone-redondo ${off ? 'apagado' : ''}"><img src="assets/images/${ic}" alt="" /></div><div class="textos"><h3 class="nome">${t}</h3><p class="desc">${d}</p></div><span>⌄</span></div><p class="resposta-guia pequeno cinza">${r}</p></li>`).join('');

// 4. Navegação, Descobrir e Chat
const abas = { 'tela-descobrir': 'tela-descobrir', 'tela-mural': 'tela-mural', 'tela-conversas': 'tela-conversas', 'tela-chat': 'tela-conversas', 'tela-perfil': 'tela-perfil', 'tela-vinculo': 'tela-perfil', 'tela-notificacoes': 'tela-perfil', 'tela-bloqueados': 'tela-perfil', 'tela-termos': 'tela-perfil', 'tela-ajuda': 'tela-perfil' };
let idxPerfil = 0, chatId = 'mandy';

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

// 5. Eventos
document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('[data-destino]')) { e.preventDefault(); return abrirTela(t.closest('[data-destino]').dataset.destino); }
  if (t.closest('.toggle')) return t.closest('.toggle').classList.toggle('ligado');
  if (t.closest('.opcao')) { const o = t.closest('.opcao'); $$('.opcao', o.parentElement).forEach(x => x.classList.remove('ativa')); return o.classList.add('ativa'); }
  if (t.closest('.remover-chip')) return t.closest('.remover-chip').remove();
  if (t.closest('.btn-curtir-recado')) { e.preventDefault(); const b = t.closest('.btn-curtir-recado'), s = $('span', b), on = b.classList.toggle('curtido'); b.classList.toggle('chip-vermelho', on); return s.textContent = +s.textContent + (on ? 1 : -1); }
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
});

$('#btn-passar').onclick = e => { e.preventDefault(); idxPerfil = (idxPerfil + 1) % perfis.length; renderPerfil(); };
$('#btn-voltar-perfil').onclick = e => { e.preventDefault(); idxPerfil = (idxPerfil - 1 + perfis.length) % perfis.length; renderPerfil(); };
$('#btn-curtir').onclick = e => { e.preventDefault(); $('#stat-curtidas').textContent = +$('#stat-curtidas').textContent + 1; $('#btn-passar').click(); };
$('#btn-superlike').onclick = e => { e.preventDefault(); $('#stat-superlikes').textContent = +$('#stat-superlikes').textContent + 1; $('#btn-passar').click(); };

$('#form-novo-recado').onsubmit = e => {
  e.preventDefault();
  const i = $('#input-recado-mural');
  if (!i.value.trim()) return;
  $('#lista-recados-mural').insertAdjacentHTML('afterbegin', cardRecado({ tag: '💌 Novo Recado', chip: 'chip-vermelho', tempo: 'Agora', texto: i.value.trim(), autor: 'Anônimo SENAI', likes: 1 }));
  i.value = '';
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
  if (e.key === 'Enter' && e.target.value.trim()) {
    e.preventDefault();
    $('#lista-hobbies-cadastro').insertAdjacentHTML('beforeend', `<span class="chip chip-rosa remover-chip">${e.target.value.trim()} ✕</span>`);
    e.target.value = '';
  }
};

$('#slot-foto-cadastro').onclick = () => $('#input-foto-cadastro').click();
$('#input-foto-cadastro').onchange = e => {
  const arq = e.target.files[0];
  if (!arq) return;
  const r = new FileReader();
  r.onload = ev => {
    $('#slot-foto-cadastro').innerHTML = `<img src="${ev.target.result}" alt="Foto" style="width:100%;height:300px;object-fit:cover;border-radius:16px" />`;
    $('#perfil-foto-principal').src = ev.target.result;
  };
  r.readAsDataURL(arq);
};

$('#busca-bloqueados').oninput = e => $$('.item-bloqueado').forEach(el => el.style.display = el.textContent.toLowerCase().includes(e.target.value.toLowerCase()) ? 'flex' : 'none');
$('#busca-ajuda').oninput = e => $$('.guia').forEach(el => el.style.display = el.textContent.toLowerCase().includes(e.target.value.toLowerCase()) ? 'flex' : 'none');
$('#btn-atualizar-comprovante').onclick = e => { e.preventDefault(); alert('Comprovante enviado para validação!'); };

$('#btn-salvar-cadastro').onclick = e => {
  e.preventDefault();
  const nome = $('#cadastro-nome').value.trim() || 'Jason Duval';
  const idade = 2026 - (parseInt($('#cadastro-ano').value, 10) || 2000);
  const un = $('#cadastro-unidade').value.trim() || 'SENAI Paulo Ernesto Tolle';
  $('#perfil-nome').textContent = `${nome}, ${idade}`;
  $('#vinculo-nome').textContent = nome;
  $('#vinculo-unidade').textContent = `${un} - Santo Amaro`;
  $('#perfil-campus').textContent = `SENAI • Aluno (${un})`;
  $('#perfil-email').textContent = $('#cadastro-email').value.trim() || 'jason@senaisp.edu.br';
  abrirTela('tela-descobrir');
};