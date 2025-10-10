import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import routes from "./routes";
import "bootstrap/dist/css/bootstrap.min.css"; 

function App() {
  return (
    <Router>
      <div className="container-fluid min-vh-100 bg-light">
        <div className="row bg-dark text-white p-3 align-items-center">
          <div className="col">
            <h1 className="m-0">🎬 Go, Watch a Movie!</h1>
          </div>
          <div className="col text-end">
            <button className="btn btn-outline-light">Login</button>
          </div>
        </div>

        <div className="row">
          <div className="col-md-2 p-3 bg-white border-end min-vh-100">
            <nav>
              <div className="list-group">
                <Link to="/" className="list-group-item list-group-item-action">🏠 Home</Link>
                <Link to="/game" className="list-group-item list-group-item-action">🎮 Game</Link>
                <Link to="/ticket" className="list-group-item list-group-item-action">🎟️ Ticket</Link>
                <Link to="/movie" className="list-group-item list-group-item-action">🎥 Movies</Link>
                <Link to="/watchlist" className="list-group-item list-group-item-action">⭐ My Watchlist</Link>
                <Link to="/watchlist" className="list-group-item list-group-item-action">⭐ Manage Catalouge</Link>
                <Link to="/watchlist" className="list-group-item list-group-item-action">⭐ GraphQL</Link>
              </div>
            </nav>
          </div>

          <div className="col-md-10 p-4">
            <Routes>
              {routes.map((route, idx) => (
                <Route key={idx} path={route.path} element={route.element} />
              ))}
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
