import { Suspense } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <>
      <ParticleBackground />
      <Suspense fallback={null}>
        <Dashboard />
      </Suspense>
    </>
  );
}

export default App
