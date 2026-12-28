import { textos } from "./textos";

function criarBotao(texto: string, aoClicar: () => void, classe = ""): HTMLButtonElement {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = classe;
  botao.textContent = texto;
  botao.addEventListener("click", aoClicar);
  return botao;
}

/** Transforma os episódios do HTML em um player com playlist que recolhe. */
export function iniciarPlayer(player: HTMLElement): void {
  const episodios = [...player.querySelectorAll<HTMLElement>(".episodio")];
  if (episodios.length === 0) return;
  let atual = 0;

  const aviso = document.createElement("p");
  aviso.className = "so-leitor";
  aviso.setAttribute("role", "status");

  const lista = document.createElement("div");
  lista.className = "lista";
  lista.setAttribute("role", "group");
  lista.setAttribute("aria-label", textos.episodios);

  const itens = episodios.map((episodio, i) => {
    const botao = criarBotao("", () => mostrar(i));
    const numero = document.createElement("span");
    numero.className = "numero";
    numero.textContent = String(i + 1);
    const nome = document.createElement("b");
    nome.textContent = episodio.dataset.nome ?? "";
    const rotulo = document.createElement("span");
    rotulo.append(nome, document.createElement("br"), episodio.dataset.sub ?? "");
    botao.append(numero, rotulo);
    lista.append(botao);
    return botao;
  });

  const recolher = criarBotao(textos.recolher, () => {
    lista.hidden = !lista.hidden;
    player.classList.toggle("recolhido", lista.hidden);
    recolher.setAttribute("aria-expanded", String(!lista.hidden));
    recolher.textContent = lista.hidden ? textos.abrir : textos.recolher;
  });
  recolher.setAttribute("aria-expanded", "true");
  const proximo = criarBotao("", () => mostrar((atual + 1) % episodios.length), "proximo");
  const controles = document.createElement("div");
  controles.className = "controles";
  controles.append(recolher, proximo);

  function mostrar(i: number, avisar = true): void {
    atual = i;
    episodios.forEach((e, n) => (e.hidden = n !== i));
    itens.forEach((b, n) => (n === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
    proximo.textContent = i === episodios.length - 1 ? textos.rever : textos.proximo;
    if (avisar) aviso.textContent = textos.aviso(i + 1, episodios.length, episodios[i]?.dataset.nome ?? "");
  }

  player.append(lista, controles);
  player.after(aviso);
  player.classList.add("ativo");
  mostrar(0, false);
}
