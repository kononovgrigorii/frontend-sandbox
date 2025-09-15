import { AboutPage } from 'pages/about';
import { MainPage } from 'pages/main';
import { Suspense } from 'react';
import { createBrowserRouter } from 'react-router';
import { ThemeProvider } from 'shared/lib/theme';
import { Layout } from 'widgets/layout';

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
						<MainPage />
					</Suspense>
				),
			},
			{
				path: '/about',
				element: (
					<Suspense fallback={<div>Loading...</div>}>
						<AboutPage />
					</Suspense>
				),
			},
		],
	},
]);
