export const SELECT_SUBJECT = 'SELECT_SUBJECT';
export const SELECT_ANSWER = 'SELECT_ANSWER';
export const SUBMIT_ANSWER = 'SUBMIT_ANSWER';
export const NEXT_QUESTION = 'NEXT_QUESTION';
export const RESET_QUIZ = 'RESET_QUIZ';

export const INITIAL_STATE = {
  status: 'idle',
  selectedSubject: null,
  currentQuestionIndex: 0,
  selectedAnswer: null,
  isSubmitted: false,
  score: 0,
  errorMessage: null,
};

export function quizReducer(state = INITIAL_STATE, action) {
  switch (action.type) {
    case SELECT_SUBJECT:
      return {
        ...state,
        status: 'active',
        selectedSubject: action.payload,
        currentQuestionIndex: 0,
        selectedAnswer: null,
        isSubmitted: false,
        score: 0,
        errorMessage: null,
      };
    case SELECT_ANSWER:
      if (state.isSubmitted) return state;
      return {
        ...state,
        selectedAnswer: action.payload,
        errorMessage: null,
      };
    case SUBMIT_ANSWER: {
      if (state.selectedAnswer === null) {
        return {
          ...state,
          isSubmitted: false,
          errorMessage: 'Please select an answer before submitting.',
        };
      }
      if (state.isSubmitted) return state;
      const currentQuestion = state.selectedSubject.questions[state.currentQuestionIndex];
      const isCorrect = state.selectedAnswer === currentQuestion.answer;
      return {
        ...state,
        isSubmitted: true,
        score: isCorrect ? state.score + 1 : state.score,
        errorMessage: null,
      };
    }
    case NEXT_QUESTION:
      if (state.currentQuestionIndex + 1 < state.selectedSubject.questions.length) {
        return {
          ...state,
          currentQuestionIndex: state.currentQuestionIndex + 1,
          selectedAnswer: null,
          isSubmitted: false,
          errorMessage: null,
        };
      }
      return {
        ...state,
        status: 'completed',
      }
    case RESET_QUIZ:
      return INITIAL_STATE;
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
}
