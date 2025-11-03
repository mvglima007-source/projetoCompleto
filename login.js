function getUsuarios() {
  try { return JSON.parse(localStorage.getItem('usuarios')) || []; } catch { return []; }
}

function setUsuarioAtual(user) {
  localStorage.setItem('usuarioAtual', JSON.stringify({
    username: user.username,
    email: user.email,
    avatarUrl: user.avatarUrl || 'Logo.png'
  }));
}

function validarLogin(event){
    event.preventDefault()

    const usuarioInput = document.getElementById("usuario")
    const senhaInput = document.getElementById("password")
    const mensagemErro = document.getElementById("mensagem-erro")
    mensagemErro.textContent = ""

    const usuario = usuarioInput.value.trim()
    const senha = senhaInput.value

    // Tenta autenticar com usuários cadastrados
    const usuarios = getUsuarios();
    const user = usuarios.find(u => u.username.toLowerCase() === usuario.toLowerCase() && u.password === senha);

    if (user) {
        setUsuarioAtual(user);
        alert("Login realizado com sucesso! Redirecionando...")
        window.location.href = "catalogo.html"
        return;
    }

    // Fallback para credenciais padrão
    const usuarioPadrao = "admin"
    const senhaPadrao = "12345"
    if (usuario === usuarioPadrao && senha === senhaPadrao) {
        setUsuarioAtual({ username: usuarioPadrao, email: "admin@example.com", avatarUrl: '' });
        alert("Login realizado com sucesso! Redirecionando...")
        window.location.href = "catalogo.html"
    } else {
        mensagemErro.textContent = "Credenciais Inválidas"
        usuarioInput.focus()
        usuarioInput.value = ""
        senhaInput.value = ""
    }
}