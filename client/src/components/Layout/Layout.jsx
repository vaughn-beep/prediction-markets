import { Link, useLocation } from 'react-router-dom';

function Layout({ children }) {
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/markets', label: 'Markets' },
    { path: '/news', label: 'News' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm border-b">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="text-xl font-bold text-primary-600">
                PredictHub
              </Link>
              <div className="ml-10 flex space-x-8">
                {navLinks.map(link => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                      location.pathname === link.path
                        ? 'border-primary-500 text-gray-900'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-gray-500">
                Real-time prediction market data
              </span>
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">About</h3>
              <p className="mt-2 text-sm text-gray-600">
                PredictHub aggregates real-time data from leading prediction markets
                including Polymarket and Kalshi.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900">Data Sources</h3>
              <ul className="mt-2 space-y-2">
                <li>
                  <a href="https://polymarket.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-primary-600">
                    Polymarket
                  </a>
                </li>
                <li>
                  <a href="https://kalshi.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-primary-600">
                    Kalshi
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900">Disclaimer</h3>
              <p className="mt-2 text-sm text-gray-600">
                This site is for informational purposes only. Not financial advice.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} PredictHub. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
