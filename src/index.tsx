import { router } from 'app';
import 'app/styles/index.scss';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router';

ReactDOM.createRoot(document.getElementById('root')).render(
	<RouterProvider router={router} />
);
