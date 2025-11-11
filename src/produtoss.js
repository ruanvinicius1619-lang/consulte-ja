const produtos = [
  {
    codigoBarra: '7891000100103',
    nome: 'Coca-Cola 2L',
    imagem: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop',
    descricao: 'Refrigerante Coca-Cola 2 litros'
  },
  {
    codigoBarra: '7896009861234',
    nome: 'Arroz Tio João 1kg',
    imagem: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop',
    descricao: 'Arroz branco tipo 1 Tio João'
  },
  {
    codigoBarra: '000156',
    nome: 'Leite Integral Parmalat 1L',
    imagem: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop',
    descricao: 'Leite integral UHT Parmalat'
  },
  {
    codigoBarra: '7891000055000',
    nome: 'Pão de Forma Pullman 500g',
    imagem: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop',
    descricao: 'Pão de forma Pullman 500 gramas'
  },
  {
    codigoBarra: '7898229012345',
    nome: 'Café Pilão 500g',
    imagem: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop',
    descricao: 'Café torrado e moído Pilão tradicional'
  },
  {
    codigoBarra: '7896005030356',
    nome: 'Cream Crack',
    imagem: 'https://http2.mlstatic.com/D_NQ_NP_604685-MLU47590301337_092021-O.jpg',
    descricao: 'Biscoito Creme Crack'
  },
];

export const buscarProdutoPorCodigo = (codigoBarra) => {
  return produtos.find(produto => produto.codigoBarra === codigoBarra);
};

export default produtos;