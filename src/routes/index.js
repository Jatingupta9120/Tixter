import Home from '../components/Home';
import Game from '../components/Game';
import Movie from '../components/Movie';
import MyWatchList from '../components/MyWatchList';
import Ticket from '../components/ticket';

const routes = [
  { path: '/', element: <Home /> },
  { path: '/game', element: <Game /> },
  { path: '/movie', element: <Movie /> },
  { path: '/watchlist', element: <MyWatchList /> },
  { path: '/ticket', element: <Ticket /> },
];

export default routes;
