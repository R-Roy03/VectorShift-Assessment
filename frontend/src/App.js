import { useState, useEffect } from 'react';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { CustomCursor } from './CustomCursor';

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="app-container">
      <CustomCursor />
      <PipelineToolbar theme={theme} onToggleTheme={toggleTheme} />
      <div className="app-main">
        <PipelineUI />
      </div>
      <SubmitButton />
    </div>
  );
}

export default App;
