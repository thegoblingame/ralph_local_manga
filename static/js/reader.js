(function() {
    'use strict';

    // Reader state
    const state = {
        images: READER_CONFIG.images,
        currentPage: 0,
        totalPages: READER_CONFIG.images.length,
        controlsVisible: false,
        controlsTimeout: null
    };

    // DOM elements
    const elements = {
        pageImage: document.getElementById('pageImage'),
        pageIndicator: document.getElementById('pageIndicator'),
        controls: document.getElementById('controls'),
        endOverlay: document.getElementById('endOverlay'),
        touchLeft: document.getElementById('touchLeft'),
        touchCenter: document.getElementById('touchCenter'),
        touchRight: document.getElementById('touchRight'),
        fullscreenBtn: document.getElementById('fullscreenBtn'),
        fullscreenIcon: document.getElementById('fullscreenIcon'),
        exitFullscreenIcon: document.getElementById('exitFullscreenIcon')
    };

    // Progress storage key
    const storageKey = `manga_progress_${READER_CONFIG.seriesName}_${READER_CONFIG.volumeName}`;

    // Initialize reader
    function init() {
        if (state.totalPages === 0) {
            return;
        }

        // Load saved progress
        const savedPage = localStorage.getItem(storageKey);
        if (savedPage !== null) {
            state.currentPage = Math.min(parseInt(savedPage, 10), state.totalPages - 1);
        }

        // Display current page
        displayPage();

        // Set up event listeners
        setupTouchNavigation();
        setupSwipeNavigation();
        setupFullscreen();
    }

    // Get image URL for a page
    function getImageUrl(pageIndex) {
        const imageName = state.images[pageIndex];
        return `${READER_CONFIG.basePath}${READER_CONFIG.seriesName}/${READER_CONFIG.volumeName}/${imageName}`;
    }

    // Display current page
    function displayPage() {
        elements.pageImage.src = getImageUrl(state.currentPage);
        elements.pageIndicator.textContent = `${state.currentPage + 1} / ${state.totalPages}`;
        saveProgress();

        // Preload adjacent pages
        preloadPages();
    }

    // Preload next and previous pages
    function preloadPages() {
        const pagesToPreload = [state.currentPage - 1, state.currentPage + 1];
        pagesToPreload.forEach(index => {
            if (index >= 0 && index < state.totalPages) {
                const img = new Image();
                img.src = getImageUrl(index);
            }
        });
    }

    // Save progress to localStorage
    function saveProgress() {
        localStorage.setItem(storageKey, state.currentPage.toString());
    }

    // Navigate to previous page (forward in manga - right to left reading)
    function prevPage() {
        hideEndOverlay();
        if (state.currentPage > 0) {
            state.currentPage--;
            displayPage();
        }
    }

    // Navigate to next page (backward in manga - right to left reading)
    function nextPage() {
        if (state.currentPage < state.totalPages - 1) {
            hideEndOverlay();
            state.currentPage++;
            displayPage();
        } else {
            showEndOverlay();
        }
    }

    // Show end of volume overlay
    function showEndOverlay() {
        elements.endOverlay.classList.add('visible');
    }

    // Hide end of volume overlay
    function hideEndOverlay() {
        elements.endOverlay.classList.remove('visible');
    }

    // Toggle controls visibility
    function toggleControls() {
        if (state.controlsVisible) {
            hideControls();
        } else {
            showControls();
        }
    }

    // Show controls
    function showControls() {
        state.controlsVisible = true;
        elements.controls.classList.add('visible');
        resetControlsTimeout();
    }

    // Hide controls
    function hideControls() {
        state.controlsVisible = false;
        elements.controls.classList.remove('visible');
        clearControlsTimeout();
    }

    // Reset auto-hide timeout for controls
    function resetControlsTimeout() {
        clearControlsTimeout();
        state.controlsTimeout = setTimeout(hideControls, 3000);
    }

    // Clear controls timeout
    function clearControlsTimeout() {
        if (state.controlsTimeout) {
            clearTimeout(state.controlsTimeout);
            state.controlsTimeout = null;
        }
    }

    // Set up touch zone navigation (right-to-left reading)
    function setupTouchNavigation() {
        // Left zone - next page (backward in manga)
        elements.touchLeft.addEventListener('click', function(e) {
            e.preventDefault();
            nextPage();
        });

        // Center zone - toggle controls
        elements.touchCenter.addEventListener('click', function(e) {
            e.preventDefault();
            toggleControls();
        });

        // Right zone - previous page (forward in manga)
        elements.touchRight.addEventListener('click', function(e) {
            e.preventDefault();
            prevPage();
        });
    }

    // Set up swipe navigation
    function setupSwipeNavigation() {
        let touchStartX = 0;
        let touchStartY = 0;
        let touchEndX = 0;
        let touchEndY = 0;
        const minSwipeDistance = 50;

        document.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
            touchStartY = e.changedTouches[0].screenY;
        }, { passive: true });

        document.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            touchEndY = e.changedTouches[0].screenY;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const deltaX = touchEndX - touchStartX;
            const deltaY = touchEndY - touchStartY;

            // Only handle horizontal swipes (ignore if vertical movement is larger)
            // Right-to-left reading: swipe left = next page, swipe right = previous page
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
                if (deltaX < 0) {
                    // Swipe left - next page
                    nextPage();
                } else {
                    // Swipe right - previous page
                    prevPage();
                }
            }
        }
    }

    // Set up fullscreen functionality
    function setupFullscreen() {
        elements.fullscreenBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleFullscreen();
            resetControlsTimeout();
        });

        // Listen for fullscreen changes
        document.addEventListener('fullscreenchange', updateFullscreenButton);
        document.addEventListener('webkitfullscreenchange', updateFullscreenButton);
    }

    // Toggle fullscreen mode
    function toggleFullscreen() {
        if (!document.fullscreenElement && !document.webkitFullscreenElement) {
            // Enter fullscreen
            const elem = document.documentElement;
            if (elem.requestFullscreen) {
                elem.requestFullscreen();
            } else if (elem.webkitRequestFullscreen) {
                elem.webkitRequestFullscreen();
            }
        } else {
            // Exit fullscreen
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            }
        }
    }

    // Update fullscreen button icon
    function updateFullscreenButton() {
        const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement;
        elements.fullscreenIcon.style.display = isFullscreen ? 'none' : 'block';
        elements.exitFullscreenIcon.style.display = isFullscreen ? 'block' : 'none';
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
