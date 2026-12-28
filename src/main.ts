import { iniciarGatos } from "./gatos";
import { iniciarIdioma } from "./idioma";
import { iniciarPlayer } from "./player";

iniciarGatos();
iniciarIdioma();
document.querySelectorAll<HTMLElement>("[data-player]").forEach(iniciarPlayer);
