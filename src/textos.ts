const pt = {
  gato: (nome: string) => `${nome}, gato em pixel art, caminhando`,
  pausar: "Pausar animações",
  retomar: "Retomar animações",
  episodios: "Episódios do case",
  recolher: "Recolher playlist",
  abrir: "Abrir playlist",
  proximo: "Próximo episódio",
  rever: "Rever do início",
  aviso: (n: number, total: number, nome: string) => `Episódio ${n} de ${total}: ${nome}`,
};

const en: typeof pt = {
  gato: (nome) => `${nome}, a pixel art cat, walking`,
  pausar: "Pause animations",
  retomar: "Resume animations",
  episodios: "Case study episodes",
  recolher: "Hide playlist",
  abrir: "Show playlist",
  proximo: "Next episode",
  rever: "Watch again",
  aviso: (n, total, nome) => `Episode ${n} of ${total}: ${nome}`,
};

/** Textos criados pelo código, no idioma da página (o `lang` do `<html>`). */
export const textos = document.documentElement.lang === "en" ? en : pt;
