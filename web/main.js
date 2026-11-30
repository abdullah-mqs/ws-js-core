// main.js
import { WsJs } from "./ws-js.js";

async function main() {
  const ws = await WsJs.boot();
  const source = await (await fetch("./ui/App.slint")).text();
  const component = await ws.load(source, "ui/App.slint");

  ws.setLength(component, "w", window.innerWidth);
  ws.setLength(component, "h", window.innerHeight);

  let clicks = 0;
  ws.on(component, "increment", () => {
    clicks += 1;
    ws.setString(component, "label", `Count: ${clicks}`);
    ws.setString(component, "message", "JS ne click handle kiya");
  });

  ws.run();
}

main().catch((err) => {
  console.error("WS-JS fail:", err);
  document.title = "WS-JS error: " + err;
});
