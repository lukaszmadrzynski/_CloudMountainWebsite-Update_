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

function ReviewCard({ review, isCopy = false }) {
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
            aria-hidden={isCopy || undefined}
        >
            <div className="flex items-center gap-3 mb-3">
                <a 
                    href={tripAdvisorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-green-700 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0 overflow-hidden hover:opacity-80 transition-opacity"
                    tabIndex={isCopy ? -1 : undefined}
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
                    tabIndex={isCopy ? -1 : undefined}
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
                tabIndex={isCopy ? -1 : undefined}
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

    // The scroll math is measured from the rendered cards instead of being
    // hard-coded, so the track and the dots always agree with what is on
    // screen:
    //   pitch  = one card + its horizontal margins
    //   clones = copies of the first reviews placed at the end of the
    //            track, enough of them to fill the visible width
    //
    // The copies are what make the loop seamless: once the track reaches
    // the copies it shows the same reviews as the beginning, so the
    // position can be snapped back without anything moving on screen. They
    // also let the LAST review reach the front of the track. Without them
    // the last few reviews had no position of their own, all of them
    // clamped to the end of the track, and the dot indicator had to skip
    // them.
    const pitchRef = React.useRef(312);
    const startOffsetRef = React.useRef(0);
    // The copied cards are added on the client only. The static HTML must
    // carry each review once - a crawler must not read the same review
    // text twice, and the page must not claim more reviews than it shows.
    const [isMounted, setIsMounted] = React.useState(false);
    const [cloneCount, setCloneCount] = React.useState(4);
    const lastLoopResetRef = React.useRef(0);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const measureLayout = React.useCallback(() => {
        const el = scrollRef.current;
        if (!el) return;
        const cards = Array.from(el.children) as HTMLElement[];
        if (cards.length < 2) return;
        const pitch = cards[1].offsetLeft - cards[0].offsetLeft;
        if (pitch <= 0) return;
        pitchRef.current = pitch;
        // The first card starts one margin in, so the real position of
        // a card is offset + index * pitch. Getting this right is what
        // makes the loop seamless: the copied card and the real one
        // then sit in exactly the same place.
        startOffsetRef.current = cards[0].offsetLeft - el.offsetLeft;
        // Enough copies to fill the visible width, so the last review can
        // reach the front of the track and the loop can wrap around.
        const needed = Math.ceil(el.clientWidth / pitch) + 1;
        setCloneCount((prev) => (prev === needed ? prev : needed));
    }, []);

    // Which review is at the front of the track. The copies at the end wrap
    // back to the first review, so every review has a dot of its own and
    // the indicator never skips one.
    const currentDotFor = React.useCallback((scrollLeft: number) => {
        const pitch = pitchRef.current;
        if (pitch <= 0) return 0;
        // The track can sit a little before the first card (the first card
        // starts one margin in), so the position is clamped at zero -
        // otherwise it goes negative, wraps around and reports the last
        // dot, and the first auto-scroll tick jumps to the end.
        const pos = Math.max(0, scrollLeft - startOffsetRef.current);
        const raw = Math.floor((pos + 1) / pitch);
        return ((raw % totalCards) + totalCards) % totalCards;
    }, [totalCards]);

    // Where the copies start. Everything from here on shows the same
    // reviews as the start of the track.
    const loopStartAt = React.useCallback(
        () => startOffsetRef.current + totalCards * pitchRef.current,
        [totalCards]
    );

    // Auto-scroll - one review to the right every 4 seconds, endlessly.
    React.useEffect(() => {
        if (isPaused || isMobile) return;

        const interval = setInterval(() => {
            const el = scrollRef.current;
            if (!el) return;
            const pitch = pitchRef.current;
            const next = (currentDotFor(el.scrollLeft) + 1) % totalCards;
            // Wrapping: scroll onto the copies first. They show the same
            // reviews as the start, so the snap back is invisible.
            const target = next === 0 ? loopStartAt() : startOffsetRef.current + next * pitch;
            el.scrollTo({ left: target, behavior: 'smooth' });
        }, 4000); // Scroll every 4 seconds

        return () => clearInterval(interval);
    }, [isPaused, isMobile, currentDotFor, loopStartAt, totalCards]);

    // Re-measure when the track is laid out or the viewport changes.
    React.useEffect(() => {
        measureLayout();
        window.addEventListener('resize', measureLayout);
        return () => window.removeEventListener('resize', measureLayout);
    }, [measureLayout, totalCards]);

    // Update the dot indicator, and snap the track back when it reaches the
    // copied cards.
    React.useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        const handleScroll = () => {
            const loopStart = loopStartAt();
            // The copied cards show the same reviews as the start of the
            // track, so moving back to the matching position changes
            // nothing on screen - it only makes the loop endless.
            if (scrollContainer.scrollLeft >= loopStart - 1) {
                const now = Date.now();
                if (now - lastLoopResetRef.current > 250) {
                    lastLoopResetRef.current = now;
                    scrollContainer.scrollTo({
                        left: scrollContainer.scrollLeft - totalCards * pitchRef.current,
                        behavior: 'instant'
                    });
                    return;
                }
            }
            setCurrentIndex(currentDotFor(scrollContainer.scrollLeft));
        };

        scrollContainer.addEventListener('scroll', handleScroll, { passive: true });

        return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }, [currentDotFor, loopStartAt]);

    // Every review has a position of its own, because the copied cards make
    // the end of the track reachable.
    const scrollToReview = (index: number) => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({
                left: startOffsetRef.current + index * pitchRef.current,
                behavior: 'smooth'
            });
        }
    };

    const handleDotClick = (index: number) => {
        scrollToReview(index);
    };

    const handleScrollLeft = () => {
        if (scrollRef.current) {
            const dot = currentDotFor(scrollRef.current.scrollLeft);
            scrollToReview((dot - 1 + totalCards) % totalCards);
        }
    };

    const handleScrollRight = () => {
        const el = scrollRef.current;
        if (!el) return;
        const dot = currentDotFor(el.scrollLeft);
        const next = (dot + 1) % totalCards;
        if (next === 0) {
            // Wrapping: scroll onto the copies, then the scroll handler
            // snaps back to the start - both show the same reviews.
            el.scrollTo({ left: loopStartAt(), behavior: 'smooth' });
        } else {
            scrollToReview(next);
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

            {/* How many of TripAdvisor's reviews are shown here. The number is
                stated so the visible page and the structured data agree. When
                not all of them are here, the sentence is a link to the rest on
                TripAdvisor: every one of the 20 is a 5-star review, so the
                click is worth making, and "17 of 20" would only raise a
                question the reader cannot answer. */}
            <p className="text-center text-xs md:text-sm text-gray-500 mt-2 mb-0">
                {TRIPADVISOR_REVIEW_COUNT === TRIPADVISOR_TOTAL ? (
                    `All ${TRIPADVISOR_TOTAL} reviews on TripAdvisor`
                ) : (
                    <a
                        href={TRIPADVISOR_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                    >
                        {`Read all ${TRIPADVISOR_TOTAL} reviews on TripAdvisor`}
                    </a>
                )}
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
                        scrollbarWidth: 'none', 
                        msOverflowStyle: 'none'
                    }}
                >
                    {/* The reviews, then copies of the first ones. The copies
                        are what let the last review reach the front of the
                        track and make the loop seamless. They are hidden
                        from screen readers so the reviews are not read
                        twice. */}
                    {reviews.map((review, index) => (
                        <ReviewCard 
                            key={`review-${index}`} 
                            review={review} 
                        />
                    ))}
                    {isMounted && reviews.slice(0, Math.min(cloneCount, totalCards)).map((review, index) => (
                        <ReviewCard
                            key={`review-copy-${index}`}
                            review={review}
                            isCopy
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
