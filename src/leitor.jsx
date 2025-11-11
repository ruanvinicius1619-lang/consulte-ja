import React, { useState } from 'react';
import BarcodeReader from 'react-barcode-reader';
import { buscarProdutoPorCodigo } from './produtoss';



function App() {
    const [resultado, setResultado] = useState('Nemhum codigo ainda');
    const [erro, setErro] = useState('');
    const [produto, setProduto] = useState(null);
    const [codigoManual, setCodigoManual] = useState('');

    const handleScan = (data) => {
        if (data) {
            setResultado(data);
            const produtoEncontrado = buscarProdutoPorCodigo(data);
            setProduto(produtoEncontrado);
    }
    };

    const handlerror = (err) => {
        setErro(err.message);
    };

    const handleBuscaManual = (e) => {
        e.preventDefault();
        if (codigoManual.trim()) {
            setResultado(codigoManual);
            const produtoEncontrado = buscarProdutoPorCodigo(codigoManual);
            setProduto(produtoEncontrado);
            setCodigoManual('');
        }
    };

    return (
    <div className="App">
        <header className="App-header">
            <h1> Leitor de Código de Barras</h1>

            {/* Barra de Pesquisa */}
            <div className="search-container">
                <form onSubmit={handleBuscaManual} className="search-form">
                    <input 
                        type="text" 
                        className="search-input"
                        placeholder="Digite o código de barras..."
                        value={codigoManual}
                        onChange={(e) => setCodigoManual(e.target.value)}
                        autoFocus
                    />
                    <button type="submit" className="search-button">
                        Buscar
                    </button>
                </form>
            </div>

            {/* Leitor Automático */}
            <BarcodeReader
                onError={handlerror}
                onScan={handleScan}
            />

            {/* Resultado de Leitura */}
            {resultado !== 'Nemhum codigo ainda' && (
                <div className="reading-result">
                    Código: <strong>{resultado}</strong>
                </div>
            )}

            {/* Produto Encontrado */}
            {produto ? (
                <div className="product-card">
                    <h3>✓ Produto Encontrado!</h3>
                    <img 
                        src={produto.imagem} 
                        alt={produto.nome}
                    />
                    <h4>{produto.nome}</h4>
                    <p>{produto.descricao}</p>
                </div>
            ) : resultado !== 'Nemhum codigo ainda' ? (
                <div className="product-not-found">
                     Produto não encontrado na base de dados
                </div>
            ) : null}

            {/* Mensagem de Erro */}
            {erro && <p className="error-message"> Erro: {erro}</p>}    
        </header>
    </div>
    );
}

export default App;