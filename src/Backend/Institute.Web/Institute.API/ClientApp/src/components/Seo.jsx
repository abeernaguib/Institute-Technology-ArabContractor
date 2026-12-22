
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE = 'https://icemt.arabcont.com';
const SITE_NAME = 'المعهد التكنولوجي لهندسة التشييد والإدارة';

const DEFAULT_DESCRIPTION =
    'المعهد التكنولوجي لهندسة التشييد والإدارة: دورات وبرامج تدريبية متخصصة في صناعة التشييد والبناء.';

const DEFAULT_IMAGE = `${SITE}/withbackgr.jpg`;

const RENDER_DELAY = 5000;

// Create or update a meta tag
function setMeta(attr, key, content) {
    let element = document.head.querySelector(
        `meta[${attr}="${key}"]`
    );

    if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
    }

    element.setAttribute('content', content);
}

// Create or update canonical URL
function setCanonical(url) {
    let link = document.head.querySelector(
        'link[rel="canonical"]'
    );

    if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
    }

    link.setAttribute('href', url);
}

export default function Seo({
    title,
    description,
    image = DEFAULT_IMAGE,
    noindex = false
}) {
    const { pathname } = useLocation();

    const finalTitle = title?.trim() || SITE_NAME;
    const finalDesc = description?.trim() || DEFAULT_DESCRIPTION;

    useEffect(() => {
        let isActive = true;

        // Normalize current URL
        const cleanPath =
            pathname.length > 1
                ? pathname.replace(/\/+$/, '')
                : '/';

        const canonicalUrl = `${SITE}${cleanPath}`;

        // Update document title
        document.title = finalTitle;

        // Standard SEO metadata
        setMeta('name', 'description', finalDesc);

        setMeta(
            'name',
            'robots',
            noindex ? 'noindex, nofollow' : 'index, follow'
        );

        // Open Graph metadata
        setMeta('property', 'og:type', 'website');
        setMeta('property', 'og:site_name', SITE_NAME);
        setMeta('property', 'og:title', finalTitle);
        setMeta('property', 'og:description', finalDesc);
        setMeta('property', 'og:url', canonicalUrl);
        setMeta('property', 'og:image', image);

        // Twitter metadata
        setMeta(
            'name',
            'twitter:card',
            'summary_large_image'
        );

        setMeta('name', 'twitter:title', finalTitle);
        setMeta('name', 'twitter:description', finalDesc);
        setMeta('name', 'twitter:image', image);

        // Canonical URL
        setCanonical(canonicalUrl);

        // Mark the page as ready
        document.documentElement.setAttribute(
            'data-prerender-ready',
            'true'
        );

        // Notify Puppeteer after the configured delay
        const timer = window.setTimeout(() => {
            if (!isActive) return;

            console.log(
                `[Prerender] Ready: ${pathname}`
            );

            document.dispatchEvent(
                new Event('render-event')
            );
        }, RENDER_DELAY);

        // Cleanup
        return () => {
            isActive = false;

            window.clearTimeout(timer);

            document.documentElement.removeAttribute(
                'data-prerender-ready'
            );
        };
    }, [
        pathname,
        finalTitle,
        finalDesc,
        image,
        noindex
    ]);

    return null;
}
