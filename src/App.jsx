import { Outlet, Link, useMatches } from 'react-router-dom';
import Navbar from './Components/Navbar';

const App = () => {
  const matches = useMatches();
  const current = matches[matches.length - 1];
  const showFooter = current?.handle?.showFooter ?? true;
  return (
    <div>
      <Navbar/>
      <Outlet />
      {showFooter && "footer"}
    </div>
  );
};

export default App;
