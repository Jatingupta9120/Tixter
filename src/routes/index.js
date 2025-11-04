import Home from '../components/Home';
import Game from '../components/Game';
import Movie from '../components/Movie';
import MovieDetail from '../components/MovieDetail';
import MyWatchList from '../components/MyWatchList';
import Ticket from '../components/Ticket';
import Login from '../components/Login';

const routes = [
  { path: '/', element: <Home /> },
  { path: '/game', element: <Game /> },
  { path: '/movie', element: <Movie /> },
  { path: '/movie/:id', element: <MovieDetail /> },
  { path: '/watchlist', element: <MyWatchList /> },
  { path: '/ticket', element: <Ticket /> },
];

export default routes;
