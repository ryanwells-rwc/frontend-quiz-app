import './QuizScreen.scss'
import {useQuiz} from "../../useQuiz.js";
import iconError from '../../../../assets/icons/icon-error.svg'
import iconCorrect from '../../../../assets/icons/icon-correct.svg'
import iconIncorrect from '../../../../assets/icons/icon-incorrect.svg'

const getOptionStatus = (option, selectedAnswer, correctAnswer, isSubmitted) => {
  if (!isSubmitted) {
    return option === selectedAnswer ? 'selected' : 'default';
  }

  if (option === correctAnswer) return 'correct';
  if (option === selectedAnswer) return 'incorrect';
  return 'default';
}

const QuizScreen = () => {
  const {state, derived, actions} = useQuiz();

  return (
    <section className="quiz-screen">
      <div className="quiz-screen__header">
        <p className="quiz-screen__question-number" aria-live="polite">
          Question {state.currentQuestionIndex + 1} of {derived.totalQuestions}
        </p>
        <h1 className="quiz-screen__question">
          {derived.currentQuestion?.question}
        </h1>
        <div
          className="quiz-screen__progress-bar"
          role="progressbar"
          aria-valuenow={state.currentQuestionIndex + 1}
          aria-valuemin={1}
          aria-valuemax={derived.totalQuestions}
          aria-label={`Question ${state.currentQuestionIndex + 1} of ${derived.totalQuestions}`}
        >
          <div
            className="quiz-screen__progress-fill"
            style={{width: `${derived.progressPercentage}%`}}
          />
        </div>
      </div>
      <div className="quiz-screen__form">
        <ul className="quiz-screen__options-list">
          {derived.currentQuestion?.options.map((option, index) => {
            const status = getOptionStatus(
              option,
              state.selectedAnswer,
              derived.currentQuestion?.answer,
              state.isSubmitted
            );
            return (
              <li className="quiz-screen__item" key={option}>
                <button type="button" className={`quiz-screen__option-btn quiz-screen__option-btn--${status}`}
                        onClick={() => actions.selectAnswer(option)} aria-pressed={state.selectedAnswer === option}>
                  <span className="quiz-screen__option-badge">{['A', 'B', 'C', 'D'][index]}</span> {option}
                  {status === 'correct' && (
                    <img src={iconCorrect} alt="Correct answer" className="quiz-screen__feedback-icon"/>
                  )}
                  {status === 'incorrect' && (
                    <img src={iconIncorrect} alt="Incorrect choice" className="quiz-screen__feedback-icon"/>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={!state.isSubmitted ? actions.submitAnswer : actions.nextQuestion}
                className="quiz-screen__submit-btn">
          {!state.isSubmitted ? 'Submit Answer' : (derived.isLastQuestion ? 'See Results' : 'Next Question')}
        </button>
        {state.errorMessage && (
          <div className="quiz-screen__error" role="alert">
            <img src={iconError} alt="" aria-hidden="true"/>
            <span>{state.errorMessage}</span>
          </div>
        )}
      </div>
    </section>
  );
};

export default QuizScreen;
