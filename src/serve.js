import express from 'express';
import produtoRoutes from './routes/produto.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api/produto', produtoRoutes);


app.get('/', (req, res) => {
  res.send('Servidor rodando com sucesso!');
});

app.listen(PORT, () => {
  console.log(` Servidor rodando em http://localhost:${PORT}`);
});