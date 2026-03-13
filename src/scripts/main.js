// Ponto de entrada principal da SPA HERZ.
// Responsável por orquestrar inicialização de header, footer, sessão de usuário,
// estado do carrinho e roteamento entre páginas.

import { inicializarHeader } from "../components/Header.js";
import { inicializarFooter } from "../components/Footer.js";
import { atualizarBadgeCarrinho } from "./gerenciadorCarrinho.js";
import { atualizarAvatarUsuarioNoHeader } from "./gerenciadorSessaoUsuario.js";
import { inicializarRoteador, navegarPara } from "./roteador.js";

function inicializarAplicacao() {
  inicializarHeader({
    aoNavegar: (rota) => navegarPara(rota),
    aoAbrirCarrinho: () => navegarPara("carrinho"),
    aoAbrirUsuario: () => navegarPara("usuario"),
    aoBuscarGlobal: (termo) => {
      // Para simplificar, usamos a própria rota de artigos / produtos / serviços
      // como contexto de apresentação. Em um passo futuro, poderíamos criar
      // uma página de busca dedicada.
      if (!termo) {
        navegarPara("home");
        return;
      }

      // Estratégia simples: mandar o usuário para artigos e deixar que a
      // conversa em reunião complemente a navegação.
      navegarPara("artigos");
    },
  });

  inicializarFooter();

  // Garante que avatar e badge sejam consistentes com o estado atual.
  atualizarBadgeCarrinho();
  atualizarAvatarUsuarioNoHeader();

  inicializarRoteador();
}

document.addEventListener("DOMContentLoaded", inicializarAplicacao);

