document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('linkModal');
    const closeBtn = document.querySelector('.close');
    const linkCards = document.querySelectorAll('.link-card');
    const visitButton = document.querySelector('.visit-button');
    const shareButton = document.querySelector('.share-button');

    // Modal elements
    const modalIcon = document.querySelector('.modal-icon');
    const modalTitle = document.querySelector('.modal-title');
    const modalTag = document.querySelector('.modal-tag');
    const modalDescription = document.querySelector('.modal-description');
    const featuresList = document.querySelector('.features-list');

    // Icon mapping for different categories
    const categoryIcons = {
        'ai': {
            'ChatGPT': '🤖',
            'Midjourney': '🎨',
            'GitHub Copilot': '💻',
            'Runway ML': '🎬'
        },
        'tech': {
            'Next.js 14': '⚡',
            'Supabase': '🔥',
            'Tailwind CSS': '🎨',
            'Bun': '🚀'
        },
        'brands': {
            'Stripe': '💳',
            'Vercel': '🌐',
            'Notion': '📝',
            'Linear': '📊'
        }
    };

    // Add click event to each link card
    linkCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            const url = this.dataset.url;
            const title = this.dataset.title;
            const description = this.dataset.description;
            const features = this.dataset.features;
            const tag = this.querySelector('.link-tag').textContent;

            // Populate modal content
            modalIcon.textContent = categoryIcons[category][title] || '🔗';
            modalTitle.textContent = title;
            modalTag.textContent = tag;
            modalDescription.textContent = description;
            
            // Clear and populate features list
            featuresList.innerHTML = '';
            if (features) {
                const featuresArray = features.split(', ');
                featuresArray.forEach(feature => {
                    const li = document.createElement('li');
                    li.textContent = feature;
                    featuresList.appendChild(li);
                });
            }

            // Update visit button link
            visitButton.href = url;

            // Show modal with animation
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent body scroll
            
            // Add fade-in animation
            setTimeout(() => {
                modal.style.opacity = '1';
            }, 10);
        });
    });

    // Close modal when clicking X
    closeBtn.addEventListener('click', function() {
        closeModal();
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });

    // Share button functionality
    shareButton.addEventListener('click', function() {
        const title = modalTitle.textContent;
        const url = visitButton.href;
        
        if (navigator.share) {
            // Use native share API if available
            navigator.share({
                title: `Check out ${title} on SocialCanvas`,
                url: url,
                text: `Discovered ${title} on SocialCanvas - ${modalDescription.textContent.substring(0, 100)}...`
            }).catch(err => {
                console.log('Error sharing:', err);
                fallbackShare(title, url);
            });
        } else {
            // Fallback to clipboard copy
            fallbackShare(title, url);
        }
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });

    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.link-card, .feature-card, .stat-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Helper functions
    function closeModal() {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = ''; // Restore body scroll
        }, 300);
    }

    function fallbackShare(title, url) {
        // Copy to clipboard as fallback
        const shareText = `Check out ${title}: ${url}`;
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(shareText).then(() => {
                showNotification('Link copied to clipboard!');
            }).catch(() => {
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = shareText;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);
                showNotification('Link copied to clipboard!');
            });
        } else {
            // Final fallback
            const textArea = document.createElement('textarea');
            textArea.value = shareText;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showNotification('Link copied to clipboard!');
        }
    }

    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 12px 24px;
            border-radius: 25px;
            font-weight: 500;
            z-index: 3000;
            opacity: 0;
            transform: translateX(100px);
            transition: all 0.3s ease;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        `;
        
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Hide notification after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Add typing effect to hero title (optional enhancement)
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                heroTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        // Start typing effect after page load
        setTimeout(typeWriter, 500);
    }
});