import {createContext, useMemo, useReducer} from 'react';
import {
  quizReducer,
  INITIAL_STATE,
  SELECT_SUBJECT,
  SELECT_ANSWER,
  SUBMIT_ANSWER,
  NEXT_QUESTION,
  RESET_QUIZ
} from './quizReducer';

export const QuizContext = createContext(null);

export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(quizReducer, INITIAL_STATE);

  const actions = useMemo(() => ({
    selectSubject: (subject) => dispatch({ type: SELECT_SUBJECT, payload: subject }),
    selectAnswer: (answer) => dispatch({ type: SELECT_ANSWER, payload: answer }),
    submitAnswer: () => dispatch({ type: SUBMIT_ANSWER }),
    nextQuestion: () => dispatch({ type: NEXT_QUESTION }),
    resetQuiz: () => dispatch({ type: RESET_QUIZ }),
  }), []);

  const currentQuestion = state.selectedSubject?.questions[state.currentQuestionIndex] ?? null;
  const totalQuestions = state.selectedSubject?.questions.length ?? 0;
  const isLastQuestion = totalQuestions > 0 && state.currentQuestionIndex === totalQuestions - 1;
  const progressPercentage = totalQuestions > 0 ? ((state.currentQuestionIndex + 1) / totalQuestions) * 100 : 0;

  const value = useMemo(() => ({
    state,
    derived: {
      currentQuestion,
      totalQuestions,
      isLastQuestion,
      progressPercentage,
    },
    actions,
  }), [state, currentQuestion, totalQuestions, isLastQuestion, progressPercentage, actions]);

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
}