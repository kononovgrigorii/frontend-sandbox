import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router';
import { router } from './routes';
import './styles/index.scss';

ReactDOM.createRoot(document.getElementById('root')).render(
	<RouterProvider router={router} />
);
