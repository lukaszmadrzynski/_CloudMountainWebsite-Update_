import * as React from 'react';
import classNames from 'classnames';

import {
    TRIPADVISOR_REVIEWS,
    TRIPADVISOR_REVIEW_COUNT,
    TRIPADVISOR_TOTAL,
    TRIPADVISOR_URL,
} from '../../../utils/tripadvisor-reviews';

// The bubbles come from the review's own rating, so a review that is not
// 5 stars shows the right number of green bubbles. The rating used to be
// hardcoded to five for every card.
const BUBBLE_X = [271.312, 859.156, 1447, 2034.84, 2622.69];
const BUBBLE_FILLED = '#00AA6C';
const BUBBLE_EMPTY = '#D1D5DB';

const BubbleRating = ({ rating = 5 }) => (
    <svg viewBox="0 0 2894 543" className="h-3 md:h-4 w-auto">
        <g clipPath="url(#clip0)">
            {BUBBLE_X.map((cx, index) => (
                <circle
                    key={cx}
                    cx={cx}
                    cy="271.312"
                    r="271.312"
                    fill={index < rating ? BUBBLE_FILLED : BUBBLE_EMPTY}
                />
            ))}
        </g>
        <defs>
            <clipPath id="clip0">
                <rect width="2894" height="542.625" fill="white"/>
            </clipPath>
        </defs>
    </svg>
);

function ReviewCard({ review }) {
    const [expanded, setExpanded] = React.useState(false);
    const textRef = React.useRef(null);
    const [isOverflowing, setIsOverflowing] = React.useState(false);

    React.useEffect(() => {
        const checkOverflow = () => {
            if (textRef.current) {
                setIsOverflowing(textRef.current.scrollHeight > textRef.current.clientHeight);
            }
        };
        checkOverflow();
        window.addEventListener('resize', checkOverflow);
        return () => window.removeEventListener('resize', checkOverflow);
    }, [review.text]);

    const tripAdvisorUrl = TRIPADVISOR_URL;
    
    return (
        // Card width and horizontal margins are CSS-driven (responsive
        // via clamp() + md breakpoint) so the initial render is correct
        // without JS measurement. Previously this component used a JS
        // state default of 85px that expanded to ~85vw after mount,
        // causing the carousel to reflow + push the footer down (CLS).
        <div 
            className="bg-white rounded-xl shadow-md border border-gray-200 p-4 md:p-5 flex-shrink-0 w-[min(85vw,320px)] md:w-[280px] mx-2 md:mx-4"
        >
            <div className="flex items-center gap-3 mb-3">
                <a 
                    href={tripAdvisorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-green-700 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0 overflow-hidden hover:opacity-80 transition-opacity"
                    title="View on TripAdvisor"
                >
                    {review.image ? (
                        <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                    ) : (
                        review.avatar
                    )}
                </a>
                <a 
                    href={tripAdvisorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 hover:opacity-80 transition-opacity"
                    title="View on TripAdvisor"
                >
                    <p className="font-semibold text-gray-900 text-sm truncate">{review.name}</p>
                    <p className="text-xs text-gray-500">{review.date}</p>
                </a>
            </div>

            <a 
                href={tripAdvisorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:opacity-80 transition-opacity mb-2"
                title="View on TripAdvisor"
            >
                <BubbleRating rating={review.rating} />
            </a>

            <h4 className="font-semibold text-gray-800 mb-2 text-sm">{review.title}</h4>

            <div className="relative">
                <p 
                    ref={textRef}
                    className={classNames(
                        'text-gray-600 text-sm leading-relaxed',
                        !expanded && 'line-clamp-4'
                    )}
                >
                    {review.text}
                </p>
                {isOverflowing && (
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="text-green-700 font-medium text-sm mt-2 hover:text-green-800"
                    >
                        {expanded ? 'Show less' : 'Read more'}
                    </button>
                )}
            </div>
        </div>
    );
}

export default function TripAdvisorReviews({ badge }) {
    const reviews = TRIPADVISOR_REVIEWS;

    const scrollRef = React.useRef(null);
    const containerRef = React.useRef(null);
    const [isPaused, setIsPaused] = React.useState(false);
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const [isMobile, setIsMobile] = React.useState(true);
    
    const totalCards = reviews.length;

    // Detect mobile vs desktop for the swipe-hint and arrow visibility.
    // Card sizing is CSS-driven now (see ReviewCard), so this is only
    // for the "Swipe to see more" hint and the auto-scroll interval
    // (which is desktop-only). Using mq.matchMedia instead of resize
    // listener — single source of truth, no state thrash.
    React.useEffect(() => {
        const mq = window.matchMedia('(min-width: 768px)');
        const update = () => setIsMobile(!mq.matches);
        update();
        // Old Safari uses addListener/removeListener; new API uses addEventListener.
        if (mq.addEventListener) {
            mq.addEventListener('change', update);
            return () => mq.removeEventListener('change', update);
        }
        mq.addListener(update);
        return () => mq.removeListener(update);
    }, []);

    // Card outer width (incl. margins) is CSS-driven: mobile uses
    // min(85vw, 320px) + mx-2 (8px each side); desktop uses 280px + mx-4
    // (16px). Use the same values here for scroll math so each click /
    // auto-scroll tick advances exactly one card.
    //   Mobile: 320 (max card width) + 16 (8px each side) = 336
    //   Desktop: 280 + 32 (16px each side) = 312
    // Note: on smaller mobile viewports the actual rendered card is
    // narrower (e.g. 85vw on a 360px screen = 306px), so one click
    // advances slightly less than a full card. Acceptable — the auto-
    // scroll only runs on desktop anyway.
    const scrollAmount = isMobile ? 336 : 312;
    const isTransitioning = React.useRef(false);

    // Auto-scroll effect - scrolls every 4 seconds, loops infinitely
    React.useEffect(() => {
        if (isPaused || isMobile) return;
        
        const interval = setInterval(() => {
            if (scrollRef.current && !isTransitioning.current) {
                const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
                const maxScroll = scrollWidth - clientWidth;
                const singleCardScroll = scrollAmount;
                
                // Calculate next position
                let nextPosition = scrollLeft + singleCardScroll;
                
                // Stop at the last card (no loop without duplicates)
                if (nextPosition >= maxScroll) {
                    nextPosition = maxScroll;
                }
                
                // Scroll to next position
                scrollRef.current.scrollTo({
                    left: nextPosition,
                    behavior: 'smooth'
                });
            }
        }, 4000); // Scroll every 4 seconds
        
        return () => clearInterval(interval);
    }, [isPaused, isMobile, scrollAmount, totalCards]);

    // The scroll position that brings each review to the front of the
    // track. Measured from the cards themselves, because the card width is
    // CSS-driven and changes with the viewport. The last few positions are
    // unreachable - there is not enough room to scroll them to the front -
    // so they are clamped to the end of the track.
    const dotTargetsRef = React.useRef<number[]>([]);

    const measureDotTargets = React.useCallback(() => {
        const el = scrollRef.current;
        if (!el) return;
        const cards = Array.from(el.children) as HTMLElement[];
        if (!cards.length) {
            dotTargetsRef.current = [];
            return;
        }
        const pitch = cards.length > 1
            ? cards[1].offsetLeft - cards[0].offsetLeft
            : 0;
        const maxScroll = el.scrollWidth - el.clientWidth;
        dotTargetsRef.current = cards.map((_, index) =>
            Math.min(index * pitch, maxScroll)
        );
    }, []);

    // The dot that belongs to the current scroll position: the last one
    // whose target the track has already reached.
    const currentDotFor = React.useCallback((scrollLeft: number) => {
        const targets = dotTargetsRef.current;
        let index = 0;
        for (let i = 0; i < targets.length; i++) {
            if (targets[i] <= scrollLeft + 1) index = i;
            else break;
        }
        return index;
    }, []);

    // Re-measure when the track is laid out or the viewport changes.
    React.useEffect(() => {
        measureDotTargets();
        window.addEventListener('resize', measureDotTargets);
        return () => window.removeEventListener('resize', measureDotTargets);
    }, [measureDotTargets, totalCards]);

    // Update dot indicator
    React.useEffect(() => {
        if (!scrollRef.current) return;

        const handleScroll = () => {
            if (scrollRef.current) {
                setCurrentIndex(currentDotFor(scrollRef.current.scrollLeft));
            }
        };

        const scrollContainer = scrollRef.current;
        scrollContainer.addEventListener('scroll', handleScroll, { passive: true });

        return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }, [currentDotFor]);

    const handleDotClick = (index) => {
        if (scrollRef.current) {
            const target = dotTargetsRef.current[index] ?? 0;
            scrollRef.current.scrollTo({
                left: target,
                behavior: 'smooth'
            });
            setCurrentIndex(index);
        }
    };

    const handleScrollLeft = () => {
        if (scrollRef.current) {
            const { scrollLeft } = scrollRef.current;
            let newPosition;
            
            // NO loop - just stop at first card
            if (scrollLeft <= scrollAmount) {
                newPosition = 0;
            } else {
                newPosition = scrollLeft - scrollAmount;
            }
            
            scrollRef.current.scrollTo({
                left: newPosition,
                behavior: 'smooth'
            });
        }
    };

    const handleScrollRight = () => {
        if (scrollRef.current) {
            const { scrollLeft } = scrollRef.current;
            const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
            let newPosition;
            
            // NO loop - just stop at last card
            if (scrollLeft >= maxScroll - scrollAmount) {
                newPosition = maxScroll;
            } else {
                newPosition = scrollLeft + scrollAmount;
            }
            
            scrollRef.current.scrollTo({
                left: newPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="w-full py-8 md:py-12 px-2 md:px-4">
            {/* Badge */}
            {badge?.label && (
                <div className="text-center mb-4">
                    <span className="inline-block uppercase tracking-wider font-bold text-primary text-xs md:text-sm px-3 py-1">
                        {badge.label}
                    </span>
                </div>
            )}

            {/* Section Title */}
            <h2 className="sb-component sb-component-title text-dark text-center text-2xl sm:text-3xl mb-6 md:mb-8">
                What Our Customers Say
            </h2>

            {/* Header with Logo */}
            <div className="text-center mb-0">
                <a 
                    href={TRIPADVISOR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block"
                >
                    <img 
                        src="/images/shared/trust/tripadvisor-logo.webp" 
                        alt="TripAdvisor" 
                        className="h-14 md:h-20 w-auto mx-auto"
                    />
                </a>
            </div>

            {/* How many of TripAdvisor's reviews are shown here. Stating it
                keeps the visible page and the structured data in agreement. */}
            <p className="text-center text-xs md:text-sm text-gray-500 mt-2 mb-0">
                {TRIPADVISOR_REVIEW_COUNT === TRIPADVISOR_TOTAL
                    ? `All ${TRIPADVISOR_TOTAL} reviews on TripAdvisor`
                    : `Showing ${TRIPADVISOR_REVIEW_COUNT} of ${TRIPADVISOR_TOTAL} reviews on TripAdvisor`}
            </p>

            {/* Carousel Container with Arrows */}
            <div 
                ref={containerRef}
                className="flex items-center justify-center gap-2 md:gap-4 mx-auto py-4 md:py-5" 
                style={{ maxWidth: isMobile ? '100%' : '1070px' }}
            >
                {/* Left Arrow - hidden on mobile */}
                <button
                    onClick={handleScrollLeft}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    className="hidden md:flex flex-shrink-0 w-10 h-10 md:w-12 md:h-12 items-center justify-center bg-white rounded-full shadow-lg hover:bg-gray-50 transition-all duration-1000"
                    aria-label="Scroll left"
                >
                    <svg className="w-5 h-5 md:w-6 md:h-6 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                {/* Scrolling Reviews Track - with duplicates for infinite loop */}
                <div 
                    ref={scrollRef}
                    className="flex overflow-x-auto flex-1 py-4 snap-x snap-mandatory"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    style={{ 
                        scrollBehavior: 'smooth',
                        scrollbarWidth: 'none', 
                        msOverflowStyle: 'none',
                        transitionDuration: '2500ms',
                        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                >
                    {/* Reviews - no duplicates */}
                    {reviews.map((review, index) => (
                        <ReviewCard 
                            key={`review-${index}`} 
                            review={review} 
                        />
                    ))}
                </div>

                {/* Right Arrow - hidden on mobile */}
                <button
                    onClick={handleScrollRight}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    className="hidden md:flex flex-shrink-0 w-10 h-10 md:w-12 md:h-12 items-center justify-center bg-white rounded-full shadow-lg hover:bg-gray-50 transition-all duration-1000"
                    aria-label="Scroll right"
                >
                    <svg className="w-5 h-5 md:w-6 md:h-6 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            {/* Swipe hint for mobile */}
            {isMobile && (
                <p className="text-center text-xs text-gray-400 mb-2">
                    Swipe to see more reviews
                </p>
            )}

            {/* One dot per review - all 20 of them. They are smaller and
                tighter on a phone so all 20 still fit on one line. */}
            <div className="flex justify-center gap-1 md:gap-2 mt-2">
                {reviews.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => handleDotClick(index)}
                        className={`h-2.5 rounded-full transition-all duration-700 ${
                            index === currentIndex
                                ? 'bg-green-700 w-4 md:w-6'
                                : 'bg-gray-300 hover:bg-gray-400 w-1.5 md:w-2.5'
                        }`}
                        aria-label={`Go to review ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
