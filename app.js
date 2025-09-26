class PresentationApp {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 13;
        this.slidesContainer = document.getElementById('slides-container');
        this.slides = document.querySelectorAll('.slide');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.progressFill = document.getElementById('progress-fill');
        this.currentSlideSpan = document.getElementById('current-slide');
        this.totalSlidesSpan = document.getElementById('total-slides');
        
        this.init();
    }
    
    init() {
        // Set initial values
        this.currentSlideSpan.textContent = this.currentSlide;
        this.totalSlidesSpan.textContent = this.totalSlides;
        this.updateProgress();
        this.updateButtons();
        
        // Event listeners
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeydown(e));
        
        // Touch/swipe support for mobile
        this.addTouchSupport();
        
        console.log('Presentation initialized with', this.totalSlides, 'slides');
    }
    
    handleKeydown(e) {
        switch(e.code) {
            case 'ArrowLeft':
            case 'ArrowUp':
                e.preventDefault();
                this.previousSlide();
                break;
            case 'ArrowRight':
            case 'ArrowDown':
            case 'Space':
                e.preventDefault();
                this.nextSlide();
                break;
            case 'Home':
                e.preventDefault();
                this.goToSlide(1);
                break;
            case 'End':
                e.preventDefault();
                this.goToSlide(this.totalSlides);
                break;
            case 'Digit1':
            case 'Digit2':
            case 'Digit3':
            case 'Digit4':
            case 'Digit5':
            case 'Digit6':
            case 'Digit7':
            case 'Digit8':
            case 'Digit9':
                e.preventDefault();
                const slideNum = parseInt(e.code.replace('Digit', ''));
                if (slideNum <= this.totalSlides) {
                    this.goToSlide(slideNum);
                }
                break;
        }
    }
    
    addTouchSupport() {
        let startX = 0;
        let endX = 0;
        const minSwipeDistance = 50;
        
        this.slidesContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });
        
        this.slidesContainer.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            this.handleSwipe(startX, endX, minSwipeDistance);
        }, { passive: true });
    }
    
    handleSwipe(startX, endX, minDistance) {
        const distance = endX - startX;
        
        if (Math.abs(distance) >= minDistance) {
            if (distance > 0) {
                // Swipe right - go to previous slide
                this.previousSlide();
            } else {
                // Swipe left - go to next slide
                this.nextSlide();
            }
        }
    }
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.goToSlide(this.currentSlide + 1);
        }
    }
    
    previousSlide() {
        if (this.currentSlide > 1) {
            this.goToSlide(this.currentSlide - 1);
        }
    }
    
    goToSlide(slideNumber) {
        if (slideNumber < 1 || slideNumber > this.totalSlides) {
            return;
        }
        
        // Remove active class from current slide
        const currentActiveSlide = document.querySelector('.slide.active');
        if (currentActiveSlide) {
            currentActiveSlide.classList.remove('active');
            if (slideNumber < this.currentSlide) {
                currentActiveSlide.classList.add('prev');
            }
        }
        
        // Add active class to new slide
        const newActiveSlide = document.querySelector(`[data-slide="${slideNumber}"]`);
        if (newActiveSlide) {
            newActiveSlide.classList.remove('prev');
            newActiveSlide.classList.add('active');
        }
        
        // Update current slide
        this.currentSlide = slideNumber;
        
        // Update UI
        this.updateProgress();
        this.updateButtons();
        this.updateSlideCounter();
        
        // Clean up prev classes after transition
        setTimeout(() => {
            document.querySelectorAll('.slide.prev').forEach(slide => {
                slide.classList.remove('prev');
            });
        }, 500);
        
        // Log slide change for debugging
        console.log(`Navigated to slide ${slideNumber}`);
    }
    
    updateProgress() {
        const progressPercentage = (this.currentSlide / this.totalSlides) * 100;
        this.progressFill.style.width = `${progressPercentage}%`;
    }
    
    updateButtons() {
        // Update previous button
        if (this.currentSlide <= 1) {
            this.prevBtn.disabled = true;
            this.prevBtn.style.opacity = '0.3';
        } else {
            this.prevBtn.disabled = false;
            this.prevBtn.style.opacity = '1';
        }
        
        // Update next button
        if (this.currentSlide >= this.totalSlides) {
            this.nextBtn.disabled = true;
            this.nextBtn.style.opacity = '0.3';
        } else {
            this.nextBtn.disabled = false;
            this.nextBtn.style.opacity = '1';
        }
    }
    
    updateSlideCounter() {
        this.currentSlideSpan.textContent = this.currentSlide;
    }
    
    // Method to get current slide info (useful for debugging)
    getCurrentSlideInfo() {
        return {
            current: this.currentSlide,
            total: this.totalSlides,
            title: this.getCurrentSlideTitle()
        };
    }
    
    getCurrentSlideTitle() {
        const currentSlideElement = document.querySelector('.slide.active h1');
        return currentSlideElement ? currentSlideElement.textContent : 'Unknown';
    }
    
    // Method to jump to specific content types
    jumpToContent(contentType) {
        const contentMap = {
            'overview': 2,
            'problem1': 3,
            'solution1': 4,
            'problem2': 5,
            'solution2': 6,
            'problem3': 7,
            'solution3': 8,
            'problem4': 9,
            'solution4': 10,
            'problem5': 11,
            'solution5': 12,
            'summary': 13
        };
        
        if (contentMap[contentType]) {
            this.goToSlide(contentMap[contentType]);
        }
    }
}

// Enhanced keyboard shortcuts and features
class PresentationEnhancer {
    constructor(app) {
        this.app = app;
        this.init();
    }
    
    init() {
        // Add additional keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Handle additional shortcuts
            if (e.ctrlKey || e.metaKey) {
                switch(e.code) {
                    case 'KeyR':
                        e.preventDefault();
                        this.app.goToSlide(1); // Restart
                        break;
                }
            }
            
            // Handle function keys for quick navigation
            switch(e.code) {
                case 'KeyO':
                    if (!e.ctrlKey && !e.metaKey) {
                        this.app.jumpToContent('overview');
                    }
                    break;
                case 'KeyS':
                    if (!e.ctrlKey && !e.metaKey) {
                        this.app.jumpToContent('summary');
                    }
                    break;
            }
        });
        
        // Add help tooltip functionality
        this.addHelpTooltip();
        
        // Add fullscreen support
        this.addFullscreenSupport();
    }
    
    addHelpTooltip() {
        // Create help button
        const helpBtn = document.createElement('button');
        helpBtn.className = 'nav-btn help-btn';
        helpBtn.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/>
            </svg>
        `;
        
        helpBtn.style.position = 'fixed';
        helpBtn.style.bottom = '32px';
        helpBtn.style.left = '32px';
        helpBtn.style.zIndex = '1000';
        
        document.body.appendChild(helpBtn);
        
        helpBtn.addEventListener('click', () => {
            this.showHelpModal();
        });
    }
    
    showHelpModal() {
        const modal = document.createElement('div');
        modal.className = 'help-modal';
        modal.innerHTML = `
            <div class="help-modal-content">
                <h3>Keyboard Shortcuts</h3>
                <div class="help-shortcuts">
                    <div class="shortcut"><kbd>←</kbd> <kbd>↑</kbd> Previous slide</div>
                    <div class="shortcut"><kbd>→</kbd> <kbd>↓</kbd> <kbd>Space</kbd> Next slide</div>
                    <div class="shortcut"><kbd>Home</kbd> First slide</div>
                    <div class="shortcut"><kbd>End</kbd> Last slide</div>
                    <div class="shortcut"><kbd>1-9</kbd> Jump to slide number</div>
                    <div class="shortcut"><kbd>O</kbd> Jump to overview</div>
                    <div class="shortcut"><kbd>S</kbd> Jump to summary</div>
                    <div class="shortcut"><kbd>Ctrl/Cmd + R</kbd> Restart presentation</div>
                </div>
                <button class="btn btn--primary close-help">Close</button>
            </div>
        `;
        
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            backdrop-filter: blur(10px);
        `;
        
        const content = modal.querySelector('.help-modal-content');
        content.style.cssText = `
            background: var(--color-charcoal-800);
            padding: 32px;
            border-radius: 12px;
            border: 1px solid rgba(var(--color-teal-300-rgb), 0.2);
            color: var(--color-text);
            max-width: 400px;
            width: 90%;
        `;
        
        const shortcuts = modal.querySelector('.help-shortcuts');
        shortcuts.style.cssText = `
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin: 24px 0;
        `;
        
        modal.querySelectorAll('.shortcut').forEach(shortcut => {
            shortcut.style.cssText = `
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 8px 0;
            `;
        });
        
        modal.querySelectorAll('kbd').forEach(kbd => {
            kbd.style.cssText = `
                background: var(--color-slate-900);
                color: var(--color-teal-300);
                padding: 4px 8px;
                border-radius: 4px;
                font-family: var(--font-family-mono);
                font-size: 12px;
                margin-right: 4px;
            `;
        });
        
        document.body.appendChild(modal);
        
        const closeBtn = modal.querySelector('.close-help');
        const closeModal = () => {
            document.body.removeChild(modal);
        };
        
        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        document.addEventListener('keydown', function handleEscape(e) {
            if (e.code === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        });
    }
    
    addFullscreenSupport() {
        document.addEventListener('keydown', (e) => {
            if (e.code === 'KeyF' && !e.ctrlKey && !e.metaKey) {
                this.toggleFullscreen();
            }
        });
    }
    
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log(`Error attempting to enable fullscreen: ${err.message}`);
            });
        } else {
            document.exitFullscreen();
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new PresentationApp();
    const enhancer = new PresentationEnhancer(app);
    
    // Make app globally accessible for debugging
    window.presentationApp = app;
    
    console.log('CSE310 Problem Set Presentation loaded successfully');
    console.log('Use arrow keys, space bar, or navigation buttons to navigate');
    console.log('Press ? or click help button for keyboard shortcuts');
});

// Add some utility functions for enhanced functionality
const PresentationUtils = {
    // Extract slide content for search/navigation
    getAllSlideContent() {
        const slides = document.querySelectorAll('.slide');
        return Array.from(slides).map((slide, index) => {
            const title = slide.querySelector('h1, .main-title');
            return {
                slideNumber: index + 1,
                title: title ? title.textContent : `Slide ${index + 1}`,
                element: slide
            };
        });
    },
    
    // Get slide by title (fuzzy search)
    findSlideByTitle(searchTerm) {
        const slides = this.getAllSlideContent();
        return slides.find(slide => 
            slide.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
    },
    
    // Performance monitoring
    measureTransitionTime() {
        const startTime = performance.now();
        return () => {
            const endTime = performance.now();
            console.log(`Slide transition took ${endTime - startTime} milliseconds`);
        };
    }
};

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PresentationApp, PresentationEnhancer, PresentationUtils };
}