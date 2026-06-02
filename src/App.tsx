import { Header } from './components/Header';
import { SwapCard } from './components/SwapCard';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={mainStyle}>
        <SwapCard />
      </main>
    </div>
  );
}

const mainStyle: React.CSSProperties = {
  flex: 1,
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'center',
  padding: '80px 16px 0',
};

export default App;
