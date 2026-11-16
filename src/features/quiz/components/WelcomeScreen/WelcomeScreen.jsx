import './WelcomeScreen.scss'
import data from '/data.json'
import {useQuiz} from '../../useQuiz'
import iconHtml from '../../../../assets/icons/icon-html.svg';
import iconCss from '../../../../assets/icons/icon-css.svg';
import iconJs from '../../../../assets/icons/icon-js.svg';
import iconAccessibility from '../../../../assets/icons/icon-accessibility.svg';

const SUBJECT_ICONS = {
  HTML: iconHtml,
  CSS: iconCss,
  JavaScript: iconJs,
  Accessibility: iconAccessibility,
};

const WelcomeScreen = () => {
  const { actions } = useQuiz()

  return (
    <section className="welcome-screen">
      <div className="welcome-screen__intro">
        <h1 className="welcome-screen__title">
          Welcome to the <span className="welcome-screen__title--bold">Frontend Quiz!</span>
        </h1>
        <p className="welcome-screen__subtitle">Pick a subject to get started.</p>
      </div>

      <ul className="welcome-screen__list" role="list">
        {data.quizzes.map((quiz) => (
          <li key={quiz.title} className="welcome-screen__item">
            <button
              type="button"
              className="welcome-screen__btn"
              onClick={() => actions.selectSubject(quiz)}
            >
              <div className={`welcome-screen__icon welcome-screen__icon--${quiz.title.toLowerCase()}`}>
                <img src={SUBJECT_ICONS[quiz.title]} alt="" aria-hidden="true" />
              </div>
              <span className="welcome-screen__btn-text">{quiz.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default WelcomeScreen;