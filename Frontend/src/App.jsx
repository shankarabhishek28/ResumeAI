import { RouterProvider } from 'react-router';
import { router } from './app.routes';
import { AuthProvider } from './services/auth.context';
import { InterviewProvider } from './features/ai/interview/interview.context';

function App() {

  return <AuthProvider>
    <InterviewProvider>
      <RouterProvider router={router} />
    </InterviewProvider>
  </AuthProvider>;
}

export default App;
