import { textos } from "./textos";

/** Troca o gato do topo (a cor da página acompanha, via CSS) e pausa as animações. */
export function iniciarGatos(): void {
  const raiz = document.documentElement;
  const painel = document.querySelector<HTMLElement>(".gatos");
  const palco = document.querySelector<HTMLElement>(".gato");
  const nome = document.querySelector<HTMLElement>("[data-nome-gato]");
  const pausa = document.querySelector<HTMLButtonElement>("[data-pausa]");
  if (!painel || !palco || !nome || !pausa) return;

  const botoes = painel.querySelectorAll<HTMLButtonElement>("[data-escolher]");
  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      raiz.dataset.gato = botao.dataset.escolher;
      nome.textContent = botao.title;
      palco.setAttribute("aria-label", textos.gato(botao.title));
      botoes.forEach((b) => b.setAttribute("aria-pressed", String(b === botao)));
    });
  });

  const pausar = (parado: boolean) => {
    raiz.classList.toggle("pausado", parado);
    pausa.textContent = parado ? textos.retomar : textos.pausar;
  };
  pausa.addEventListener("click", () => pausar(!raiz.classList.contains("pausado")));

  // Quem pediu menos movimento no aparelho já começa com tudo parado.
  pausar(matchMedia("(prefers-reduced-motion: reduce)").matches);
  painel.hidden = false;
}
