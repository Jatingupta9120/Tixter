import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import routes from './routes';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState, useEffect } from 'react';
import Login from './components/Login';

function App() {
  const [jwtToken, setJwtToken] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('jwtToken') || '';
    setJwtToken(token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('jwtToken');
    setJwtToken('');
  };

  return (
    <Router>
      <div className="container-fluid min-vh-100 bg-light">
        {/* Header */}
        <div className="row bg-dark text-white p-3 align-items-center">
          <div className="col">
            <h1 className="m-0">🎬 Go, Watch a Movie!</h1>
          </div>
          <div className="col text-end">
            {!jwtToken ? (
              <Link to="/login">
                <button className="btn btn-outline-light bg-success">
                  Login
                </button>
              </Link>
            ) : (
              <button
                onClick={handleLogout}
                className="btn bg-danger btn-outline-light"
              >
                Logout
              </button>
            )}
          </div>
        </div>

        {/* Main layout */}
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-2 p-3 bg-white border-end min-vh-100">
            <nav>
              <div className="list-group">
                <Link to="/" className="list-group-item list-group-item-action">
                  🏠 Home
                </Link>
                <Link
                  to="/game"
                  className="list-group-item list-group-item-action"
                >
                  🎮 Game
                </Link>

                {jwtToken && (
                  <>
                    <Link
                      to="/ticket"
                      className="list-group-item list-group-item-action"
                    >
                      🎟️ Ticket
                    </Link>
                    <Link
                      to="/movie"
                      className="list-group-item list-group-item-action"
                    >
                      🎥 Movies
                    </Link>
                    <Link
                      to="/watchlist"
                      className="list-group-item list-group-item-action"
                    >
                      ⭐ My Watchlist
                    </Link>
                    <Link
                      to="/catalogue"
                      className="list-group-item list-group-item-action"
                    >
                      🛠️ Manage Catalogue
                    </Link>
                    <Link
                      to="/graphql"
                      className="list-group-item list-group-item-action"
                    >
                      🔗 GraphQL
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </div>

          {/* Main content */}
          <div className="col-md-10 p-4">
            <Routes>
              {routes.map((route, idx) => (
                <Route key={idx} path={route.path} element={route.element} />
              ))}
              <Route
                path="/login"
                element={<Login setJwtToken={setJwtToken} />}
              />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
