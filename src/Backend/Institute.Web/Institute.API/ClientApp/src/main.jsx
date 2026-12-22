
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { CacheProvider } from '@emotion/react';
import CssBaseline from '@mui/material/CssBaseline';
import { ClerkProvider } from '@clerk/clerk-react';

import theme, { cacheRtl } from './theme/theme.js';
import './index.css';
import './i18n/index.js';

import App from './App.jsx';
import ErrorBoundary from './pages/ErrorBoundary.jsx';

const LOCAL_FALLBACK_KEY =
    'pk_test_bWlnaHR5LWJhc2lsaXNrLTExLmNsZXJrLmFjY291bnRzLmRldiQ';

const IS_LOCALHOST = [
    'localhost',
    '127.0.0.1',
    '[::1]'
].includes(window.location.hostname);

function revealApp() {
    document.documentElement.classList.remove('js-loading');
}

async function fetchKeyFromBackend() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);

    try {
        const response = await fetch('/api/config', {
            cache: 'no-store',
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error(`Config API failed: ${response.status}`);
        }

        const data = await response.json();
        const key = data.clerkPublishableKey;

        if (!key || !key.startsWith('pk_')) {
            throw new Error('Invalid Clerk Publishable Key');
        }

        return key;
    } finally {
        clearTimeout(timer);
    }
}

async function loadPublishableKey() {
    try {
        return await fetchKeyFromBackend();
    } catch (error) {
        console.error('Failed to load Clerk configuration:', error);

        if (IS_LOCALHOST) {
            return LOCAL_FALLBACK_KEY;
        }

        throw error;
    }
}

function StartupError() {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Arial, sans-serif',
            textAlign: 'center',
            padding: 24,
            direction: 'rtl'
        }}>
            <h2>حدث خطأ أثناء تشغيل الموقع</h2>
            <p>تعذر تحميل إعدادات الموقع.</p>
            <button
                onClick={() => window.location.reload()}
                style={{
                    padding: '12px 24px',
                    background: '#0865a8',
                    color: '#fff',
                    border: 0,
                    borderRadius: 6,
                    cursor: 'pointer'
                }}
            >
                إعادة المحاولة
            </button>
        </div>
    );
}

async function start() {
    const container = document.getElementById('root');

    if (!container) {
        revealApp();
        return;
    }

    const root = ReactDOM.createRoot(container);

    try {
        const publishableKey = await loadPublishableKey();

        root.render(
            <ClerkProvider publishableKey={publishableKey}>
                <CacheProvider value={cacheRtl}>
                    <ThemeProvider theme={theme}>
                        <CssBaseline />
                        <BrowserRouter>
                            <div dir="rtl">
                                <ErrorBoundary>
                                    <App />
                                </ErrorBoundary>
                            </div>
                        </BrowserRouter>
                    </ThemeProvider>
                </CacheProvider>
            </ClerkProvider>
        );

        requestAnimationFrame(() => {
            requestAnimationFrame(revealApp);
        });

    } catch (error) {
        console.error('Application startup failed:', error);
        root.render(<StartupError />);
        revealApp();
    }
}

start();
