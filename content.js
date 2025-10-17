// Jenkins Blue Ocean Restart Stage Redirect
// Redirects restart-stage clicks to classic Jenkins rebuild page

(function() {
    'use strict';

    console.log('[Jenkins Redirect] Extension loaded on:', window.location.href);

    // Function to parse Blue Ocean URL and build classic Jenkins URL
    function getClassicRebuildUrl() {
        // Example URL: https://jenkins.example.com/blue/organizations/jenkins/my-job/detail/PR-12345/22/pipeline
        const urlPath = window.location.pathname;
        const baseUrl = `${window.location.protocol}//${window.location.host}`;

        const match = urlPath.match(/\/blue\/organizations\/jenkins\/([^/]+)\/detail\/([^/]+)\/(\d+)/);

        if (match) {
            const jobName = match[1];
            const prNumber = match[2];
            const buildNumber = match[3];

            // Build the classic Jenkins URL
            const classicUrl = `${baseUrl}/job/${jobName}/job/${prNumber}/${buildNumber}/rebuild/parameterized`;
            console.log('[Jenkins Redirect] Parsed URL:', { jobName, prNumber, buildNumber, classicUrl });
            return classicUrl;
        }

        console.warn('[Jenkins Redirect] Could not parse URL:', urlPath);
        return null;
    }

    // Function to intercept clicks on restart-stage elements
    function interceptRestartClicks() {
        document.addEventListener('click', function(event) {
            // Check if the clicked element or any parent has class 'restart-stage'
            const target = event.target.closest('a.restart-stage, button.restart-stage, [class*="restart-stage"]');

            if (target) {
                console.log('[Jenkins Redirect] Restart stage clicked:', target);
                event.preventDefault();
                event.stopPropagation();

                const classicUrl = getClassicRebuildUrl();
                if (classicUrl) {
                    console.log('[Jenkins Redirect] Redirecting to:', classicUrl);
                    window.location.href = classicUrl;
                } else {
                    console.error('[Jenkins Redirect] Could not determine classic URL');
                }

                return false;
            }
        }, true); // Use capture phase to intercept early
    }

    // Function to initialize with delay for SPA loading
    function initWithDelay() {
        console.log('[Jenkins Redirect] Setting up click interceptor...');

        // Set up click interceptor immediately
        interceptRestartClicks();

        // Also set up a MutationObserver to handle dynamic content
        const observer = new MutationObserver(function(mutations) {
            // Check if restart-stage elements are now present
            const restartElements = document.querySelectorAll('[class*="restart-stage"]');
            if (restartElements.length > 0) {
                console.log('[Jenkins Redirect] Restart stage elements detected:', restartElements.length);
            }
        });

        // Observe the entire document for changes
        if (document.body) {
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
            console.log('[Jenkins Redirect] MutationObserver installed');
        }

        console.log('[Jenkins Redirect] Click interceptor installed');
    }

    // Wait for page to load, then add additional delay for SPA
    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function() {
                console.log('[Jenkins Redirect] DOMContentLoaded, waiting 3 seconds...');
                setTimeout(initWithDelay, 3000);
            });
        } else {
            console.log('[Jenkins Redirect] Document already loaded, waiting 3 seconds...');
            setTimeout(initWithDelay, 3000);
        }
    }

    init();
})();
