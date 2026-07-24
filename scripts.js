/*!
 * Login VLS 2025 — Interface de Login Demonstrativa
 * Aviso: Este é um front-end estático para fins de demonstração.
 * Em produção, substitua a simulação por chamadas de API seguras.
 */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // ---- Aviso de segurança no console (apenas desenvolvimento) ----
  console.warn(
    "%c⚠️ AVISO DE SEGURANÇA ⚠️\n" +
      "Esta é uma interface de login demonstrativa (front-end estático).\n" +
      "Não utilize credenciais reais. Este formulário não envia dados para nenhum servidor.\n" +
      "Em produção, implemente autenticação via backend seguro (HTTPS, hash, JWT, etc.).",
    "color: #ff6600; font-size: 14px; font-weight: bold;"
  );

  // ---- Elementos do DOM (com fallbacks seguros) ----
  const form = document.getElementById("loginForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const passwordToggle = document.getElementById("passwordToggle");
  const submitBtn = document.getElementById("submitBtn");
  const lembrarCheckbox = document.getElementById("lembrarCheckbox");

  // Verificar se elementos essenciais existem (segurança contra falhas)
  if (!form || !usernameInput || !passwordInput || !submitBtn) {
    console.error(
      "Erro crítico: elementos do formulário não encontrados no DOM."
    );
    return;
  }

  // ---- Criar elementos de feedback ----
  const usernameError = document.createElement("span");
  usernameError.className = "mensagem-erro";
  usernameInput.parentElement.appendChild(usernameError);

  const passwordError = document.createElement("span");
  passwordError.className = "mensagem-erro";
  passwordInput.parentElement.appendChild(passwordError);

  // ---- Notificação flutuante ----
  const notificacao = document.createElement("div");
  notificacao.className = "notificacao";
  notificacao.setAttribute("role", "alert");
  notificacao.setAttribute("aria-live", "polite");
  document.body.appendChild(notificacao);

  // ---- 0. Banner de Demonstração (fechar) ----
  const demoBanner = document.getElementById("demoBanner");
  const demoBannerClose = document.getElementById("demoBannerClose");
  if (demoBanner && demoBannerClose) {
    demoBannerClose.addEventListener("click", () => {
      demoBanner.style.display = "none";
    });
  }

  // ---- 1. Mostrar / Ocultar Senha ----
    if (passwordToggle) {
    passwordToggle.style.cursor = "pointer";
    let passwordHideTimeout = null;

    const hidePassword = () => {
      passwordInput.type = "password";
      passwordToggle.classList.remove("bx-lock-open");
      passwordToggle.classList.add("bx-lock");
      passwordHideTimeout = null;
    };

    passwordToggle.addEventListener("click", () => {
      if (passwordInput.type === "password") {
        passwordInput.type = "text";
        passwordToggle.classList.remove("bx-lock");
        passwordToggle.classList.add("bx-lock-open");
        // Auto-esconder após 3 segundos
        if (passwordHideTimeout) clearTimeout(passwordHideTimeout);
        passwordHideTimeout = setTimeout(hidePassword, 3000);
      } else {
        hidePassword();
        if (passwordHideTimeout) {
          clearTimeout(passwordHideTimeout);
          passwordHideTimeout = null;
        }
      }
    });
  }

  // ---- 2. Validação e submissão ----
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Resetar erros
    limparErros();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    let valido = true;

    if (!username) {
      mostrarErro(usernameInput, usernameError, "Informe o nome de usuário.");
      valido = false;
    } else if (username.length < 3) {
      mostrarErro(
        usernameInput,
        usernameError,
        "Usuário deve ter pelo menos 3 caracteres."
      );
      valido = false;
    } else if (username.length > 50) {
      mostrarErro(
        usernameInput,
        usernameError,
        "Usuário deve ter no máximo 50 caracteres."
      );
      valido = false;
    } else if (!/^[a-zA-Z0-9_\-À-ÿ]+$/.test(username)) {
      mostrarErro(
        usernameInput,
        usernameError,
        "Usuário contém caracteres inválidos."
      );
      valido = false;
    }

    if (!password) {
      mostrarErro(passwordInput, passwordError, "Informe a senha.");
      valido = false;
    } else if (password.length < 4) {
      mostrarErro(
        passwordInput,
        passwordError,
        "Senha deve ter pelo menos 4 caracteres."
      );
      valido = false;
    } else if (password.length > 128) {
      mostrarErro(
        passwordInput,
        passwordError,
        "Senha deve ter no máximo 128 caracteres."
      );
      valido = false;
    }

    if (valido) {
      simularEnvio(username, password);
    }
  });

  // ---- 3. Limpar erros ao digitar ----
  usernameInput.addEventListener("input", () => {
    usernameInput.classList.remove("input-erro");
    usernameError.textContent = "";
    usernameError.style.display = "none";
  });

  passwordInput.addEventListener("input", () => {
    passwordInput.classList.remove("input-erro");
    passwordError.textContent = "";
    passwordError.style.display = "none";
  });

  // ---- Funções auxiliares ----
  function mostrarErro(input, errorElement, mensagem) {
    input.classList.add("input-erro");
    errorElement.textContent = mensagem;
    errorElement.style.display = "block";
    // Acessibilidade: anunciar erro
    errorElement.setAttribute("role", "alert");
  }

  function limparErros() {
    usernameInput.classList.remove("input-erro");
    passwordInput.classList.remove("input-erro");
    usernameError.textContent = "";
    usernameError.style.display = "none";
    passwordError.textContent = "";
    passwordError.style.display = "none";
  }

  function mostrarNotificacao(mensagem, tipo = "sucesso") {
    notificacao.textContent = mensagem;
    notificacao.className = `notificacao ${tipo}`;
    notificacao.classList.add("notificacao-visivel");

    setTimeout(() => {
      notificacao.classList.remove("notificacao-visivel");
    }, 3500);
  }

  function simularEnvio(username, password) {
    // Estado de loading
    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<span class="spinner"></span><span style="margin-left: 8px;">Entrando...</span>';

    // Simula requisição (2 segundos)
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Entrar";

      // Demonstração: aceita qualquer par usuário/senha com validação básica
      // ⚠️ EM PRODUÇÃO: substitua por chamada de API com HTTPS e autenticação segura
      if (username.length >= 3 && password.length >= 4) {
        mostrarNotificacao("✅ Login realizado com sucesso! (modo demonstração)", "sucesso");
      } else {
        mostrarNotificacao(
          "❌ Usuário ou senha inválidos. (modo demonstração)",
          "erro"
        );
      }
    }, 2000);
  }

  // ---- 4. "Lembrar" usuário (apenas front-end, sem dados sensíveis) ----
  // NOTA: "Lembrar" armazena apenas o nome de usuário no localStorage.
  // NUNCA armazene senhas no localStorage em produção.
  try {
    if (localStorage.getItem("lembrarUsuario") === "true") {
      usernameInput.value = localStorage.getItem("usuarioSalvo") || "";
      if (lembrarCheckbox) lembrarCheckbox.checked = true;
    }
  } catch (e) {
    console.warn("localStorage não disponível:", e.message);
  }

  if (lembrarCheckbox) {
    lembrarCheckbox.addEventListener("change", () => {
      try {
        if (lembrarCheckbox.checked) {
          localStorage.setItem("lembrarUsuario", "true");
          localStorage.setItem("usuarioSalvo", usernameInput.value.trim());
        } else {
          localStorage.removeItem("lembrarUsuario");
          localStorage.removeItem("usuarioSalvo");
        }
      } catch (e) {
        console.warn("Erro ao acessar localStorage:", e.message);
      }
    });
  }

  // Atualizar localStorage se o usuário digitar algo
  usernameInput.addEventListener("input", () => {
    try {
      if (lembrarCheckbox && lembrarCheckbox.checked) {
        localStorage.setItem("usuarioSalvo", usernameInput.value.trim());
      }
    } catch (e) {
      console.warn("Erro ao acessar localStorage:", e.message);
    }
  });
});

