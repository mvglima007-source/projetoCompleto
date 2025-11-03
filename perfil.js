function getUsuarioAtual() {
  try { return JSON.parse(localStorage.getItem('usuarioAtual')) || null; } catch { return null; }
}

function setUsuarioAtual(user) {
  localStorage.setItem('usuarioAtual', JSON.stringify(user));
}

function getUsuarios() {
  try { return JSON.parse(localStorage.getItem('usuarios')) || []; } catch { return []; }
}

function saveUsuarios(lista) {
  localStorage.setItem('usuarios', JSON.stringify(lista));
}

document.addEventListener('DOMContentLoaded', () => {
  const topAvatar = document.getElementById('perfilAvatarTop');
  const avatar = document.getElementById('perfilAvatar');
  const nome = document.getElementById('perfilNome');
  const email = document.getElementById('perfilEmail');
  // Removido suporte a alteração por URL: avatar é sempre o padrão

  const atual = getUsuarioAtual();
  if (!atual) {
    // Sem usuário: apenas não renderiza dados
    return;
  }

  // Avatares são SVGs fixos definidos no HTML
  nome.textContent = atual.username || '';
  email.textContent = atual.email || '';
});