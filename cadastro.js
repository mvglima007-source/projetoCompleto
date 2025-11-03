function getUsuarios() {
  try { return JSON.parse(localStorage.getItem('usuarios')) || []; } catch { return []; }
}

function saveUsuarios(lista) {
  localStorage.setItem('usuarios', JSON.stringify(lista));
}

function setUsuarioAtual(user) {
  localStorage.setItem('usuarioAtual', JSON.stringify({
    username: user.username,
    email: user.email,
    avatarUrl: user.avatarUrl || 'Logo.png'
  }));
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formCadastro');
  const msg = document.getElementById('cad_msg');

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    msg.textContent = '';

    const username = document.getElementById('cad_username').value.trim();
    const email = document.getElementById('cad_email').value.trim();
    const password = document.getElementById('cad_password').value;

    if (!username || !email || !password) {
      msg.textContent = 'Preencha todos os campos obrigatórios.';
      return;
    }

    const usuarios = getUsuarios();
    if (usuarios.some(u => u.username.toLowerCase() === username.toLowerCase())) {
      msg.textContent = 'Este nome de usuário já está em uso.';
      return;
    }

    const novo = { username, email, password };
    usuarios.push(novo);
    saveUsuarios(usuarios);
    setUsuarioAtual(novo);

    msg.textContent = 'Cadastro realizado com sucesso! Redirecionando...';
    setTimeout(() => {
      window.location.href = 'catalogo.html';
    }, 800);
  });
});