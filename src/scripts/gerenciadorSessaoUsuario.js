// Simula autenticação de usuário utilizando cookies do navegador.
// Este módulo não faz nenhuma chamada a backend, é apenas um mock de sessão.

import { chavesAplicacao } from "../data/mockDados.js";

function lerCookieUsuario() {
  const cookies = document.cookie.split(";").map((cookie) => cookie.trim());
  const entrada = cookies.find((cookie) => cookie.startsWith(`${chavesAplicacao.usuario}=`));

  if (!entrada) return null;

  try {
    const valorCodificado = entrada.split("=")[1];
    const json = decodeURIComponent(valorCodificado);
    return JSON.parse(json);
  } catch (erro) {
    console.warn("Falha ao desserializar cookie de usuário", erro);
    return null;
  }
}

export function obterUsuarioAtual() {
  return lerCookieUsuario();
}

export function salvarUsuarioEmCookie(dadosUsuario) {
  const conteudo = encodeURIComponent(JSON.stringify(dadosUsuario));
  const dias = 7;
  const expiraEm = new Date(Date.now() + dias * 24 * 60 * 60 * 1000).toUTCString();

  document.cookie = `${chavesAplicacao.usuario}=${conteudo}; expires=${expiraEm}; path=/`;
}

export function limparSessaoUsuario() {
  document.cookie = `${chavesAplicacao.usuario}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

export function atualizarAvatarUsuarioNoHeader() {
  const usuario = obterUsuarioAtual();
  const botaoUsuario = document.getElementById("userButton");
  if (!botaoUsuario) return;

  const avatar = botaoUsuario.querySelector(".hz-user-avatar");
  if (!avatar) return;

  if (!usuario) {
    avatar.textContent = "U";
    return;
  }

  const iniciais = usuario.nome
    .split(" ")
    .filter(Boolean)
    .map((parte) => parte[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  avatar.textContent = iniciais;
}

