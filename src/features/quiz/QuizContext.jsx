import {createContext, useReducer} from 'react';
import { quizReducer, INITIAL_STATE } from './quizReducer';

export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(quizReducer, INITIAL_STATE);

  const value = {
    state,
    derived: {},
    actions: {},
  };

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  );
}

export const QuizContext = createContext(null);