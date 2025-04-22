import { Outlet, Link, useMatches } from 'react-router-dom';

const App = () => {
  const matches = useMatches();
  const current = matches[matches.length - 1];
  const showFooter = current?.handle?.showFooter ?? true;
  return (
    <div>
      <h1 className="text-2xl font-bold">Navbar</h1>
      <Outlet />
      {showFooter && "footer"}
    </div>
  );
};

export default App;
