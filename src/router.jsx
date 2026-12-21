import { createBrowserRouter } from 'react-router';
import Layout from './pages/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Characters from './pages/Characters';
import CharacterDetails from './pages/CharacterDetails';
import NotFound from './pages/NotFound';

// הגדרת עץ הניווט כאובייקט
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'about',
        element: <About />
      },
      {
        path: 'characters',
        element: <Characters />
      },
      {
        path: 'characters/:id', 
        element: <CharacterDetails />
      },
      {
        path: '*',
        element: <NotFound />
      }
    ]
  }
]);