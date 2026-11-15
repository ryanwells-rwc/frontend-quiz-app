import './Header.scss'
import {useTheme} from '../context/useTheme'
import {useQuiz} from "../features/quiz/useQuiz"
import iconSunDark from '../assets/icons/icon-sun-dark.svg'
import iconSunLight from '../assets/icons/icon-sun-light.svg'
import iconMoonDark from '../assets/icons/icon-moon-dark.svg'
import iconMoonLight from '../assets/icons/icon-moon-light.svg'
import iconHtml from '../assets/icons/icon-html.svg';
import iconCss from '../assets/icons/icon-css.svg';
import iconJs from '../assets/icons/icon-js.svg';
import iconAccessibility from '../assets/icons/icon-accessibility.svg';

const SUBJECT_ICONS = {
  HTML: iconHtml,
  CSS: iconCss,
  JavaScript: iconJs,
  Accessibility: iconAccessibility,
};

const Header = () => {
  const {theme, toggleTheme} = useTheme()
  const {state} = useQuiz()

  return (
    <header>
      {state.selectedSubject ? (
        <div className="header__subject">
          <div className={`header__subject-icon header__subject-icon--${state.selectedSubject.title.toLowerCase()}`}>
            <img src={SUBJECT_ICONS[state.selectedSubject.title]} aria-hidden="true" alt=""/>
          </div>
          <span className="header__subject-title">{state.selectedSubject.title}</span>
        </div>
      ) : (
        <div className="header__subject-placeholder" aria-hidden="true"/>
      )}
      <div className="header__theme-switcher">
        <img src={theme === 'dark' ? iconSunLight : iconSunDark} aria-hidden="true" alt=""/>
        <label className="header__theme-toggle">
          <input
            type="checkbox"
            role="switch"
            checked={theme === 'dark'}
            onChange={toggleTheme}
            aria-label="Toggle dark mode"
            className="header__theme-input"
          />
          <span className="header__theme-slider" aria-hidden="true"></span>
        </label>
        <img src={theme === 'dark' ? iconMoonLight : iconMoonDark} aria-hidden="true" alt=""/>
      </div>
    </header>
  );
}

export default Header;