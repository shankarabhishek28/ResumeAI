import { RouterProvider } from 'react-router';
import { router } from './app.routes';
import { AuthProvider } from './services/auth.context';

function App() {

  return <AuthProvider>
    <RouterProvider router={router} />
  </AuthProvider>;
}

export default App;
