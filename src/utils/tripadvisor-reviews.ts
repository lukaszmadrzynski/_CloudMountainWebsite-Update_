/**
 * The TripAdvisor reviews, in one place.
 *
 * Why this file exists
 * --------------------
 * The review count used to live in three places that never agreed:
 *   - content/data/site.json   -> reviewCount: 19  (used by the JSON-LD)
 *   - each tour page's YAML    -> reviewCount: 8 / 10 / 12 / 15 / 19
 *   - this component            -> a hardcoded array of 11 reviews
 *
 * The per-page numbers were dead data: the component never rendered them, and
 * every page showed the same 11 reviews. Google requires the review count in
 * the markup to match the reviews visible on the page, so a page that showed
 * 11 reviews while claiming 19 was a mismatch - and 5 pages claimed a rating
 * while showing no reviews at all.
 *
 * The count and the average are now DERIVED from the array below, so the
 * structured data can never disagree with the page again. Add a review here
 * and every page's markup follows.
 *
 * All 20 reviews TripAdvisor holds were scraped on 2026-12-08 (both pages of
 * the attraction's review tab) and are published here verbatim, newest
 * first. The page therefore claims 20 reviews and shows 20 reviews.
 *
 * Adding a review: copy an entry, set `rating` (1-5), and add the avatar
 * image to public/images/shared/reviews/. The star bubbles are drawn from the
 * `rating` field, so a 4-star review shows 4 green bubbles and one grey.
 */

import site from '../../content/data/site.json';

export interface TripAdvisorReview {
    name: string;
    date: string;
    title: string;
    text: string;
    avatar: string;
    image: string;
    /** 1-5 stars. Drawn as green bubbles, so it must match the review. */
    rating: number;
}

export const TRIPADVISOR_REVIEWS: TripAdvisorReview[] = [
    {
        name: 'Ronan B',
        date: 'November 2026',
        title: 'Sincerity and true life',
        text: 'What a great experience to discover real life, secrets of Town, food in détails, far from touristic mainstream. Lukas and Lynn are so sincère and open heart ! Thanks both of you. We learned so many things beside you. You re the future of tourism.',
        avatar: 'R',
        image: '/images/shared/reviews/ronan-b.jpg',
        rating: 5
    },
    {
        name: 'Andreas I',
        date: 'September 2026',
        title: 'Fun tour with a great guide',
        text: 'So glad to have chosen this tour with Lukas. When we met up, he asked if I wanted to focus on anything specific, and since I was hoping for a slow-paced day learning about Lijiang’s culture and history, that’s exactly what we did.\nWalking through Lijiang’s old town, history and culture are around every corner, and Lukas continuously offered background and context for everything we saw. Taking breaks along the way for coffee or a delicious local snack made the day feel relaxed, more like walking with a friend than being on a tour.\nLukas is warm and approachable, and having lived in Lijiang for a long time — involved in local cultural projects and with close ties to native Lijiang people — his passion for and deep knowledge of the city really came through, and made the experience so much richer.',
        avatar: 'A',
        image: '/images/shared/reviews/andreas-i.jpg',
        rating: 5
    },
    {
        name: 'Virginie V',
        date: 'August 2026',
        title: 'Explore Yunnan in nature',
        text: 'Very nice family trip with guide Lukas in Yunnan: watching the first bend of the Yangtze river from above, bird watching, mountain walk, dancing with a group of the Lisu (ethnic minority), ecological bee farm (best honey ever!). Highly recommended if you want to get to know China in a different way.',
        avatar: 'V',
        image: '/images/shared/reviews/virginie-v.jpg',
        rating: 5
    },
    {
        name: 'halina s',
        date: 'July 2026',
        title: 'Beautiful Lijiang',
        text: 'We had an amazing experience walking around and learning about rich history and fun facts about the area. My 11 years old daughter truly enjoyed it. We both were engaged and fascinated. We have to go back and explore even more as there is so much to see and we will definitely use this tour. Recommend it to absolutly everyone!',
        avatar: 'H',
        image: '/images/shared/reviews/halina-s.jpg',
        rating: 5
    },
    {
        name: 'Paloma M',
        date: 'July 2026',
        title: 'Unique experience in Yunnan',
        text: 'We joined the Lijiang Cloud Mountain Ecotour three times this summer. The team was professional, knowledgeable, and incredibly welcoming to both us and our kids. We would definitely return to explore more of Yunnan’s rich local culture.',
        avatar: 'P',
        image: '/images/shared/reviews/paloma-m.jpg',
        rating: 5
    },
    {
        name: 'Oguz',
        date: 'July 2026',
        title: 'Orchids that you might not know about',
        text: 'Had an amazing time with Lukas and Lynne in Lijiang’s Forgotten Forest! Both are super knowledgable about the local flora and fauna. I learned so much about orchids during the tour than reading a book about it! If you wanna learn about sustainability and ecology of the area, this tour is perfect for you.',
        avatar: 'O',
        image: '/images/shared/reviews/oguz.jpg',
        rating: 5
    },
    {
        name: 'Oguz',
        date: 'July 2026',
        title: 'Out of common path',
        text: 'Having a non-touristy, wild tour in Jade Dragon is truly an unique experience. Tour guide has a deep knowledge on the local ecology and culture. If you are interested in knowing the local minority cultures and local ecology, this tour is for you.',
        avatar: 'O',
        image: '/images/shared/reviews/oguz.jpg',
        rating: 5
    },
    {
        name: 'Michael B',
        date: 'November 2025',
        title: 'Excellent “real” experience with great company',
        text: 'I spent a fantastic day with Lukasz and his local friends Mr Lu and Mr He - Following a scenic drive, with a lakeside stop to hang out with some yaks, and a delicious home cooked meal at Mr Lu’s house, we set out on a trek into the hills that didn’t disappoint, with the jewel in the crown being the end point of an open pasture with just brilliant views out over Jade Dragon Snow Mountain. Not a single person in sight and feeling at one with nature, this was exactly the experience I was hoping for and Lukasz helped deliver, with good humour, and excellent company. An experience I won’t be forgetting and a top highlight of my three week trip to China.',
        avatar: 'M',
        image: '/images/shared/reviews/michael-b.jpg',
        rating: 5
    },
    {
        name: 'Paradise57589505611',
        date: 'November 2025',
        title: 'Local, genuine and ethical experience in Lijiang',
        text: 'My wife and I had the pleasure of being guided by Lynne and Lukas in the best of authentic Lijiang. Local, genuine culture meeting local villagers, walk in natural hills, guided walk through Lijiang\'s amazing streets and markets with everything covered and no hidden (negative) surprises or cost. All this while having meaningful and informed discussions. Thoroughly recommend this for anybody who want to experience the real Lijiang while making a positive impact as eco tourist. It\'s well worth the little extra cost.',
        avatar: 'P',
        image: '/images/shared/reviews/paradise.jpg',
        rating: 5
    },
    {
        name: 'Rapheephan R',
        date: 'September 2025',
        title: 'Snub-nose monkey',
        text: 'My main reason for visiting Lijiang was the snub‑nosed monkeys, and with Lynne’s help I got to see them up close. Bravo.',
        avatar: 'R',
        image: '/images/shared/reviews/rapheephan-r.png',
        rating: 5
    },
    {
        name: 'Rapheephan R',
        date: 'September 2025',
        title: 'Hiking with Lynne',
        text: 'Walking the hidden trail makes me realize how beauty connects with the local spirit. The trees are what I love most. Thank you Lynne.',
        avatar: 'R',
        image: '/images/shared/reviews/rapheephan-r.png',
        rating: 5
    },
    {
        name: 'Rapheephan R',
        date: 'September 2025',
        title: '5 star',
        text: 'We are a couple from Thailand, and our first trip to China was a wonderful experience. The price was reasonable, the accommodations were comfortable, and having a car to take us around made everything unforgettable. A big thank you to Lynne for helping us with everything we needed — truly superb.',
        avatar: 'R',
        image: '/images/shared/reviews/rapheephan-r.png',
        rating: 5
    },
    {
        name: 'Sven',
        date: 'August 2025',
        title: 'Fantastic Experience with Cloud Mountain Eco Tours and Lukas!',
        text: 'We had an unforgettable time with Cloud Mountain Eco Tours, thanks to our amazing guide Lukas. He was incredibly friendly and connected with the kids right away – they absolutely loved him! Lukas has a wonderful way of explaining things to children and made the whole experience exciting and engaging for all of us.\nThe highlight was definitely seeing the monkeys up close and enjoying a warm, authentic dinner with a local family. The atmosphere throughout the tour was relaxed, welcoming, and full of wonder.\nLukas is incredibly knowledgeable about the local nature. He pointed out so many fascinating animals and plants that we would have easily missed without him. We learned so much – and had a lot of fun doing it.\nA truly special adventure for families. Highly recommended!',
        avatar: 'S',
        image: '/images/shared/reviews/sven.jpg',
        rating: 5
    },
    {
        name: 'Shirley O',
        date: 'April 2025',
        title: 'Amazing',
        text: 'We had the great pleasure of experiencing this tour with Lukasz and Lynne in early Spring. It was rather cold but very worth while. Amazing views of the countryside villages and neatly tilled fields. We did some birdwatching from the lakeside and viewed yaks and goats grazing on the slopes above.\nWe had a delicious lunch at one of the villages. (All food in Yunnan was delicious)\nIt was exciting to have this opportunity to explore this unique \'off the beaten track\' area with such helpful and knowledgeable guides.',
        avatar: 'S',
        image: '/images/shared/reviews/shirley-o.jpg',
        rating: 5
    },
    {
        name: 'James O',
        date: 'March 2025',
        title: 'Magical landscape of Jade Dragon Snow Mountain, unforgettable experience!',
        text: 'Really awesome and memorable day out in some magical landscapes around the foothills of Jade Dragon Snow mountain. It was a great opportunity to take my parents and a friend visiting from NZ to see some of the natural beauty of Yunnan, as well as some ethnic diversity. I absolutely love the aesthetic and charm of the villages.\nIt was a rather cold day in March, but that seemed to add to the mystique of the landscape. I can only imagine it would have a unique beauty every season. Lukas and Lynne are great hosts, with an intimate knowledge of the places, people and biodiversity. Highly recommended!\nThe meals with the locals were also incredible. Food in Yunnan countryside is always amazing.',
        avatar: 'J',
        image: '/images/shared/reviews/james-o.jpg',
        rating: 5
    },
    {
        name: 'Hollie C',
        date: 'March 2025',
        title: 'Unforgettable',
        text: 'We took a one-day tour with Lukas to explore a few places in Lijiang, and it was truly an unforgettable experience. From the start, Lukas was incredibly thoughtful in tailoring the tour to suit our preferences and needs, making sure we had the best possible time.\nOne of the highlights of the day was having lunch at a local family’s home. Not only was the food delicious, but the experience of connecting with the family and learning about their culture was something we would never have had the opportunity to do on our own or with any other tour group.\nAfter lunch, we went on a hike in the mountains, where we had the chance to enjoy some fresh air and a truly breathtaking view. The hike wasn’t too strenuous, but it offered a peaceful escape from the usual hustle and bustle, and the landscape was absolutely stunning. What made it even more special was that there were only a few of us, so we could enjoy the beauty of nature in a serene and quiet setting. It was the perfect way to unwind and take in the surroundings without feeling rushed or crowded.\nWe would highly recommend this tour to anyone visiting Lijiang – it’s an experience you wouldn’t want to miss!',
        avatar: 'H',
        image: '/images/shared/reviews/hollie-c.jpg',
        rating: 5
    },
    {
        name: 'Internationalbabe001',
        date: 'February 2025',
        title: 'Meeting the endangered black-snub nosed monkeys',
        text: 'I went on a solo trip in February arranged by my guide, Lukas, a Biologist/Conservationist into the Baima Snow Mountain National Park. Lukas picked me up from my guesthouse in Lijiang, Yunnan Province and was with me all throughout the trip. With his vast knowledge of the local area, he took me first to the Lashi Wetlands and spotted over a dozen species of birds feeding from Greylag Goose to the Eurasian Coot. Our next stop was the Golden Sand River (Jinsha River) and a short hike later, met by this splendid panoramic view of the landscape.\nFinally, made it to Tacheng, a reserve within Baima Snow Mountain where twelve Lisu Minority families reside at 2,500 metres.\nSpent a night in a cozy log cabin. There are only 14 log cabins onsite.\nThe next morning, after a simple breakfast we went a little further up to 3,000 metres and finally a glimpse of these incredible shy creatures, the endangered \'Black Snub-Nosed Monkeys\' which are mainly found here in North West Yunnan and South East Tibet.\nIt was an amazing trip!',
        avatar: 'I',
        image: '/images/shared/reviews/internationalbabe.jpg',
        rating: 5
    },
    {
        name: 'John M',
        date: 'June 2024',
        title: 'We went into the mountains of Yunnan and saw the beautiful snub nosed monkey',
        text: 'Lukas is the man, his seemly endless knowledge and enthusiasm for nature is amazing. It was a privilege to have him share his love of this wonderful part of the world with us. Thank you Lukas',
        avatar: 'J',
        image: '/images/shared/reviews/john-m.jpg',
        rating: 5
    },
    {
        name: 'Lisa_in_Lijiang',
        date: 'May 2024',
        title: 'Unforgettable experience with wonderful people',
        text: 'I had the pleasure of participating on a trip with Lukas as part of a student group. We had an unforgettable experience getting up close to the endangered Yunnan snub-nosed monkey, hiking through pristine forests, and eating home-cooked meals with local families. Lukas and Lynne are wonderful guides with extensive knowledge about the region’s culture, history and wildlife, often offering fun tidbits about flowers, insects, birds and wildlife that we would encounter. I highly recommend Cloud Mountain, especially if you like traveling at your own pace, going off the beaten path, and getting an authentic, personalized experience.',
        avatar: 'L',
        image: '/images/shared/reviews/lisa.jpg',
        rating: 5
    },
    {
        name: 'J M',
        date: 'May 2024',
        title: 'The real deal',
        text: 'It\'s an experience on a completely different level than anything that you\'d be able to put together on your own, and so worth it! The views are simply breathtaking, the trail is totally manageable and the best part is the company. Lukas has so much knowledge about Yunnan, it\'s people and nature, he feels at home there and makes you feel the same too.\nIf you have a chance to make this trip, do it. We\'ve been all around Yunnan and this trip is on top of our list!',
        avatar: 'J',
        image: '/images/shared/reviews/j-m.jpg',
        rating: 5
    },
];

/** How many reviews the page actually shows. This is what the markup claims. */
export const TRIPADVISOR_REVIEW_COUNT = TRIPADVISOR_REVIEWS.length;

/** The average of the displayed ratings, rounded to one decimal. */
export const TRIPADVISOR_RATING_VALUE =
    Math.round(
        (TRIPADVISOR_REVIEWS.reduce((sum, r) => sum + (r.rating || 0), 0) /
            TRIPADVISOR_REVIEW_COUNT) * 10
    ) / 10;

/**
 * How many reviews TripAdvisor holds in total (a manual snapshot in
 * content/data/site.json - check the TripAdvisor page when you refresh the
 * reviews). It is NOT the number the markup claims: the markup always claims
 * the reviews shown on the page.
 */
export const TRIPADVISOR_TOTAL = site.reviews.total;

/** The TripAdvisor attraction page - the source of every review below. */
export const TRIPADVISOR_URL = site.reviews.url;
