---
type: PageLayout
title: Plan your Yunnan programme
sections:
  - type: EcotoursHeroSection
    media:
      url: /images/pages/ecotours-listing/HERO-Ecotours.webp
      altText: Explore the stunning landscapes of Yunnan with Cloud Mountain EcoTours. From alpine wetlands to ancient forests, authentic nature experiences await.
  - type: GenericSection
    title:
      type: TitleBlock
      text: Plan your Yunnan programme
      color: text-dark
      styles:
        self:
          textAlign: center
    subtitle: ''
    text: "<div style=\"text-align: center\">Tell us the dates, group size and interests you have in mind. We will reply within 24 hours!</div>\n\n"
    actions: []
    media:
      type: ImageBlock
      altText: ''
    badge:
      type: Badge
      label: ''
      color: text-primary
    colors: bg-light-fg-dark
    styles:
      self:
        alignItems: center
        justifyContent: center
        flexDirection: col
        padding:
          - pt-10
          - pl-7
          - pb-2
          - pr-7
      subtitle:
        textAlign: center
  - type: GenericSection
    title:
      type: TitleBlock
      text: ''
      color: text-dark
      styles:
        self:
          textAlign: center
    subtitle: ''
    text: '<span style="font-size: 0.9em; font-style: italic; font-weight: bold; text-align: center; display: block;">We collect your name, email address, phone number and the trip details you share with us, and where applicable, we pass them to our partnered licensed travel agency that contracts with you. We do not sell your data. Full details in our [Privacy Notice](/privacy/).</span>'
    actions: []
    media:
      type: ImageBlock
      altText: ''
    colors: bg-light-fg-dark
    styles:
      self:
        alignItems: center
        justifyContent: center
        padding:
          - pt-5
          - pb-0
  - type: GenericSection
    title:
      type: TitleBlock
      text: ''
      color: text-dark
      styles:
        self:
          textAlign: left
    subtitle: ''
    text: ''
    actions: []
    media:
      type: FormBlock
      fields:
        - type: TextFormControl
          name: tourName
          label: EcoTour Name
          hideLabel: false
          placeholder: 'e.g., Yunnan Four Kingdoms, or describe what you are looking for'
          isRequired: false
        - type: SelectFormControl
          name: travelers
          label: Number of Travelers
          hideLabel: false
          options:
            - label: 1 person
              value: 1
            - label: 2 people
              value: 2
            - label: 3 people
              value: 3
            - label: 4 people
              value: 4
            - label: 5 people
              value: 5
            - label: 6 people
              value: 6
            - label: 7+ people (please specify in message)
              value: 7+
          isRequired: true
        - type: TextFormControl
          name: preferredDate
          label: Approximate Travel Dates
          hideLabel: false
          placeholder: 'e.g., May 2027 or June 15-22'
          isRequired: false
        - type: TextFormControl
          name: name
          label: Your Name
          hideLabel: false
          placeholder: ''
          isRequired: true
        - type: EmailFormControl
          name: email
          label: Email Address
          hideLabel: false
          placeholder: ''
          isRequired: true
        - type: TextFormControl
          name: phone
          label: Phone / WhatsApp / WeChat (Optional)
          hideLabel: false
          placeholder: ''
          isRequired: false
        - type: TextareaFormControl
          name: message
          label: Additional Information
          hideLabel: false
          placeholder: "Please share any questions, special requirements, or any specific interests you have."
          isRequired: false
      submitButton:
        type: SubmitButtonFormControl
        label: Send My Trip Brief
        showIcon: false
        icon: arrowRight
        iconPosition: right
      styles:
        self:
          padding:
            - pt-0
            - pb-12
            - pl-0
            - pr-0
          justifyContent: center
          margin: auto
    badge:
      type: Badge
      label: ''
      color: text-primary
    colors: bg-light-fg-dark
    styles:
      self:
        alignItems: center
        justifyContent: center
        padding:
          - pt-10
          - pb-4
          - pl-4
          - pr-4
  - type: FeaturedItemsSection
    title:
      type: TitleBlock
      text: Prefer to Contact Us Directly?
      color: text-primary
      styles:
        self:
          textAlign: center
    subtitle: ''
    items:
      - type: FeaturedItem
        title: Lynne Lyu
        tagline: ''
        subtitle: ''
        text: |
          **Email:** [lynne@cloudmountain.top](mailto:lynne@cloudmountain.top)

          **Tel/WhatsApp/WeChat:** [0086 19813252518](tel:+8619813252518)
        image:
          type: ImageBlock
          url: /images/shared/presets/Lynne2.webp
          altText: Lynne Lyu - Cofounder of Lijiang Cloud Mountain Education
          styles:
            self:
              borderRadius: x-large
        actions: []
        colors: bg-light-fg-dark
        styles:
          self:
            padding:
              - pt-4
              - pl-4
              - pb-4
              - pr-4
            borderRadius: x-large
            flexDirection: col
            textAlign: center
      - type: FeaturedItem
        title: Lukasz Madrzynski
        tagline: ''
        subtitle: ''
        text: |
          **Email:** [lukas@cloudmountain.top](mailto:lukas@cloudmountain.top)

          **Tel/WhatsApp/WeChat:** [0086 18687958551](tel:+8618687958551)
        image:
          type: ImageBlock
          url: /images/shared/presets/Lukas2.webp
          altText: Lukasz Madrzynski - Cofounder of Lijiang Cloud Mountain Education
          styles:
            self:
              borderRadius: x-large
        actions: []
        colors: bg-light-fg-dark
        styles:
          self:
            padding:
              - pt-4
              - pl-4
              - pb-4
              - pr-4
            borderRadius: x-large
            flexDirection: col
            textAlign: center
    actions: []
    variant: two-col-grid
    colors: bg-neutral-fg-dark
    styles:
      self:
        padding:
          - pt-8
          - pl-8
          - pb-8
          - pr-8
        justifyContent: center
      subtitle:
        textAlign: center
  - type: DividerSection
    title: Divider
    elementId: ''
    colors: bg-neutral-fg-dark
    styles:
      self:
        padding:
          - pt-4
          - pl-4
          - pb-4
          - pr-4

  - type: FeaturedItemsSection
    title:
      type: TitleBlock
      text: Our Popular EcoTours
      color: text-dark
      styles:
        self:
          textAlign: center
          padding:
            - pt-6
            - pb-6
    subtitle: ''
    items:
      - type: EcotourCard
        title: Naxi Heritage Walk
        tagline: Half-Day | Cultural Heritage Walk
        subtitle: from $48 per person
        text: >-
          Wander through a UNESCO World Heritage Site where ancient Naxi culture comes alive. Discover hidden courtyards, bustling markets, and panoramic mountain views on this immersive half-day journey.
        image:
          type: ImageBlock
          url: /images/tours/lijiang-old-town/card.webp
          altText: Naxi Heritage Walk EcoTour Lijiang - Cloud Mountain
          elementId: ''
          styles:
            self:
              borderRadius: x-large
        actions:
          - type: Button
            label: Learn More
            altText: ''
            url: /lijiang-old-town-ecotour/
            showIcon: false
            icon: arrowRight
            iconPosition: right
            style: secondary
            elementId: ''
        colors: bg-neutralAlt-fg-dark
        styles:
          self:
            padding:
              - pt-4
              - pl-4
              - pb-4
              - pr-4
            borderRadius: x-large
            flexDirection: col
            justifyContent: center
            textAlign: left
            margin:
              - ml-1
              - mr-1
      - type: EcotourCard
        title: 'Hidden Jade Dragon'
        tagline: One Day | Off-the-beaten-path
        subtitle: from $192 per person
        text: >
          Leave the tourist trails behind! Join a nature conservation patrol through sacred mountains, visit hidden villages, and share a traditional meal with local Yi minority family on this off-the-beaten-path adventure.

        image:
          type: ImageBlock
          url: /images/tours/hidden-jade-dragon/card.webp
          altText: Hidden Jade Dragon EcoTour Lijiang - Off the Beaten Path Adventure
          elementId: ''
          styles:
            self:
              borderRadius: x-large
        actions:
          - type: Button
            label: Learn More
            altText: ''
            url: /hidden-jade-dragon-ecotour
            showIcon: false
            icon: arrowRight
            iconPosition: right
            style: secondary
            elementId: ''
        colors: bg-neutralAlt-fg-dark
        styles:
          self:
            padding:
              - pt-4
              - pl-4
              - pb-4
              - pr-4
            borderRadius: x-large
            flexDirection: col
            justifyContent: center
            textAlign: left
            margin:
              - ml-1
              - mr-1
      - type: EcotourCard
        title: Yunnan Himalaya Foothills
        tagline: Eight Days | Deep North Expedition
        subtitle: Price on request
        text: >-
          Climb deeper into the Himalayan Plateau. Follow the source waters of the mighty Mekong and Yangtze rivers past Naxi, Yi and Lisu villages and rare ecosystems to the sacred Tibetan Mount Kawagebo.
        image:
          type: ImageBlock
          url: /images/tours/himalaya-foothills/card.webp
          altText: Meili Snow Mountain, the snow-capped range at dawn
          elementId: ''
          styles:
            self:
              borderRadius: x-large
        actions:
          - type: Button
            label: Learn More
            altText: ''
            url: /yunnan-himalaya-foothills-ecotour
            showIcon: false
            icon: arrowRight
            iconPosition: right
            style: secondary
            elementId: ''
        colors: bg-neutralAlt-fg-dark
        styles:
          self:
            padding:
              - pt-4
              - pl-4
              - pb-4
              - pr-4
            borderRadius: x-large
            flexDirection: col
            justifyContent: center
            textAlign: left
            margin:
              - ml-1
              - mr-1
    actions:
      - type: Button
        label: View All EcoTours
        altText: ''
        url: /ecotours
        showIcon: false
        icon: arrowRight
        iconPosition: right
        style: primary
        elementId: ''
    elementId: ''
    variant: three-col-grid
    colors: bg-neutral-fg-dark
    styles:
      self:
        padding:
          - pb-4
          - pt-6
          - pl-2
          - pr-2
        justifyContent: center
        margin:
          - mt-0
      subtitle:
        textAlign: center
        fontWeight: 700

  - type: DividerSection
    title: Divider
    elementId: ''
    colors: bg-neutral-fg-dark
    styles:
      self:
        padding:
          - pt-4
          - pl-4
          - pb-4
          - pr-4
  - type: GenericSection
    title:
      type: TitleBlock
      text: Follow Our Adventures
      color: text-dark
      styles:
        self:
          textAlign: center
    subtitle: ''
    text: "<div style=\"text-align: center\">Stay up-to-date on our latest ecotours and projects in Yunnan, see stunning photos and videos from our travels, and get inspired for your own adventure by following us on social media:</div>\n\n"
    actions:
      - type: Link
        label: Instagram
        altText: Instagram
        url: 'https://www.instagram.com/cloud.mountain.ecotours/'
        showIcon: true
        icon: instagram
        iconPosition: left
        style: secondary
        elementId: ''
      - type: Link
        label: LinkedIn
        altText: LinkedIn
        url: 'https://www.linkedin.com/company/cloud-mountain-sustainability/'
        showIcon: true
        icon: linkedin
        iconPosition: left
        style: secondary
        elementId: ''
    media:
      type: ImageBlock
      altText: ''
    badge:
      type: Badge
      label: ''
      color: text-primary
    colors: bg-light-fg-dark
    styles:
      self:
        alignItems: center
        justifyContent: center
        flexDirection: col
        padding:
          - pt-7
          - pb-12
          - pl-3
          - pr-3
slug: /plan
isDraft: false
seo:
  type: Seo
  metaTitle: >-
    Plan Your Yunnan Programme
  metaDescription: >-
    Tell us your dates, group size and interests. We reply within 24 hours with an itinerary and
    the licensed agency that contracts, invoices and insures your trip.
  addTitleSuffix: true
  socialImage: /images/shared/brand/cm-social-preview.webp
  metaTags: []
---
