// Basic mocks for react-router-dom to ease unit tests in this environment
import '@testing-library/jest-dom'

jest.mock('react-router-dom', () => {
  const React = require('react')
  return {
    BrowserRouter: ({ children }) => React.createElement(React.Fragment, null, children),
    Link: ({ children }) => React.createElement('a', null, children),
    useNavigate: () => (() => {}),
  }
})
