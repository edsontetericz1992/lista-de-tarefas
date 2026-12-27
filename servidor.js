const http = require('http');
const fs = require('fs');
const path = require('path');

const arquivo = path.join(__dirname, 'tarefas.json');

const servidor = http.createServer((pedido, resposta) => {
  if (pedido.url === '/tarefas' && pedido.method === 'POST') {
    let corpo = '';
    pedido.on('data', (parte) => (corpo += parte));
    pedido.on('end', () => {
      fs.writeFileSync(arquivo, corpo);
      resposta.end('ok');
    });
  } else if (pedido.url === '/tarefas') {
    const dados = fs.existsSync(arquivo) ? fs.readFileSync(arquivo) : '[]';
    resposta.setHeader('Content-Type', 'application/json; charset=utf-8');
    resposta.end(dados);
  } else {
    const pagina = fs.readFileSync(path.join(__dirname, 'index.html'));
    resposta.setHeader('Content-Type', 'text/html; charset=utf-8');
    resposta.end(pagina);
  }
});

const porta = process.env.PORT || 3000;
servidor.listen(porta, () => {
  console.log('Servidor ligado na porta ' + porta);
});