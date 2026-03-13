// Componente simples para aplicar comportamentos no rodapé.

export function inicializarFooter() {
  const spanAno = document.getElementById("currentYear");
  if (spanAno) {
    spanAno.textContent = String(new Date().getFullYear());
  }
}

