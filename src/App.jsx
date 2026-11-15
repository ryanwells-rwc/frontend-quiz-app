import './App.scss'
import {useQuiz} from "./features/quiz/useQuiz.js";

const App = () => {
  const { state } = useQuiz();

  return (
    <div className="app-container">
      <Header />
      <main>
        {state.status === 'idle' && <WelcomeScreen />}
        {state.status === 'active' && <QuizScreen />}
        {state.status === 'completed' && <ResultsScreen />}
      </main>
    </div>
  );
}

export default App