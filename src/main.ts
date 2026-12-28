import { iniciarGatos } from "./gatos";
import { iniciarPlayer } from "./player";

iniciarGatos();
document.querySelectorAll<HTMLElement>("[data-player]").forEach(iniciarPlayer);
