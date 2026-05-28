import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
// ЗАЧЕМ ЭТО: Импортируем наш созданный провайдер, чтобы подключить контекст
import { TodoProvider } from './context/TodoContext.tsx' 

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TodoProvider>
      <App />
    </TodoProvider>
  </StrictMode>,
)
