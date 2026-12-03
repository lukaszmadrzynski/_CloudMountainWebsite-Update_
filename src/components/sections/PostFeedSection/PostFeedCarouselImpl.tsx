import * as React from 'react';
import classNames from 'classnames';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import PostFeedItem from './PostFeedItem';

// This is the actual carousel implementation. It's only loaded when a
// PostFeedSection uses the `carousel` variant — see PostFeedSection/index.tsx
// for the React.lazy wrapper. This way the Swiper chunk (~1.85 MB) does not
// ship on pages that don't use the carousel.

export function PostFeedCarouselImpl(props) {
    const {
        posts = [],
        showThumbnail,
        showExcerpt,
        showDate,
        showAuthor,
        hasTopMargin,
        hasSectionTitle,
        hoverEffect,
        colors,
        hasAnnotations,
        annotatePosts
    } = props;
    const [swiper, setSwiper] = React.useState(null);
    const [activeIndex, setActiveIndex] = React.useState(0);
    const [isPlaying, setIsPlaying] = React.useState(true);

    // Map dots to visual pages, not raw post count. With 5 posts at
    // slidesPerView=3 the user sees 2 real pages, so 2 dots — no "stuck in the
    // middle" feel when the active dot lands between them.
    const slidesPerView = swiper ? (swiper.params.slidesPerView || 1) : 3;
    const totalPages = Math.max(1, Math.ceil(posts.length / slidesPerView));
    // `activeIndex` is the single source of truth for the dot highlight. It is
    // read here (rather than swiper.activeIndex) so the state that
    // `onSlideChange` writes is also the state that is used.
    const activePage = Math.min(totalPages - 1, Math.floor(activeIndex / slidesPerView));

    // WCAG 2.2.2: the carousel starts moving by itself, so it needs a pause
    // control a keyboard user can reach. Pausing on mouse hover is not enough.
    const toggleAutoplay = () => {
        if (!swiper || !swiper.autoplay) return;
        if (isPlaying) {
            swiper.autoplay.stop();
        } else {
            swiper.autoplay.start();
        }
        setIsPlaying(!isPlaying);
    };

    if (posts.length === 0) {
        return null;
    }
    return (
        <div className={classNames('relative', 'w-full', 'overflow-visible', { 'mt-12': hasTopMargin })}>
            <div className="overflow-visible w-full pt-4 pb-4">
                <Swiper
                    onSwiper={setSwiper}
                    onSlideChange={(s) => setActiveIndex(s.activeIndex)}
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={24}
                    slidesPerView={1}
                    breakpoints={{
                        640: { slidesPerView: 2, spaceBetween: 20 },
                        1024: { slidesPerView: 3, spaceBetween: 24 }
                    }}
                    navigation
                    autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                    loop={posts.length >= 3}
                    className="pb-0 w-full"
                >
                {posts.map((post, index) => (
                    <SwiperSlide key={index} className="w-full overflow-visible">
                        <PostFeedItem
                            post={post}
                            showThumbnail={showThumbnail}
                            showExcerpt={showExcerpt}
                            showDate={showDate}
                            showAuthor={showAuthor}
                            hasSectionTitle={hasSectionTitle}
                            hoverEffect={hoverEffect}
                            sectionColors={colors}
                            hasAnnotations={hasAnnotations}
                        />
                    </SwiperSlide>
                ))}
                </Swiper>
            </div>
            {posts.length > 1 && (
                <div className="flex items-center justify-center gap-4 mt-6 pb-4">
                    <button
                        onClick={() => swiper?.slidePrev()}
                        className="w-10 h-10 flex items-center justify-center cursor-pointer hover:opacity-60 transition-opacity text-dark"
                        aria-label="Previous slide"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="15 18 9 12 15 6"></polyline>
                        </svg>
                    </button>
                    <div className="flex items-center gap-2">
                        {Array.from({ length: totalPages }).map((_, index) => (
                            <button
                                type="button"
                                key={index}
                                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${index === activePage ? 'bg-primary w-3' : 'bg-gray-300 hover:bg-gray-400'}`}
                                onClick={() => swiper?.slideTo(index * slidesPerView)}
                                aria-label={`Go to slide ${index + 1} of ${totalPages}`}
                                aria-current={index === activePage ? 'true' : undefined}
                            />
                        ))}
                    </div>
                    <button
                        onClick={() => swiper?.slideNext()}
                        className="w-10 h-10 flex items-center justify-center cursor-pointer hover:opacity-60 transition-opacity text-dark"
                        aria-label="Next slide"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </button>
                    <button
                        type="button"
                        onClick={toggleAutoplay}
                        className="w-10 h-10 flex items-center justify-center cursor-pointer hover:opacity-60 transition-opacity text-dark"
                        aria-label={isPlaying ? 'Pause the carousel' : 'Play the carousel'}
                    >
                        {isPlaying ? (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="9" y1="6" x2="9" y2="18"></line>
                                <line x1="15" y1="6" x2="15" y2="18"></line>
                            </svg>
                        ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 6 18 12 9 18"></polyline>
                            </svg>
                        )}
                    </button>
                </div>
            )}
        </div>
    );
}
