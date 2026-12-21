import { RouterProvider } from 'react-router';
import { router } from './router';
import StarWarsProvider from './context/StarWarsContext';

export default function App() {
  return (
    <StarWarsProvider>
      <RouterProvider router={router} />
    </StarWarsProvider>
  )
}
