const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

let usuarios = [
  {
    id: 1,
    nome: "João Silva",
    email: "joao@email.com"
  },
  {
    id: 2,
    nome: "Maria Souza",
    email: "maria@email.com"
  }
];

function gerarNovoId() {
  if (usuarios.length === 0) {
    return 1;
  }

  const maiorId = Math.max(...usuarios.map(usuario => usuario.id));
  return maiorId + 1;
}

// POST - cadastrar usuário
app.post('/usuarios', (req, res) => {
  const { nome, email } = req.body;

  if (!nome || !email) {
    return res.status(400).json({
      error: {
        message: 'Nome e e-mail são obrigatórios.'
      }
    });
  }

  const novoUsuario = {
    id: gerarNovoId(),
    nome,
    email
  };

  usuarios.push(novoUsuario);

  return res.status(201).json({
    data: novoUsuario
  });
});

// GET - listar usuários
app.get('/usuarios', (req, res) => {
  return res.status(200).json({
    data: usuarios
  });
});

// GET - buscar usuário por ID
app.get('/usuarios/:id', (req, res) => {
  const id = Number(req.params.id);

  const usuario = usuarios.find(usuario => usuario.id === id);

  if (!usuario) {
    return res.status(404).json({
      error: {
        message: 'Usuário não encontrado'
      }
    });
  }

  return res.status(200).json({
    data: usuario
  });
});

// PUT - atualizar usuário
app.put('/usuarios/:id', (req, res) => {
  const id = Number(req.params.id);
  const { nome, email } = req.body;

  const index = usuarios.findIndex(usuario => usuario.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: {
        message: 'Usuário não encontrado'
      }
    });
  }

  if (!nome || !email) {
    return res.status(400).json({
      error: {
        message: 'Nome e e-mail são obrigatórios.'
      }
    });
  }

  usuarios[index] = {
    ...usuarios[index],
    nome,
    email
  };

  return res.status(200).json({
    data: usuarios[index]
  });
});

// DELETE - remover usuário
app.delete('/usuarios/:id', (req, res) => {
  const id = Number(req.params.id);

  const index = usuarios.findIndex(usuario => usuario.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: {
        message: 'Usuário não encontrado'
      }
    });
  }

  usuarios.splice(index, 1);

  return res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});