import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './styles/index.scss'
import App from './App.jsx'
import {QuizProvider} from "./features/quiz/QuizContext.jsx";
import {ThemeProvider} from "./context/ThemeContext.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <QuizProvider>
        <App/>
      </QuizProvider>
    </ThemeProvider>
  </StrictMode>,
)
