# Frontend Mentor - Frontend quiz app solution

This is a solution to the [Frontend quiz app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/frontend-quiz-app-BE7xkzXQnU). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- Select a quiz subject
- Select a single answer from each question from a choice of four
- See an error message when trying to submit an answer without making a selection
- See if they have made a correct or incorrect choice when they submit an answer
- Move on to the next question after seeing the question result
- See a completed state with the score after the final question
- Play again to choose another subject
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Navigate the entire app only using their keyboard
- **Bonus**: Change the app's theme between light and dark

### Screenshot

![](./screenshot.png)

### Links

- Solution URL: [GitHub](https://github.com/ryanwells-rwc/frontend-quiz-app)
- Live Site URL: [Vercel](https://frontend-quiz-app-kappa-five.vercel.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library

### What I learned

1. **State Machine Architecture with `useReducer` and Context**
<br><br>How to model 
   the application lifecycle 
   with explicit 
   statuses (`idle`, 
   `active`, and `completed`) instead of using multiple independent `useState` 
   hooks, which can lead to desynchronized state.<br><br>
    - **Predictable State Transitions:** I used a pure reducer function to 
      change state with action dispatches (`SELECT_SUBJECT`, `SELECT_ANSWER`, 
      `SUBMIT_ANSWER`, `NEXT_QUESTION`, and `RESET_QUIZ`).
    - **State Guarding:** I prevented invalid transitions like choosing another 
      option after submitting an answer inside the reducer to keep things 
      centralized.
    - **Derived State Separation:** I kept the raw state as small as possible 
      by calculating derived values (`currentQuestion`, `totalQuestions`, 
      `isLastQuestion`, and `progressPercentage`).
```js
// src/features/quiz/quizReducer.js
export const INITIAL_STATE = {
status: 'idle', // 'idle' | 'active' | 'completed'
selectedSubject: null,
currentQuestionIndex: 0,
selectedAnswer: null,
isSubmitted: false,
score: 0,
errorMessage: null,
};

export function quizReducer(state = INITIAL_STATE, action) {
switch (action.type) {
case SELECT_ANSWER:
// Guard: ignore selections if the question is already submitted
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
      return { ...state, status: 'completed' };

    case RESET_QUIZ:
      return INITIAL_STATE;

    default:
      throw new Error(`Unhandled action type: ${action.type}`);
}
}
```
```js
// src/features/quiz/QuizContext.jsx - Derived state calculation
const currentQuestion = state.selectedSubject?.questions[state.currentQuestionIndex] ?? null;
const totalQuestions = state.selectedSubject?.questions.length ?? 0;
const isLastQuestion = totalQuestions > 0 && state.currentQuestionIndex === totalQuestions - 1;
const progressPercentage = totalQuestions > 0 ? ((state.currentQuestionIndex + 1) / totalQuestions) * 100 : 0;
```

2. **Custom Hooks & Action Dispatch Abstraction**<br><br>
I learned how to use custom hooks and action dispatch abstraction in React to 
   manage state and actions in a more organized and reusable way. This approach 
   helps in keeping the codebase clean and maintainable.<br><br>
    - **Action Creators in Context:** Helper functions (`selectSubject`, 
      `submitAnswer`, `nextQuestion` and `resetQuiz`) make components clean and 
      self-documenting.
    - **Render Optimization with `useMemo`:** Wrapping context values and 
      action handlers in `useMemo` improves performance by avoiding unnecessary re-renders.
```jsx
// src/features/quiz/QuizContext.jsx
export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(quizReducer, INITIAL_STATE);

  const actions = useMemo(() => ({
    selectSubject: (subject) => dispatch({ type: SELECT_SUBJECT, payload: subject }),
    selectAnswer: (answer) => dispatch({ type: SELECT_ANSWER, payload: answer }),
    submitAnswer: () => dispatch({ type: SUBMIT_ANSWER }),
    nextQuestion: () => dispatch({ type: NEXT_QUESTION }),
    resetQuiz: () => dispatch({ type: RESET_QUIZ }),
  }), []);

  const value = useMemo(() => ({
    state,
    derived: { currentQuestion, totalQuestions, isLastQuestion, progressPercentage },
    actions,
  }), [state, currentQuestion, totalQuestions, isLastQuestion, progressPercentage, actions]);

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}
```

3. **Resilient Theming with CSS Custom Properties and `localStorage`**<br><br>
I learned to create a flicker-free theme switcher by coordinating browser APIs, 
   persistent storage, React state and CSS.<br><br>
    - **Hierarchical Theme Resolution:** Cascading priority from user storage 
      to OS settings ensures the app respects user preferences.
        1. `localStorage` saves the selection
        2. OS preferences are acknowledged by `window.matchMedia('(prefers-color-scheme: dark)')`
        3. By default the app falls back to the light theme
    - **Decoupled DOM Theming:** Setting a `data-theme` attribute on 
      `document.documentElement` allows CSS custom properties to switch 
      dynamically without re-rendering the entire component tree.
    - **Hybrid SCSS Tokens & CSS Variables:** I used SCSS variables to set 
      things like breakpoints and color constants, while using CSS custom 
      properties to handle dynamic runtime theme values.
    - **Responsive Theme-Aware Background SVGs:** Using CSS custom properties for responsive background images allows breakpoint media queries and theme changes to swap background SVGs purely through CSS.
```jsx
// src/context/ThemeContext.jsx
const getInitialTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
```
```scss
// src/styles/_theme.scss
:root {
  --color-bg-body: #{$grey-50};
  --color-card-bg: #{$white};
  --color-text-primary: #{$blue-900};
  --color-text-secondary: #{$grey-500};
  --shadow-card: 0px 16px 40px 0px rgba(143, 160, 193, 0.14);

  --bg-pattern: url('../assets/icons/pattern-background-mobile-light.svg');
  @media (min-width: $breakpoint-tablet) {
    --bg-pattern: url('../assets/icons/pattern-background-tablet-light.svg');
  }
  @media (min-width: $breakpoint-desktop) {
    --bg-pattern: url('../assets/icons/pattern-background-desktop-light.svg');
  }
}

[data-theme='dark'] {
  --color-bg-body: #{$blue-900};
  --color-card-bg: #{$blue-850};
  --color-text-primary: #{$white};
  --color-text-secondary: #{$blue-300};
  --shadow-card: 0px 16px 40px 0px rgba(49, 62, 81, 0.14);

  --bg-pattern: url('../assets/icons/pattern-background-mobile-dark.svg');
  @media (min-width: $breakpoint-tablet) {
    --bg-pattern: url('../assets/icons/pattern-background-tablet-dark.svg');
  }
  @media (min-width: $breakpoint-desktop) {
    --bg-pattern: url('../assets/icons/pattern-background-desktop-dark.svg');
  }
}
```

4. **Comprehensive Web Accessibility (WCAG & ARIA**<br><br>
Of course no app would be complete without accessibility features that allow 
   screen readers and keyboard users to navigate properly.<br><br>
    - **Accessible Dynamic Progress Bars:** Using `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-label` allows assistive technologies to announce accurate progress.
    - **Live Regions for Screen Readers:** Using `aria-live="polite"` on the question counter (`Question 1 of 10`) ensures screen readers announce the next question when the index advances.
    - **Dynamic Alerts:** Utilizing `role="alert"` for submission validation errors immediately notifies assistive technologies when an error occurs.
    - **Button Selection States:** Using `aria-pressed={state.selectedAnswer === option}` communicates whether an option button is currently selected.
    - **Switch Role:** Enhancing standard checkbox inputs with `role="switch"` and `aria-label` to meet the ARIA Switch Pattern for dark mode toggles.
    - **Decorative vs. Informational Assets:** Applying `aria-hidden="true"` on purely visual decorative icons (like subject badges and toggle sun/moon icons) while providing meaningful `alt` labels for state indicators (e.g., `"Correct answer"` and `"Incorrect choice"`).
```jsx
// src/features/quiz/components/QuizScreen/QuizScreen.jsx
<p className="quiz-screen__question-number" aria-live="polite">
  Question {state.currentQuestionIndex + 1} of {derived.totalQuestions}
</p>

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
    style={{ width: `${derived.progressPercentage}%` }}
  />
</div>

<button
  type="button"
  className={`quiz-screen__option-btn quiz-screen__option-btn--${status}`}
  onClick={() => actions.selectAnswer(option)}
  aria-pressed={state.selectedAnswer === option}
>
  <span className="quiz-screen__option-badge">{['A', 'B', 'C', 'D'][index]}</span>
  {option}
  {status === 'correct' && (
    <img src={iconCorrect} alt="Correct answer" className="quiz-screen__feedback-icon" />
  )}
  {status === 'incorrect' && (
    <img src={iconIncorrect} alt="Incorrect choice" className="quiz-screen__feedback-icon" />
  )}
</button>

{state.errorMessage && (
  <div className="quiz-screen__error" role="alert">
    <img src={iconError} alt="" aria-hidden="true" />
    <span>{state.errorMessage}</span>
  </div>
)}
```

5. **BEM Naming Conventions and Keyboard Focus Management**<br><br>
Making use of BEM conventions helps to avoid naming collisions in SCSS 
   throughout the app.<br><br>
    - **BEM (Block Element Modifier) Pattern:** Structuring classes with BEM (`.quiz-screen__option-btn--selected`, `.quiz-screen__option-btn--correct`, `.quiz-screen__option-btn--incorrect`) provides high clarity, low specificity collisions, and clear visual state mappings.
    - **Keyboard Focus Management:** Styling `:focus-visible` ensures distinct focus outlines for keyboard navigation without showing unwanted outlines during mouse clicks.
```scss
// src/features/quiz/components/QuizScreen/QuizScreen.scss
.quiz-screen__option-btn {
  width: 100%;
  display: flex;
  align-items: center;
  background-color: var(--color-card-bg);
  box-shadow: var(--shadow-card);
  border: 3px solid transparent;
  border-radius: $size-150;
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid var(--color-purple);
    outline-offset: 2px;
  }

  &--selected {
    border-color: var(--color-purple);
    .quiz-screen__option-badge {
      background-color: var(--color-purple);
      color: $white;
    }
  }

  &--correct {
    border-color: var(--color-success);
    .quiz-screen__option-badge {
      background-color: var(--color-success);
      color: $white;
    }
  }

  &--incorrect {
    border-color: var(--color-error);
    .quiz-screen__option-badge {
      background-color: var(--color-error);
      color: $white;
    }
  }
}
```

6. **Declarative Screen Routing & Feature-Based Organization**<br><br>
Rather than bring in React Router I decided to implement declarative 
   status-based rendering.<br><br>
    - **Feature-Driven Directory Structure:** Organizing files by domain feature (`src/features/quiz/`) alongside domain-specific components, reducers, and hooks makes the codebase intuitive and easy to scale.
    - **Declarative Screen Switching:** Conditional rendering in `App.jsx` based on the state machine status simplifies view transitions without URL management overhead.
```jsx
// src/App.jsx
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
};
```
### Continued development

In the future I plan to continue using contexts and reducers, eventually moving 
on to Redux Toolkit for more complex state management scenarios. I found that 
setting up the application logic first was a little foreign to me, as I 
couldn't see immediately how things were rendering out, but once I started to 
build the components I found that having the logic present was very useful, and 
so I plan to continue to develop in this manner.

### AI Collaboration

I used Junie, the WebStorm AI assistant, to help me with the initial setup of 
the application logic and state management. It served as a teaching aid that 
helped me work through concepts that I wasn't very experienced in. 

It also was very good at mapping out all of the tasks needed to complete the 
project, and served to remind me of the steps I needed to take to complete the 
project. 

## Author

- Website - [Ryan Wells](https://ryanwells.io)
- Frontend Mentor - 
  [@ryanwells-rwc](https://www.frontendmentor.io/profile/ryanwells-rwc)