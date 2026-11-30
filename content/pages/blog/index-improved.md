---
title: Blog (Improved)
slug: /blog-improved
isDraft: true
numOfPostsPerPage: 12
enableSearch: false
topSections:
  - title:
      text: Featured Posts
      color: text-dark
      type: TitleBlock
      styles:
        self:
          textAlign: left
    subtitle: Discover inspiring stories from our eco-adventures
    posts:
      - content/pages/blog/yunnan-hidden-villages.md
      - content/pages/blog/spring-wildflowers-yunnan.md
      - content/pages/blog/carbon-conscious-yunnan-travel.md
      - content/pages/blog/sustainable-lodging-yunnan.md
      - content/pages/blog/yunnan-birdwatching-seasons.md
    showThumbnail: true
    showExcerpt: true
    showDate: true
    showAuthor: true
    variant: carousel
    colors: bg-light-fg-dark
    styles:
      self:
        padding:
          - pt-10
          - pb-8
          - pl-4
          - pr-4
        justifyContent: flex-start
    type: FeaturedPostsSection
    hoverEffect: move-up
  - title:
      text: Browse the Blog
      color: text-dark
      type: TitleBlock
      styles:
        self:
          textAlign: left
    subtitle: Filter stories by topic
    categories:
      - slug: all
        label: All
      - slug: travel-tips
        label: Travel Tips
      - slug: nature-wildlife
        label: Nature & Wildlife
      - slug: cultural-heritage
        label: Cultural Heritage
      - slug: sustainability
        label: Sustainability
    posts:
      - content/pages/blog/yunnan-hidden-villages.md
      - content/pages/blog/spring-wildflowers-yunnan.md
      - content/pages/blog/carbon-conscious-yunnan-travel.md
      - content/pages/blog/local-guides-stories.md
      - content/pages/blog/yunnan-birdwatching-seasons.md
      - content/pages/blog/first-year-sustainable-ecotourism-yunnan.md
      - content/pages/blog/discovering-naxi-culinary-traditions.md
      - content/pages/blog/sustainable-lodging-yunnan.md
      - content/pages/blog/tea-horse-road-adventure.md
    showThumbnail: true
    showExcerpt: true
    showDate: true
    showAuthor: true
    showFilter: true
    showStatus: true
    variant: three-col-grid
    colors: bg-light-fg-dark
    styles:
      self:
        padding:
          - pt-8
          - pb-10
          - pl-4
          - pr-4
        justifyContent: flex-start
    type: BlogFilterSection
    hoverEffect: move-up
  - type: GenericSection
    title:
      text: Ready for Your Yunnan Adventure?
      color: text-light
      styles:
        self:
          textAlign: center
          fontWeight: 400
    subtitle: Join us in the Yunnan highlands for an unforgettable eco-experience. We offer curated ecoexperiences for individuals, families, schools, and corporate groups.
    colors: bg-dark-fg-light
    styles:
      self:
        justifyContent: center
        padding:
          - pt-16
          - pb-16
    actions:
      - type: Button
        label: Explore Our Ecotours
        altText: View our ecotour offerings
        url: /ecotours
        showIcon: false
        icon: arrowRight
        iconPosition: right
        style: primary
        elementId: ''
      - type: Button
        label: Partner With Us
        altText: Learn about partnership opportunities
        url: /partner-with-us
        showIcon: false
        icon: arrowRight
        iconPosition: right
        style: secondary
        elementId: ''
  - type: GenericSection
    title:
      type: TitleBlock
      text: Cloud Mountain
      color: text-dark
    subtitle: Your Sustainable Travel Companion
    text: >
      We are dedicated to providing exceptional travel experiences that support
      local communities and sustainable development in some of the most
      vulnerable areas of Yunnan province, China. Learn more about our mission
      and team.
    actions:
      - type: Button
        label: About Us
        url: /why-us
        icon: arrowRight
        iconPosition: right
        style: secondary
    media:
      type: ImageBlock
      url: /images/pages/home/about-us-banner-opt.webp
      altText: Cloud Mountain Ecotours and Nature Education
    badge:
      type: Badge
      label: About Us
      color: text-primary
    colors: bg-light-fg-dark
    styles:
      self:
        alignItems: center
        flexDirection: row-reverse
        padding:
          - pt-8
          - pb-8
          - pl-2
          - pr-2
        justifyContent: center
styles:
  title:
    textAlign: center
seo:
  metaTitle: Stories from the Yunnan Highlands | Cloud Mountain
  metaDescription: >-
    Field notes, conservation work, and cultural encounters from our small-
    group ecotours in Lijiang, Shangri-La, Dali, and Kunming. Browse by
    topic: cultural heritage, nature and wildlife, sustainability, and travel
    tips for planning your own Yunnan trip.
  socialImage: /images/shared/brand/cm-social-preview.webp
  type: Seo
type: PostFeedLayout
bottomSections: []
postFeed: null
---