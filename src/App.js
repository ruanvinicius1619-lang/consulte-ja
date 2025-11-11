import Leitorbarra from './leitor.jsx';
import imagendefundo from './imagendefundo.jpg';
import './App.css';

function App() {
const estilo = {
  backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${imagendefundo})`,
  backgroundSize: 'cover',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
  minHeight: '100vh',
  width: '100vw',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white'

  };

  return (
    <div style={estilo}>
      <header>
        <Leitorbarra />
      </header>
      </div>
  );
}

export default App;
