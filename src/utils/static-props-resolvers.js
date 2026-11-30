import {
    getRootPagePath,
    resolveReferences,
    getAllPostsSorted,
    getAllNonFeaturedPostsSorted,
    getAllCategoryPostsSorted,
    getPagedItemsForPage,
    isPublished,
    mapDeepAsync
} from './data-utils';

export function resolveStaticProps(urlPath, data) {
    // get root path of paged path: /blog/page/2 => /blog
    const rootUrlPath = getRootPagePath(urlPath);
    const { __metadata, ...rest } = data.pages.find((page) => page.__metadata.urlPath === rootUrlPath);
    const props = {
        page: {
            __metadata: {
                ...__metadata,
                // override urlPath in metadata with paged path: /blog => /blog/page/2
                urlPath
            },
            ...rest
        },
        ...data.props
    };
    return mapDeepAsync(
        props,
        async (value, keyPath, stack) => {
            const objectType = value?.__metadata?.modelName;
            if (objectType && StaticPropsResolvers[objectType]) {
                const resolver = StaticPropsResolvers[objectType];
                return resolver(value, data, { keyPath, stack });
            }
            return value;
        },
        { postOrder: true }
    );
}

const StaticPropsResolvers = {
    PostLayout: (props, data, debugContext) => {
        return resolveReferences(props, ['author', 'category'], data.objects, debugContext);
    },
    PostFeedLayout: (props, data) => {
        const numOfPostsPerPage = props.numOfPostsPerPage ?? 10;
        let allPosts = getAllNonFeaturedPostsSorted(data.objects);
        if (!process.env.stackbitPreview) {
            allPosts = allPosts.filter(isPublished);
        }
        const paginationData = getPagedItemsForPage(props, allPosts, numOfPostsPerPage);
        const items = resolveReferences(paginationData.items, ['author', 'category'], data.objects);
        return {
            ...props,
            ...paginationData,
            items
        };
    },
    PostFeedCategoryLayout: (props, data) => {
        const categoryId = props.__metadata?.id;
        const numOfPostsPerPage = props.numOfPostsPerPage ?? 10;
        let allCategoryPosts = getAllCategoryPostsSorted(data.objects, categoryId);
        if (!process.env.stackbitPreview) {
            allCategoryPosts = allCategoryPosts.filter(isPublished);
        }
        const paginationData = getPagedItemsForPage(props, allCategoryPosts, numOfPostsPerPage);
        const items = resolveReferences(paginationData.items, ['author', 'category'], data.objects);
        return {
            ...props,
            ...paginationData,
            items
        };
    },
    RecentPostsSection: (props, data) => {
        let allPosts = getAllPostsSorted(data.objects);
        if (!process.env.stackbitPreview) {
            allPosts = allPosts.filter(isPublished);
        }
        allPosts = allPosts.slice(0, props.recentCount || 6);
        const recentPosts = resolveReferences(allPosts, ['author', 'category'], data.objects);
        return {
            ...props,
            posts: recentPosts
        };
    },
    FeaturedPostsSection: (props, data) => {
        // Get all posts and filter by isFeatured
        let allPosts = getAllPostsSorted(data.objects);
        if (!process.env.stackbitPreview) {
            allPosts = allPosts.filter(isPublished);
        }
        // Take only isFeatured posts (or first 2 if none are featured)
        let featuredPosts = allPosts.filter(post => post.isFeatured === true);
        if (featuredPosts.length === 0) {
            featuredPosts = allPosts.slice(0, 2);
        }
        const resolvedPosts = resolveReferences(featuredPosts, ['author', 'category'], data.objects);
        
        return {
            ...props,
            posts: resolvedPosts
        };
    },
    FeaturedPeopleSection: (props, data, debugContext) => {
        return resolveReferences(props, ['people'], data.objects, debugContext);
    },
    BlogFilterSection: (props, data, debugContext) => {
        // Resolve posts: the MD has posts: ['content/pages/blog/<slug>.md'] as
        // strings; turn them into actual post objects with author + category refs
        // resolved. Categories config is inline (slug + label) so no resolution.
        // Note: we resolve manually because BlogFilterSection is not in the
        // models registry, so isRefField('BlogFilterSection','posts') is false.
        // Also: globSync returns backslashes on Windows, but MD stores paths
        // with forward slashes — we register BOTH keys in fileToContent.
        const postsRaw = Array.isArray(props.posts) ? props.posts : [];
        const fileToContent = {};
        for (const o of data.objects) {
            const rawId = o.__metadata?.id;
            if (!rawId) continue;
            fileToContent[rawId] = o;
            fileToContent[rawId.replace(/\\/g, '/')] = o;
            if (o.__metadata?.normalizedId) fileToContent[o.__metadata.normalizedId] = o;
        }
        const resolvedPosts = postsRaw
            .map((id) => {
                if (!id) return null;
                const obj = fileToContent[id] || fileToContent[id.replace(/\\/g, '/')];
                if (!obj) return null;
                // Only resolve `author` (a file-path reference). Do NOT include
                // `category` here — `category` is a slug string ('cultural-heritage'),
                // NOT a file path. resolveReferences treats every string it sees
                // as an ID lookup, so passing it through would wipe category to
                // undefined. The slug is exactly what BlogFilterSection's
                // `post.category === cat.slug` matching needs.
                return resolveReferences(obj, ['author'], data.objects, debugContext);
            })
            .filter(Boolean);
        return {
            ...props,
            posts: resolvedPosts
        };
    }
};
