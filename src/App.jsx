import { useState } from 'react';
import Header from './components/Header';
import Section from './components/Section';

function App() {
  const [font, setFont] = useState('sans');

  return (
    <>
      <Header font={font} setFont={setFont} />

      <main>
        <Section font={font} setFont={setFont} />
      </main>
    </>
  );
}

export default App;
