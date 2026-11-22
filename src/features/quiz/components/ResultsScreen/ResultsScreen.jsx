import './ResultsScreen.scss'
import {useQuiz} from '../../useQuiz.js'
import iconHtml from "../../../../assets/icons/icon-html.svg";
import iconCss from "../../../../assets/icons/icon-css.svg";
import iconJs from "../../../../assets/icons/icon-js.svg";
import iconAccessibility from "../../../../assets/icons/icon-accessibility.svg";

const SUBJECT_ICONS = {
  HTML: iconHtml,
  CSS: iconCss,
  JavaScript: iconJs,
  Accessibility: iconAccessibility,
};

const ResultsScreen = () => {
  const {state, derived, actions} = useQuiz()

  return (
    <section className="results-screen">
      <div className="results-screen__intro">
        <h1 className="results-screen__title">
          Quiz completed
          <span className="results-screen__title--bold">
            You scored...
          </span>
        </h1>
      </div>
      <div className="results-screen__body">
        <div className="results-screen__card">
          <div className="results-screen__badge">
            <div
              className={`results-screen__badge-icon results-screen__badge-icon--${state.selectedSubject?.title.toLowerCase()}`}>
              <img src={SUBJECT_ICONS[state.selectedSubject?.title]} alt=""/>
            </div>
            <span className="results-screen__badge-title">{state.selectedSubject?.title}</span>
          </div>
          <p className="results-screen__score">{state.score}</p>
          <p className="results-screen__total">out of {derived.totalQuestions}</p>
        </div>
        <button className="results-screen__btn" onClick={actions.resetQuiz}>
          Play Again
        </button>
      </div>
    </section>
  );
};

export default ResultsScreen;
