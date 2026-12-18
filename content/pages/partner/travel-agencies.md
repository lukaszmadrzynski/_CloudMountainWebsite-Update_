---
type: PageLayout
title: Travel Agency Partnership
pageTheme: sage
sections:
  - type: GenericSection
    title:
      type: TitleBlock
      text: ''
      color: text-dark
    subtitle: ''
    text: ''
    actions: []
    media:
      type: ImageBlock
      url: /images/pages/partner-with-us/partnership-travel-agencies-hero.webp
      altText: Travellers on a Yunnan programme Cloud Mountain ran for a Western travel agency, in front of prayer flags and the snow peaks of the Tibetan plateau
      # The photo is shown at the width of the text column below it.
      # 'max-w-sectionBody' caps it there on a wide screen, and the
      # source set lets the browser pick the file that fits the screen.
      className: w-full max-w-sectionBody
      useSrcSet: true
      sizes: "(max-width: 846px) 100vw, 846px"
    badge:
      type: Badge
      label: ''
      color: text-primary
    colors: bg-light-fg-dark
    styles:
      self:
        alignItems: center
        flexDirection: col-reverse
        padding:
          - pt-0
          - pb-2
        justifyContent: center
  - type: GenericSection
    title:
      type: TitleBlock
      text: Sell Yunnan With the Team That Runs the Programmes
      color: text-dark
      styles:
        self:
          textAlign: center
    subtitle: >
      Net partner rates, original photography, itineraries written by the
      people who guide them - and flagship multi-day routes rebuilt around
      your client's arrival city and dates.
    text: ''
    actions:
      - type: Button
        label: Request Partner Rates
        altText: Request partner rates for travel agencies
        url: '#partner-inquiry-form'
        style: primary
        showIcon: false
        elementId: ''
      - type: Button
        label: Browse the Programmes
        altText: See the flagship multi-day programmes
        url: '#flagship-programmes'
        style: secondary
        showIcon: false
        elementId: ''
    badge:
      type: Badge
      label: TRAVEL AGENCY PARTNERS
      color: text-primary
    colors: bg-light-fg-dark
    styles:
      self:
        alignItems: center
        justifyContent: center
        padding:
          - pt-5
          - pl-3
          - pr-3
          - pb-8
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
  - type: GenericSection
    title:
      type: TitleBlock
      text: Why Travel Agencies Choose Us
      color: text-dark
      styles:
        self:
          textAlign: center
    subtitle: >
      You bring the travellers. We bring the programme - and we already know
      the guide, the village and the best tea stop on the road.
    text: >
      Cloud Mountain has been designing and running small-group nature and
      culture programmes across northwest Yunnan for more than 12 years, with
      over 1,000 guests hosted. We work with agencies and operators worldwide
      who want a Yunnan programme that is genuinely different from the
      sightseeing tour their clients have already seen.
    actions:
      - type: Button
        label: Why Us
        altText: Why choose Cloud Mountain
        url: /why-us
        target: _blank
        showIcon: false
        icon: arrowRight
        iconPosition: right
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
        padding:
          - pt-8
          - pl-3
          - pr-3
          - pb-8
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
    elementId: flagship-programmes
    title:
      type: TitleBlock
      text: Three Flagship Programmes for Your Clients
      color: text-dark
      styles:
        self:
          textAlign: center
    subtitle: >
      The multi-day routes we run most often for agencies. Each one is sold as a
      complete itinerary in English, and each one can be rebuilt around your
      client's arrival city, their dates and the days they want to fill.
    items:
      - type: EcotourCard
        title: Yunnan Four Kingdoms
        tagline: Seven Days | Cultural Heritage Loop
        subtitle: Price on request
        text: >
          Trace Yunnan's ancient Tea Horse Road through four historical kingdoms and their distinct ethnic groups. Kunming, Dali, Lijiang, and Shangri-La, four kingdoms in seven days, a classic Yunnan experience.
        image:
          type: ImageBlock
          url: /images/tours/four-kingdoms/card.webp
          altText: Black Dragon Pond in Lijiang with Jade Dragon Snow Mountain and the historic Moon-Arch Bridge
        actions:
          - type: Button
            label: Learn More
            altText: ''
            url: /yunnan-four-kingdoms-ecotour
            target: _blank
            style: secondary
        styles:
          self:
            padding:
              - pt-4
              - pl-4
              - pb-4
              - pr-4
            borderRadius: x-large
            textAlign: left
            margin:
              - ml-1
              - mr-1
      - type: EcotourCard
        title: Yunnan Himalaya Foothills
        tagline: Eight Days | Deep North Expedition
        subtitle: Price on request
        text: >
          Climb deeper into Himalayan Plateau. Follow the source waters of mighty
          Mekong and Yangtze rivers passing Naxi, Yi, Lisu ethnic villages and rare
          ecosystems to the sacred Tibetan Mount Kawagebo.
        image:
          type: ImageBlock
          url: /images/tours/himalaya-foothills/card.webp
          altText: Meili Snow Mountain, the snow-capped range at dawn
        actions:
          - type: Button
            label: Learn More
            altText: ''
            url: /yunnan-himalaya-foothills-ecotour
            target: _blank
            style: secondary
        styles:
          self:
            padding:
              - pt-4
              - pl-4
              - pb-4
              - pr-4
            borderRadius: x-large
            textAlign: left
            margin:
              - ml-1
              - mr-1
      - type: EcotourCard
        title: Yunnan Endemic Birding
        tagline: Seven Days | Endemic Birding
        subtitle: Coming Soon - Contact us for details
        text: >
          A focused birding journey through Yunnan's 3 distinct ecosystems: alpine
          wetlands, temperate rainforests and subtropical valleys. Currently in
          development; contact us for itinerary details and pricing.
        image:
          type: ImageBlock
          url: /images/tours/endemic-birding/card.webp
          altText: Endemic Yunnan bird perched on mossy forest rock
        actions:
          - type: Button
            label: Contact Us
            altText: ''
            url: '#partner-inquiry-form'
            style: secondary
        styles:
          self:
            padding:
              - pt-4
              - pl-4
              - pb-4
              - pr-4
            borderRadius: x-large
            textAlign: left
            margin:
              - ml-1
              - mr-1
    variant: three-col-grid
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
      grid:
        margin:
          top: 40
  - type: GenericSection
    elementId: add-destinations-and-activities
    title:
      type: TitleBlock
      text: Add Destinations and Activities
      color: text-dark
      styles:
        self:
          textAlign: center
    subtitle: >
      A flagship route is the core. Everything else is added around it.
    text: |
      **Destinations.** Your clients land in a gateway city - Shanghai, Beijing, Guangzhou, Shenzhen, Chengdu or Xi'an. We arrange the arrival day, the departure day and the sightseeing: airport meet and greet, a local guide and a private vehicle.

      **Activities.** Any of our half-day to three-day programmes can be inserted into a flagship itinerary - a Naxi Heritage Walk on the afternoon a group reaches Lijiang, the Hidden Jade Dragon for a full day. See all programmes [here](/ecotours/ "target=_blank").

      **One quote.** Tell us which ones fit your dates and we price the route, the city days and the added activities together - so your client sees one figure and one contract, and you set your own selling price.
    actions: []
    sectionStyle: practical-info
    colors: bg-neutral-fg-dark
    styles:
      self:
        alignItems: center
        justifyContent: center
        padding:
          - pt-8
          - pl-3
          - pb-8
          - pr-3
      subtitle:
        textAlign: center
      text:
        textAlign: left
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
      text: What Every Partner Gets
      color: text-dark
      styles:
        self:
          textAlign: center
    subtitle: >
      The same six things, whichever market you sell to.
    items:
      - type: FeaturedItem
        align: center
        title: Net Partner Rates
        icon: /images/shared/partner-benefits/net-rates.png
        tagline: ''
        subtitle: ''
        text: >
          Partner rates on all nine published half-day and one-day programmes,
          and a quoted rate for every multi-day route, for the dates your
          clients travel.
      - type: FeaturedItem
        align: center
        title: A Named Programme Contact
        icon: /images/shared/partner-benefits/named-contact.png
        tagline: ''
        subtitle: ''
        text: >
          One person who knows your file, answers in English within one
          business day and stays with you from the first enquiry to the
          post-trip report.
      - type: FeaturedItem
        align: center
        title: Original Photography
        icon: /images/shared/partner-benefits/photography.png
        tagline: ''
        subtitle: ''
        text: >
          Our own photography, shot on our own routes, with no third-party
          stock and no watermarks - usable in your brochure, your site and
          your social channels.
      - type: FeaturedItem
        align: center
        title: Routes Only Agencies Can Sell
        icon: /images/shared/partner-benefits/exclusive-programmes.png
        tagline: ''
        subtitle: ''
        text: >
          The flagship route rebuilt around your client's arrival city and
          dates - a version that is not on the public site, quoted as one
          package.
      - type: FeaturedItem
        align: center
        title: Itineraries By Our Guides
        icon: /images/shared/partner-benefits/guide-itineraries.png
        tagline: ''
        subtitle: ''
        text: >
          Every programme is designed by the people who run it. The itinerary
          you sell is the itinerary we deliver, down to the meeting point and
          the walking time.
      - type: FeaturedItem
        align: center
        title: Marketing Support
        icon: /images/shared/partner-benefits/marketing-support.png
        tagline: ''
        subtitle: ''
        text: >
          Programme briefs, trip fact sheets, images and copy for your
          brochure and website - written for agents, with the conservation
          evidence in the brief.
    actions: []
    variant: three-col-grid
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
    elementId: sustainability
    title:
      type: TitleBlock
      text: ESG and Sustainability Benefits
      color: text-dark
      styles:
        self:
          textAlign: center
    subtitle: >
      A membership, an award and a conservation project in the places your
      clients visit.
    items:
      - type: FeaturedItem
        title: IUCN Credentials
        tagline: ''
        subtitle: ''
        text: >
          Cloud Mountain is an official partner of the IUCN Task Force on
          Nature Education and a member of the global #NatureForAll
          initiative. Our co-founder Lukasz Madrzynski is a member of the IUCN
          Commission on Education and Communication and a 2024 IUCN-CEC Asia
          Award winner.
      - type: FeaturedItem
        title: Conservation Where You Sell
        tagline: ''
        subtitle: ''
        text: >
          Our team designed and implemented UNDP-GEF conservation projects in
          northwest Yunnan, including the Community Wetland and Forest
          Conservation Project in Wenhai and the Community Conservation
          Project in Lashihai - the same wetland and lake your client visits.
          The conservation work and the tourist route are in one place.
      - type: FeaturedItem
        title: An Answer for Your Brochure
        tagline: ''
        subtitle: ''
        text: >
          The programme briefs we send you carry the credential and the
          projects, so the question your client asks has a specific answer
          instead of a slogan. If your client or your own reporting needs
          more, ask and we will send the evidence pack.
    actions: []
    variant: three-col-grid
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
  - type: KeyDetailsSection
    iconSize: lg
    subtitlePlacement: above
    title:
      type: TitleBlock
      text: How a Partnership Works
      color: text-dark
      styles:
        self:
          textAlign: center
    subtitle: >
      Four steps from your first email to the end of the trip.
    items:
      - icon: /images/shared/partnership-steps/step-1-enquiry.png
        title: Send us your enquiry
        subtitle: Step One
        highlight: >
          Tell us your market, your dates and the kind of traveller you are
          selling to. One business day, one reply.
      - icon: /images/shared/partnership-steps/step-2-brief.png
        title: Get the programme brief and rates
        subtitle: Step Two
        highlight: >
          We send the itinerary, the inclusions, the group size limit and the
          partner rate for your dates.
      - icon: /images/shared/partnership-steps/step-3-contract.png
        title: Contract with our licensed agency
        subtitle: Step Three
        highlight: >
          The licensed Yunnan agency issues the travel contract, the invoice
          and the travel insurance. We deliver the programme.
      - icon: /images/shared/partnership-steps/step-4-delivery.png
        title: We run it, you keep the client
        subtitle: Step Four
        highlight: >
          Our team delivers the programme in English with our local partners,
          and sends you a short report afterwards.
    colors: bg-neutral-fg-dark
    styles:
      self:
        padding:
          - pt-8
          - pl-3
          - pr-3
          - pb-8
        justifyContent: center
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
  - type: AccordionSection
    title:
      type: TitleBlock
      text: Travel Agency Partnership FAQs
      color: text-dark
    subtitle: >
      The questions every agency asks us first. Click on a question to reveal
      the answer.
    items:
      - type: AccordionItem
        question: >-
          What exactly does Cloud Mountain provide to my agency?
        answer: >-
          We design the programme, supply the itinerary and the marketing material, and deliver the trip in English with our local partners - guides, accommodation, meals, transport and site access included in the programme. The travel contract, the invoice and the travel insurance are issued by the licensed Yunnan travel agency that contracts with you, so you have a licensed counterparty on your side of the paperwork.
      - type: AccordionItem
        question: >-
          How do the commercial terms work?
        answer: >-
          Partner rates are quoted per programme and per departure date - net, so you set your own selling price. Nine published half-day and one-day programmes carry a per-person price on their own pages; the multi-day routes are quoted on request because the route, the guide allocation and the group size change the cost. Commission rates are set in the partner agreement, and we send the full rate sheet before you commit to anything.
      - type: AccordionItem
        question: >-
          Can my clients book these programmes directly with you?
        answer: >-
          Yes, and they do. The programmes listed on this site are also sold direct to travellers, which is why the route we rebuild for an agency is worth having: the same flagship itinerary shaped around your client's arrival city and dates, quoted as one package. That version is not on the public site - it is a partner offer.
      - type: AccordionItem
        question: >-
          How many people can be in a group?
        answer: >-
          Two to six. That cap is deliberate: it is what allows a single local specialist to deliver a genuinely deep day rather than a cattle drive, and it is why our TripAdvisor reviews keep mentioning guides who actually know the villages.
      - type: AccordionItem
        question: >-
          Do you run programmes outside Lijiang?
        answer: >-
          Yes. Our programmes cover Lijiang, Wenhai and the Lashi Lake wetlands, the Jade Dragon Snow Mountain area, Dali, Shangri-La and the Meili and Kawagebo region in far north-west Yunnan, including multi-day treks.
      - type: AccordionItem
        question: >-
          Can you build the trip around the city our clients fly into?
        answer: >-
          Yes, and it is the part we do most often. We arrange the arrival day, the departure day and the sightseeing in between in full: airport meet and greet, a local guide and a private vehicle. Shanghai, Beijing, Guangzhou, Shenzhen, Chengdu and Xi'an are the gateways we work with most, and those days are quoted together with the Yunnan programme rather than separately.
      - type: AccordionItem
        question: >-
          Can we add the shorter programmes to a multi-day itinerary?
        answer: >-
          Yes. Any of the half-day, one-day, two-day and three-day programmes can be inserted into a flagship itinerary - a Naxi Heritage Walk on the afternoon a group reaches Lijiang, the Hidden Jade Dragon for a full day, the Shangri-La Monkey Trip as a separate two-day block. We price the whole thing together, so your client sees one figure and one contract.
      - type: AccordionItem
        question: >-
          What language are the programmes delivered in?
        answer: >-
          In English, by our own team, in cooperation with our local partners. Our founders are both fluent in English and Chinese, and the guides we work with on the ground speak the local languages.
      - type: AccordionItem
        question: >-
          Do you support us with marketing?
        answer: >-
          Yes - original photography from our own routes, written programme briefs, trip fact sheets and itinerary copy for your brochure and website. We can also put your product name on a co-branded programme if you are selling a specific market.
      - type: AccordionItem
        question: >-
          What can I tell my clients about how responsible the trip is?
        answer: >-
          That our co-founder Lukasz Madrzynski is a member of the IUCN Commission on Education and Communication and a 2024 IUCN-CEC Asia Award winner, that Cloud Mountain is an official partner of the IUCN Task Force on Nature Education and a member of the global #NatureForAll initiative, and that our team designed and implemented UNDP-GEF conservation projects in the wetlands and villages the programmes visit - including the Community Wetland and Forest Conservation Project in Wenhai and the Community Conservation Project in Lashihai. The programme briefs we send you carry it. If your client or your own reporting needs more, ask and we will send the evidence pack.
      - type: AccordionItem
        question: >-
          How quickly do you answer a partner enquiry?
        answer: >-
          Within one business day. If you need a rate for a specific date and group size, tell us both in the enquiry and we will come back with a number rather than a brochure.
    colors: bg-neutral-fg-dark
    styles:
      self:
        padding:
          - pt-8
          - pl-4
          - pb-8
          - pr-4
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
    elementId: partner-inquiry-form
    title:
      type: TitleBlock
      text: Request Partner Rates
      color: text-dark
      styles:
        self:
          textAlign: center
    subtitle: >
      Tell us your market, your dates and your group size. We reply within one
      business day.
    text: ''
    actions: []
    media:
      type: FormBlock
      elementId: travel-agency-partner-form
      styles:
        self:
          justifyContent: center
      fields:
        - type: SelectFormControl
          name: partnershipType
          label: Partnership Inquiry Type
          hideLabel: false
          defaultValue: travel-agencies
          options:
            - label: For Travel Agencies
              value: travel-agencies
            - label: For Schools & Education
              value: schools
            - label: For Businesses & Corporate Groups
              value: corporate
            - label: For Sustainability Consulting
              value: consulting
          isRequired: true
        - type: TextFormControl
          name: companyName
          label: Your Agency Name
          hideLabel: false
          placeholder: ''
          isRequired: true
        - type: TextFormControl
          name: contactPerson
          label: Contact Person Name and Position
          hideLabel: false
          placeholder: ''
          isRequired: true
        - type: EmailFormControl
          name: email
          label: Email Address
          hideLabel: false
          placeholder: ''
          isRequired: true
        - type: TextareaFormControl
          name: message
          label: Target Market, Dates and Group Size
          hideLabel: false
          placeholder: 'For example: German market, 10-12 travellers, October and April departures.'
          isRequired: false
      submitButton:
        type: SubmitButtonFormControl
        label: Request Partner Rates
        showIcon: false
        icon: arrowRight
        iconPosition: right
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
          - pb-4
          - pl-4
          - pr-4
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
    text: We value your privacy. Your details go only to the agency that
      contracts with you and the local partners needed to deliver your programme.
      We never sell your data.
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
          - pt-0
          - pb-0
      text:
        textAlign: center
        fontStyle: italic
        fontWeight: 600
        fontSize: small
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
      text: Talk to Us Directly
      color: text-primary
      styles:
        self:
          textAlign: center
    subtitle: >
      Two founders, no account manager in between.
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
      text: Other Ways to Partner With Us
      color: text-dark
      styles:
        self:
          textAlign: center
    subtitle: >
      The same team, a different programme.
    text: ''
    items:
      - type: FeaturedItem
        title: For Schools & Education
        tagline: ''
        subtitle: ''
        text: >
          Provide PBL sustainability programs to your students that create real
          world impacts. Our camps align with international curricula.
        image:
          type: ImageBlock
          url: /images/pages/partner-with-us/partnership-schools.webp
          altText: A group of students holding an IUCN flag on the riverbank during a sustainability camp in Yunnan
          styles:
            self:
              borderRadius: x-large
        actions:
          - type: Button
            label: Inquire Now
            altText: Inquire about the schools and education partnership programme
            url: /partner/?type=schools#partnership-form
            showIcon: false
            style: outline
            elementId: ''
        colors: bg-dark-fg-light
        styles:
          self:
            padding:
              - pt-4
              - pl-4
              - pb-4
              - pr-4
            borderRadius: x-large
            flexDirection: col
      - type: FeaturedItem
        title: For Corporate Groups
        tagline: ''
        subtitle: ''
        text: >
          Team building and corporate retreat programs that combine authentic
          experiences with sustainability. Perfect for companies with ESG goals.
        image:
          type: ImageBlock
          url: /images/pages/partner-with-us/partnership-corporate-groups.webp
          altText: A team working together in a flooded rice field during a community programme in Yunnan
          styles:
            self:
              borderRadius: x-large
        actions:
          - type: Button
            label: Inquire Now
            altText: Inquire about the corporate groups partnership programme
            url: /partner/?type=corporate#partnership-form
            showIcon: false
            style: outline
            elementId: ''
        colors: bg-dark-fg-light
        styles:
          self:
            padding:
              - pt-4
              - pl-4
              - pb-4
              - pr-4
            borderRadius: x-large
            flexDirection: col
      - type: FeaturedItem
        title: For Sustainability Consulting
        tagline: ''
        subtitle: ''
        text: >
          Consulting services that help DMCs advance sustainable development
          in their project sites. Leverage our IUCN credentials and expertise.
        image:
          type: ImageBlock
          url: /images/pages/partner-with-us/partnership-sustainability-consulting.webp
          altText: A facilitator working over a map with a local partner team around the table during a sustainability workshop
          styles:
            self:
              borderRadius: x-large
        actions:
          - type: Button
            label: Inquire Now
            altText: Inquire about the sustainability consulting partnership programme
            url: /partner/?type=consulting#partnership-form
            showIcon: false
            style: outline
            elementId: ''
        colors: bg-dark-fg-light
        styles:
          self:
            padding:
              - pt-4
              - pl-4
              - pb-4
              - pr-4
            borderRadius: x-large
            flexDirection: col
    actions: []
    variant: three-col-grid
    colors: bg-neutral-fg-dark
    styles:
      self:
        padding:
          - pt-8
          - pl-8
          - pb-12
          - pr-8
        justifyContent: center
      subtitle:
        textAlign: center
      grid:
        margin:
          top: 40
slug: /partner/travel-agencies
isDraft: false
breadcrumbLabel: Travel Agency Partnership
partnerService:
  name: Travel Agency Partnership Programme
  serviceType: B2B travel agency partnership programme in Yunnan, China
  audience: Travel agencies, tour operators and DMC partners
  description: >
    A partnership programme for travel agencies selling Yunnan: net partner
    rates on nine published half-day and one-day programmes and quoted
    multi-day routes,
    original photography, programme briefs and itineraries, and delivery in
    English by Cloud Mountain's own team and local partners in Lijiang,
    Wenhai, Shangri-La, Dali and the Meili region. The travel contract,
    invoice and travel insurance are issued by the licensed Yunnan travel
    agency that contracts with the partner.
  contactEmail: lukas@cloudmountain.top
seo:
  type: Seo
  metaTitle: Yunnan Travel Agency Partner | Net Rates
  metaDescription: >
    Yunnan travel agency partner: net partner rates on 9 half-day and one-day
    programmes, tailor-made multi-day routes, original photography, English
    delivery.
  addTitleSuffix: true
  socialImage: /images/shared/brand/cm-social-preview.webp
  metaTags:
    - type: MetaTag
      property: keywords
      content: >
        Yunnan travel agency partner, Yunnan DMC partner, travel agency
        partnership Yunnan, net partner rates Yunnan, tailor-made Yunnan tours,
        Yunnan tour operator for agencies, wholesale Yunnan tours, sustainable
        travel operator China, premium Yunnan travel, B2B travel China, Yunnan
        DMC collaboration, Lijiang tour operator partner, Yunnan net rates
        agency, commission based travel China
---
