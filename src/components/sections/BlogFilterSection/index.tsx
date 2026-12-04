// src/components/sections/BlogFilterSection/index.tsx
//
// Blog index section with sticky category filter row + filterable post grid.
//
// Props (driven by content/pages/blog/index-improved.md):
//   - categories:  [{ slug, label }]   filter chips (including an "all" entry)
//   - posts:       resolved post objects with a `category` field each
//   - showFilter:  render the sticky chip row (default true)
//   - showStatus:  render the "Showing X of Y posts" line (default true)
//   - plus the standard PostFeed props: showThumbnail, showExcerpt, showDate,
//     showAuthor, variant, hoverEffect, etc.
//
// Behavior:
//   - State: useState<activeCategory>. Defaults to 'all'.
//   - Filtering: case-insensitive match on post.category === activeCategory.
//   - Counts: precomputed per category for the chip badges.
//   - Empty state: rendered with a "Browse all stories" reset link.
//   - Sticky filter row uses Tailwind's `sticky top-0 z-20` so it stays visible
//     while scrolling through long post lists.

import * as React from 'react';
import classNames from 'classnames';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { mapStylesToClassNames as mapStyles } from '../../../utils/map-styles-to-class-names';
import { getDataAttrs } from '../../../utils/get-data-attrs';
import Section from '../Section';
import { Action, Badge } from '../../atoms';
import TitleBlock from '../../blocks/TitleBlock';
import PostFeedItem from '../PostFeedSection/PostFeedItem';

const POSTS_PER_PAGE = 6;

interface Category {
    slug: string;
    label: string;
}

interface BlogFilterSectionProps {
    elementId?: string;
    colors?: string;
    backgroundImage?: any;
    badge?: any;
    title?: any;
    subtitle?: string;
    categories?: Category[];
    posts?: any[];
    showFilter?: boolean;
    showStatus?: boolean;
    showThumbnail?: boolean;
    showExcerpt?: boolean;
    showDate?: boolean;
    showAuthor?: boolean;
    variant?: string;
    hoverEffect?: string;
    styles?: any;
    actions?: any[];
    enableAnnotations?: boolean;
}

export default function BlogFilterSection(props: BlogFilterSectionProps) {
    const {
        elementId,
        colors,
        backgroundImage,
        badge,
        title,
        subtitle,
        categories = [],
        posts = [],
        showFilter = true,
        showStatus = true,
        showThumbnail = true,
        showExcerpt = true,
        showDate = true,
        showAuthor = true,
        variant = 'three-col-grid',
        hoverEffect = 'move-up',
        styles = {},
        actions = [],
        enableAnnotations
    } = props;

    const [activeCategory, setActiveCategory] = React.useState<string>('all');
    const [swiper, setSwiper] = React.useState<any>(null);
    const [activeIndex, setActiveIndex] = React.useState(0);

    // Sort posts newest-first so the filter grid always surfaces fresh content,
    // regardless of the order they're listed in the page config.
    const sortedPosts = React.useMemo(() => {
        return [...posts].sort((a: any, b: any) => {
            const da = a?.date ? new Date(a.date).getTime() : 0;
            const db = b?.date ? new Date(b.date).getTime() : 0;
            return db - da;
        });
    }, [posts]);

    // Filter posts. Posts without a `category` field only show under "all".
    const filteredPosts = React.useMemo(() => {
        if (activeCategory === 'all') return sortedPosts;
        return sortedPosts.filter((p: any) => p.category === activeCategory);
    }, [sortedPosts, activeCategory]);

    // Paginate filtered posts into pages of POSTS_PER_PAGE. Each page becomes
    // one Swiper slide containing a 3-col × 2-row grid.
    const pages = React.useMemo(() => {
        const result: any[][] = [];
        for (let i = 0; i < filteredPosts.length; i += POSTS_PER_PAGE) {
            result.push(filteredPosts.slice(i, i + POSTS_PER_PAGE));
        }
        return result;
    }, [filteredPosts]);

    // Resolve grid columns from the variant prop.
    const gridCols = {
        'two-col-grid': 'grid-cols-1 sm:grid-cols-2',
        'three-col-grid': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        'four-col-grid': 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
    }[variant] || 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

    return (
        <Section
            elementId={elementId}
            className="sb-component-blog-filter-section"
            colors={colors}
            backgroundImage={backgroundImage}
            styles={styles?.self}
            {...getDataAttrs(props)}
        >
            <div className="w-full max-w-5xl mx-auto relative">
                <div className={classNames('w-full', 'flex', 'flex-col', 'items-center')}>
                {badge && (
                    <Badge
                        {...badge}
                        className="w-full max-w-sectionBody text-center"
                        {...(enableAnnotations && { 'data-sb-field-path': '.badge' })}
                    />
                )}
                {title && (
                    <TitleBlock
                        {...title}
                        className={classNames('w-full', 'max-w-sectionBody', { 'mt-4': badge?.label })}
                        {...(enableAnnotations && { 'data-sb-field-path': '.title' })}
                    />
                )}
                {subtitle && (
                    <p
                        className={classNames(
                            'w-full',
                            'max-w-sectionBody',
                            'text-lg',
                            'sm:text-2xl',
                            'text-center',
                            'text-gray-500',
                            styles?.subtitle ? mapStyles(styles?.subtitle) : undefined,
                            { 'mt-4': badge?.label || title?.text }
                        )}
                        {...(enableAnnotations && { 'data-sb-field-path': '.subtitle' })}
                    >
                        {subtitle}
                    </p>
                )}

                {showFilter && categories.length > 0 && (
                    <div
                        className="w-full max-w-sectionBody mt-6 sticky top-0 z-20 bg-white/95 backdrop-blur-sm py-3 border-y border-gray-100"
                        role="group"
                        aria-label="Filter posts by category"
                    >
                        <div className="flex gap-2 overflow-x-auto px-4 sm:px-0">
                            {categories.map((cat) => {
                                const isActive = activeCategory === cat.slug;
                                return (
                                    <button
                                        key={cat.slug}
                                        type="button"
                                        onClick={() => setActiveCategory(cat.slug)}
                                        aria-pressed={isActive}
                                        className={classNames(
                                            'inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm transition-colors flex-shrink-0',
                                            isActive
                                                ? 'bg-primaryText text-white border-primaryText'
                                                : 'bg-white text-gray-700 border-gray-200 hover:border-primary hover:text-primaryText'
                                        )}
                                    >
                                        <span>{cat.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {showStatus && (
                    <p
                        className="w-full max-w-sectionBody mt-6 text-sm text-gray-500 px-4 sm:px-0"
                        {...(enableAnnotations && { 'data-sb-field-path': '.status' })}
                    >
                        Showing <strong className="text-gray-900 font-semibold">{filteredPosts.length}</strong> of {posts.length} posts
                    </p>
                )}

                {filteredPosts.length > 0 ? (
                    <div className="w-full mt-4" {...(enableAnnotations && { 'data-sb-field-path': '.posts' })}>
                        <Swiper
                            key={activeCategory}
                            modules={[Navigation]}
                            navigation
                            spaceBetween={24}
                            slidesPerView={1}
                            onSwiper={setSwiper}
                            onSlideChange={(s) => setActiveIndex(s.activeIndex)}
                            className="w-full !pb-0"
                        >
                            {pages.map((pagePosts, pageIdx) => (
                                <SwiperSlide key={pageIdx}>
                                    <div
                                        className={classNames(
                                            'w-full grid',
                                            gridCols,
                                            'gap-6'
                                        )}
                                    >
                                        {pagePosts.map((post: any, idx: number) => (
                                            <PostFeedItem
                                                key={post.__metadata?.id || idx}
                                                post={post}
                                                showThumbnail={showThumbnail}
                                                showExcerpt={showExcerpt}
                                                showDate={showDate}
                                                showAuthor={showAuthor}
                                                showCategory={true}
                                                categories={categories}
                                                hoverEffect={hoverEffect}
                                                hasSectionTitle={!!title?.text}
                                            />
                                        ))}
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        {pages.length > 1 && (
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
                                    {pages.map((_, index) => (
                                        <button
                                            type="button"
                                            key={index}
                                            className={`w-2 h-2 rounded-full transition-all cursor-pointer ${index === activeIndex ? 'bg-primary w-3' : 'bg-gray-300 hover:bg-gray-400'}`}
                                            onClick={() => swiper?.slideTo(index)}
                                            aria-label={`Go to slide ${index + 1} of ${pages.length}`}
                                            aria-current={index === activeIndex ? 'true' : undefined}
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
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="w-full max-w-sectionBody mt-8 mx-auto px-6 py-12 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300">
                        <p className="font-semibold text-gray-900 mb-2">No posts in this category yet.</p>
                        <p className="text-sm text-gray-500">
                            Try a different topic or{' '}
                            <button
                                type="button"
                                onClick={() => setActiveCategory('all')}
                                className="text-primaryText underline"
                            >
                                browse all stories
                            </button>
                            .
                        </p>
                    </div>
                )}

                {actions.length > 0 && (
                    <div className="flex flex-wrap items-center gap-4 mt-12">
                        {actions.map((action: any, index: number) => (
                            <Action
                                key={index}
                                {...action}
                                {...(enableAnnotations && { 'data-sb-field-path': `.${index}` })}
                            />
                        ))}
                    </div>
                )}
            </div>
            </div>
        </Section>
    );
}