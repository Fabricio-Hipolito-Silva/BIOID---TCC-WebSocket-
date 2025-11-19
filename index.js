import WebSocket, { WebSocketServer } from "ws";

const PORT = process.env.PORT || 8080;
const wss = new WebSocketServer({ port: PORT });

console.log("Servidor WebSocket rodando na porta", PORT);

wss.on("connection", (ws) => {
  console.log("Cliente conectado!");

  ws.on("message", (msg) => {
    console.log("Mensagem recebida:", msg);

    // Repassa para todos os clientes conectados
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(msg);
      }
    });
  });
});
