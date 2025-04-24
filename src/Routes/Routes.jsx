import { createBrowserRouter } from 'react-router-dom';
// import App from '../App';
import Home from '../Pages/Home';
import Contact from '../Pages/Contact';
import Bookings from '../Pages/Bookings';
import Blogs from '../Pages/Blogs';
import Error from '../Pages/Error';
import MainLayout from '../Layouts/MainLayout';
import DoctorDetails from '../Pages/DoctorDetails';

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
        handle: { showFooter: false } },
        {
          path: '/doctor/:id',
          element: <DoctorDetails />,
          loader: async ({ params }) => {
            const response = await fetch('/Doctors.json');
            const data = await response.json();
             return  data.find(doctor => doctor.id === parseInt(params.id));
          },
          handle: { showFooter: true }
        },
        {
          path: '/bookings',
          element: <Bookings/>,
          handle: { showFooter: true }
        },
        {
          path: '*',
          element: <Error/>,
          handle: { showFooter: false }
        },
    ]
  }
 
]);
export default router;