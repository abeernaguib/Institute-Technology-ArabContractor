
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import prerender from '@prerenderer/rollup-plugin';
import PuppeteerRenderer from '@prerenderer/renderer-puppeteer';

// ============================================================
// CONFIGURATION
// ============================================================

const API = 'https://icemt.arabcont.com/api';

const MAX_NEWS = 200;
const API_TIMEOUT = 15000;
const PRERENDER_DELAY = 7000;

const STATIC_ROUTES = [
    '/',
    '/overview',
    '/mission',
    '/news',
    '/library',
    '/customers',
    '/certifications',
    '/team',
    '/instructors',
    '/future-leaders',
    '/protocols',
    '/contact',
    '/gallery',
    '/vocational-training',
    '/gesr-el-suez',
    '/shobra',
    '/online-training',
    '/Technical_Schools',
    '/technical-education',
    '/training-methods',
    '/onsite-training',
    '/cea-program',
    '/tests',
    '/pmi',
];

const EDGE_PATH =
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

// ============================================================
// API HELPERS
// ============================================================

async function getJson(url) {
    const controller = new AbortController();

    const timer = setTimeout(
        () => controller.abort(),
        API_TIMEOUT
    );

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                Accept: 'application/json',
            },
            signal: controller.signal,
        });

        if (!response.ok) {
            console.error(
                `[Prerender API] HTTP ${response.status}: ${url}`
            );

            return null;
        }

        return await response.json();

    } catch (error) {
        console.error(
            `[Prerender API] Request failed: ${url}`,
            error.message
        );

        return null;

    } finally {
        clearTimeout(timer);
    }
}

// Extract arrays from common API response formats
function extractArray(response) {
    if (Array.isArray(response)) {
        return response;
    }

    if (!response || typeof response !== 'object') {
        return [];
    }

    const candidates = [
        response.data,
        response.Data,
        response.items,
        response.Items,
        response.$values,
    ];

    for (const candidate of candidates) {
        if (Array.isArray(candidate)) {
            return candidate;
        }
    }

    return [];
}

// Get a property supporting common C# JSON naming conventions
function getField(object, ...names) {
    if (!object || typeof object !== 'object') {
        return undefined;
    }

    for (const name of names) {
        if (object[name] !== undefined && object[name] !== null) {
            return object[name];
        }
    }

    return undefined;
}

// ============================================================
// BATCH PROCESSING
// ============================================================

async function mapInBatches(items, size, fn) {
    const results = [];

    for (let i = 0; i < items.length; i += size) {
        const batch = items.slice(i, i + size);

        const batchResults = await Promise.all(
            batch.map(fn)
        );

        results.push(...batchResults);
    }

    return results;
}

// ============================================================
// CATEGORY SLUG COLLECTION
// ============================================================

function collectSlugs(nodes, set) {
    if (!Array.isArray(nodes)) {
        return;
    }

    for (const node of nodes) {
        const slug = getField(node, 'slug', 'Slug');

        if (slug && typeof slug === 'string') {
            set.add(slug);
        }

        const children = getField(
            node,
            'children',
            'Children'
        );

        if (Array.isArray(children)) {
            collectSlugs(children, set);
        }
    }
}

// ============================================================
// PROGRAM AND COURSE ROUTES
// ============================================================

async function getCategoryAndCourseRoutes() {
    console.log('[Prerender] Fetching categories...');

    const tree = await getJson(
        `${API}/Categories/tree`
    );

    const slugs = new Set();

    let roots = extractArray(tree);

    if (roots.length === 0 && tree && typeof tree === 'object') {
        const children = getField(
            tree,
            'children',
            'Children'
        );

        if (Array.isArray(children)) {
            roots = children;
        }
    }

    // The API tree contains a root category.
    // Collect its descendants, excluding the root itself.
    for (const root of roots) {
        const children = getField(
            root,
            'children',
            'Children'
        );

        if (Array.isArray(children)) {
            collectSlugs(children, slugs);
        } else {
            collectSlugs([root], slugs);
        }
    }

    console.log(
        `[Prerender] Found ${slugs.size} category slugs`
    );

    const programRoutes = [];
    const courseSlugs = new Set();

    await mapInBatches(
        [...slugs],
        5,
        async (slug) => {
            const endpoint =
                `${API}/course/programs/` +
                `${encodeURIComponent(slug)}/courses`;

            const response = await getJson(endpoint);

            if (!response) {
                return;
            }

            // Accept either an array or a wrapped response.
            const courses = extractArray(response);

            // Only add a program route when the endpoint
            // returned a valid course collection.
            const validCollection =
                Array.isArray(response) ||
                courses.length > 0 ||
                (
                    typeof response === 'object' &&
                    (
                        Array.isArray(response.courses) ||
                        Array.isArray(response.Courses) ||
                        Array.isArray(response.data) ||
                        Array.isArray(response.Data)
                    )
                );

            if (!validCollection) {
                return;
            }

            programRoutes.push(
                `/courses/${encodeURIComponent(slug)}`
            );

            for (const course of courses) {
                const courseSlug = getField(
                    course,
                    'slug',
                    'Slug'
                );

                if (courseSlug) {
                    courseSlugs.add(courseSlug);
                }
            }
        }
    );

    // Also collect courses from the latest courses endpoint.
    console.log('[Prerender] Fetching latest courses...');

    const latest = await getJson(
        `${API}/course/latest`
    );

    const latestCourses = extractArray(latest);

    for (const course of latestCourses) {
        const slug = getField(
            course,
            'slug',
            'Slug'
        );

        if (slug) {
            courseSlugs.add(slug);
        }
    }

    const courseRoutes = [...courseSlugs].map(
        slug => `/course/${encodeURIComponent(slug)}`
    );

    console.log(
        `[Prerender] Programs: ${programRoutes.length}`
    );

    console.log(
        `[Prerender] Courses: ${courseRoutes.length}`
    );

    return {
        programRoutes,
        courseRoutes,
    };
}

// ============================================================
// NEWS ROUTES
// ============================================================

async function getNewsRoutes() {
    console.log('[Prerender] Fetching news years...');

    const yearsResponse = await getJson(
        `${API}/News/years`
    );

    const years = extractArray(yearsResponse);

    if (years.length === 0) {
        console.warn(
            '[Prerender] No news years returned by API.'
        );

        return [];
    }

    const sortedYears = [...years].sort(
        (a, b) => Number(b) - Number(a)
    );

    const newsIds = new Set();

    for (const year of sortedYears) {
        if (newsIds.size >= MAX_NEWS) {
            break;
        }

        console.log(
            `[Prerender] Fetching news for ${year}...`
        );

        const firstPage = await getJson(
            `${API}/News/getAllNews?year=${encodeURIComponent(year)}&pageIndex=1`
        );

        if (!firstPage) {
            continue;
        }

        const firstPageItems = extractArray(firstPage);

        for (const news of firstPageItems) {
            const id = getField(news, 'id', 'Id');

            if (id !== undefined && id !== null) {
                newsIds.add(id);
            }
        }

        const totalPages = Number(
            getField(
                firstPage,
                'totalPages',
                'TotalPages'
            ) ?? 1
        );

        for (
            let page = 2;
            page <= totalPages && newsIds.size < MAX_NEWS;
            page++
        ) {
            const response = await getJson(
                `${API}/News/getAllNews?year=${encodeURIComponent(year)}&pageIndex=${page}`
            );

            if (!response) {
                continue;
            }

            const items = extractArray(response);

            for (const news of items) {
                const id = getField(news, 'id', 'Id');

                if (id !== undefined && id !== null) {
                    newsIds.add(id);
                }

                if (newsIds.size >= MAX_NEWS) {
                    break;
                }
            }
        }
    }

    const newsRoutes = [...newsIds]
        .slice(0, MAX_NEWS)
        .map(id => `/news/${encodeURIComponent(String(id))}`);

    console.log(
        `[Prerender] News routes: ${newsRoutes.length}`
    );

    return newsRoutes;
}

// ============================================================
// VITE CONFIGURATION
// ============================================================

export default defineConfig(async ({ command }) => {

    let dynamicRoutes = [];

    // Fetch dynamic routes only during production build.
    if (command === 'build') {
        console.log('');
        console.log('========================================');
        console.log('        PRERENDER ROUTE DISCOVERY');
        console.log('========================================');

        const [
            { programRoutes, courseRoutes },
            newsRoutes,
        ] = await Promise.all([
            getCategoryAndCourseRoutes(),
            getNewsRoutes(),
        ]);

        dynamicRoutes = [
            ...programRoutes,
            ...courseRoutes,
            ...newsRoutes,
        ];

        console.log('');
        console.log('========== PRERENDER SUMMARY ==========');

        console.log(
            `Static routes: ${STATIC_ROUTES.length}`
        );

        console.log(
            `Programs: ${programRoutes.length}`
        );

        console.log(
            `Courses: ${courseRoutes.length}`
        );

        console.log(
            `News: ${newsRoutes.length}`
        );

        console.log(
            `Total routes: ${STATIC_ROUTES.length + dynamicRoutes.length}`
        );

        console.log('========================================');
        console.log('');
    }

    const allRoutes = [
        ...new Set([
            ...STATIC_ROUTES,
            ...dynamicRoutes,
        ]),
    ];

    return {
        plugins: [
            react(),

            // ================================================
            // PRERENDER PLUGIN
            // ================================================

            prerender({
                routes: allRoutes,

                renderer: new PuppeteerRenderer({

                    // Do not wait for render-event.
                    // Wait a fixed time before saving each route.
                    renderAfterTime: PRERENDER_DELAY,

                    maxConcurrentRoutes: 1,

                    launchOptions: {
                        headless: true,

                        executablePath: EDGE_PATH,

                        defaultViewport: {
                            width: 1440,
                            height: 900,
                        },
                    },

                    // Capture browser console errors.
                    consoleHandler: (route, message) => {
                        if (message.type() === 'error') {
                            console.error(
                                `[Prerender Browser Error] ${route}: ${message.text()}`
                            );
                        }
                    },
                }),
            }),
        ],

        // ================================================
        // DEVELOPMENT SERVER
        // ================================================

        server: {
            port: 5173,

            strictPort: false,

            proxy: {
                '/api': {
                    target: 'https://icemt.arabcont.com',

                    changeOrigin: true,

                    secure: false,
                },
            },
        },

        // ================================================
        // DEPENDENCIES
        // ================================================

        optimizeDeps: {
            include: [
                '@mui/material',
                '@mui/icons-material',
                '@emotion/react',
                '@emotion/styled',
                '@clerk/clerk-react',
            ],

            exclude: [
                'exceljs',
                'xlsx',
                'jspdf',
                'jspdf-autotable',
                'docx',
            ],
        },

        // ================================================
        // PRODUCTION BUILD
        // ================================================

        build: {
            // Build directly into ASP.NET Core wwwroot.
            outDir: '../wwwroot',

            // Preserve uploaded files in wwwroot.
            emptyOutDir: false,

            chunkSizeWarningLimit: 1000,

            rollupOptions: {
                output: {
                    manualChunks(id) {

                        // Export libraries
                        if (
                            id.includes('exceljs') ||
                            id.includes('xlsx') ||
                            id.includes('jspdf') ||
                            id.includes('jspdf-autotable') ||
                            id.includes('docx') ||
                            id.includes('jszip')
                        ) {
                            return 'vendor-export';
                        }

                        // Chart libraries
                        if (
                            id.includes('recharts') ||
                            id.includes('d3-') ||
                            id.includes('victory')
                        ) {
                            return 'vendor-charts';
                        }

                        // Animation
                        if (id.includes('framer-motion')) {
                            return 'vendor-framer';
                        }

                        if (
                            id.includes('lucide-react') ||
                            id.includes('react-icons')
                        ) {
                            return 'vendor-icons';
                        }

                        if (
                            id.includes('gsap') ||
                            id.includes('swiper')
                        ) {
                            return 'vendor-animation';
                        }

                        // Clerk
                        if (id.includes('@clerk')) {
                            return 'vendor-clerk';
                        }

                        // Material UI
                        if (id.includes('@mui')) {
                            return 'vendor-mui';
                        }

                        // Remaining dependencies
                        if (id.includes('node_modules')) {
                            return 'vendor-core';
                        }
                    },
                },
            },
        },
    };
});
