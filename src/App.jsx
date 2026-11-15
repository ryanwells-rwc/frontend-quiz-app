import './App.scss'
import {useQuiz} from "./features/quiz/useQuiz.js";
import Header from "./components/Header.jsx";
import WelcomeScreen from "./features/quiz/components/WelcomeScreen/WelcomeScreen.jsx";
import QuizScreen from "./features/quiz/components/QuizScreen/QuizScreen.jsx";
import ResultsScreen from "./features/quiz/components/ResultsScreen/ResultsScreen.jsx";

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