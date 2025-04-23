import { createBrowserRouter } from 'react-router-dom';
// import App from '../App';
import Home from '../Pages/Home';
import Contact from '../Pages/Contact';
import Bookings from '../Pages/Bookings';
import Blogs from '../Pages/Blogs';
import Error from '../Pages/Error';
import MainLayout from '../Layouts/MainLayout';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout/>,
    children: [
      { path: '/',
        element: <Home />,
        loader: () => fetch("Doctors.json"),
        handle: { showFooter: true }  },
      { path: '/bookings', 
        element: <Bookings/>,
        handle: { showFooter: true }  },
      { path: '/blogs', 
        element: <Blogs/>,
        handle: { showFooter: true }  },
      { path: '/contact', 
        element: <Contact /> ,
        handle: { showFooter: true } },
        {
          path: '*',
          element: <Error/>,
          handle: { showFooter: false }
        },
    ]
  }
 
]);
export default router;