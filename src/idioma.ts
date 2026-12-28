/** Ao trocar de idioma, mantém o gato escolhido e a seção em que a pessoa está. */
export function iniciarIdioma(): void {
  const raiz = document.documentElement;
  const link = document.querySelector<HTMLAnchorElement>("[data-idioma]");
  const gato = new URLSearchParams(location.search).get("gato");
  if (gato) document.querySelector<HTMLButtonElement>(`[data-escolher="${CSS.escape(gato)}"]`)?.click();

  link?.addEventListener("click", () => {
    const destino = new URL(link.href);
    destino.search = raiz.dataset.gato && raiz.dataset.gato !== "anna" ? `?gato=${raiz.dataset.gato}` : "";
    destino.hash = location.hash;
    link.href = destino.href;
  });
}
