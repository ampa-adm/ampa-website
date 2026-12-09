import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from 'styled-components';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { GlobalStyle } from './GlobalStyle.jsx';
import { theme } from './Theme.jsx';
import { Home, ErrorPage } from './routes';
import { QRCode, Legal } from './pages';
import App from './App.jsx';

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <Home /> },
            { path: 'privacidade', element: <Legal kind="privacidade" /> },
            { path: 'termos', element: <Legal kind="termos" /> },
            { path: 'qrcode', element: <QRCode /> },
        ],
    },
]);

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ThemeProvider theme={theme}>
            <GlobalStyle />
            <RouterProvider router={router} />
        </ThemeProvider>
    </StrictMode>,
);
