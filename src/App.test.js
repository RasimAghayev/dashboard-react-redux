import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';

test('renders the App root element', () => {
  expect(renderToStaticMarkup(<App />)).toBe('<div>App</div>');
});
