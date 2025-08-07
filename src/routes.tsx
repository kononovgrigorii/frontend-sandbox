import { Suspense } from 'react';
import { createBrowserRouter } from 'react-router';
import { Layout } from './layout/Layout';
import { AboutPageAsync } from './pages/about/AboutPage.async';
import { MainPageAsync } from './pages/main/MainPage.async';
import { ThemeProvider } from './theme/ThemeProvider';

export const router = createBrowserRouter([
	{
		path: '/',
		element: (
			<ThemeProvider>
				<Layout />
			</ThemeProvider>
		),
		children: [
			{
				index: true,
				element: (
					<Suspense fallback={<div>Loading...</div>}>
						<MainPageAsync />
					</Suspense>
				),
			},
			{
				path: '/about',
				element: (
					<Suspense fallback={<div>Loading...</div>}>
						<AboutPageAsync />
					</Suspense>
				),
			},
		],
	},
]);
