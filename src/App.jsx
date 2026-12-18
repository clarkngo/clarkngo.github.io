import { createHashRouter, RouterProvider } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Professional from './pages/Professional';
import Proposal from './pages/Proposal';
import Volunteer from './pages/Volunteer';
import Workshops from './pages/Workshops';
import Profile from './pages/Profile';
import Mentor from './pages/Mentor';
import MapPage from './pages/Map';
import Journey from './pages/Journey';

const BlogsRedirect = () => {
  useEffect(() => {
    window.location.href = 'https://clarkngo.github.io/blogs';
  }, []);
  return null;
};


const NotesRedirect = () => {
  useEffect(() => {
    window.location.href = 'https://clarkngo.github.io/my-learning-notes/';
  }, []);
  return null;
};

const ResearchRedirect = () => {
  useEffect(() => {
    window.location.href = 'https://clarkngo.github.io/research';
  }, []);
  return null;
};

const CoursesRedirect = () => {
  useEffect(() => {
    window.location.href = 'https://clarkngo.github.io/courses/';
  }, []);
  return null;
};

const MaritimeRedirect = () => {
  useEffect(() => {
    window.location.href = 'https://clarkngo.github.io/maritime/';
  }, []);
  return null;
};

const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'professional', element: <Professional /> },
      { path: 'profile', element: <Profile /> },
      { path: 'blogs', element: <BlogsRedirect /> },
      { path: 'courses', element: <CoursesRedirect /> },
      { path: 'research', element: <ResearchRedirect /> },
      { path: 'mentor', element: <Mentor /> },
      { path: 'proposal', element: <Proposal /> },
      { path: 'volunteer', element: <Volunteer /> },
      { path: 'workshops', element: <Workshops /> },
      { path: 'map', element: <MapPage /> },
      { path: 'journey', element: <Journey /> },
      { path: 'notes', element: <NotesRedirect /> },
      { path: 'maritime', element: <MaritimeRedirect /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;