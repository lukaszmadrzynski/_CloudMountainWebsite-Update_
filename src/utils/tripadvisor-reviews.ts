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
            name: 'Michael B',
            date: 'June 2025',
            title: 'Excellent real experience with great company',
            text: 'I spent a fantastic day with Lukasz and his local friends Mr Lu and Mr He - Following a scenic drive, with a lakeside stop to hang out with some yaks, and a delicious home cooked meal at Mr Lu\'s house, we set out on a trek into the hills that didn\'t disappoint, with the jewel in the crown being the end point of an open pasture with just brilliant views out over Jade Dragon Snow Mountain. Not a single person in sight and feeling at one with nature, this was exactly the experience I was hoping for and Lukasz helped deliver, with good humour, and excellent company. An experience I won\'t be forgetting and a top highlight of my three week trip to China.',
            avatar: 'M',
            image: '/images/shared/reviews/michael-b.jpg',
            rating: 5
        },
        {
            name: 'Rapheephan R',
            date: 'May 2025',
            title: 'We are a couple from Thailand',
            text: 'Our first trip to China was a wonderful experience. The price was reasonable, the accommodations were comfortable, and having a car to take us around made everything unforgettable. A big thank you to Lynne for helping us with everything we needed — truly superb.',
            avatar: 'R',
            image: '/images/shared/reviews/rapheephan-r.png',
            rating: 5
        },
        {
            name: 'Shirley O',
            date: 'April 2025',
            title: 'Amazing',
            text: 'We had the great pleasure of experiencing this tour with Lukasz and Lynne in early Spring. It was rather cold but very worth while. Amazing views of the countryside villages and neatly tilled fields. We did some birdwatching from the lakeside and viewed yaks and goats grazing on the slopes above. We had a delicious lunch at one of the villages. (All food in Yunnan was delicious) It was exciting to have this opportunity to explore this unique off the beaten track area with such helpful and knowledgeable guides.',
            avatar: 'S',
            image: '/images/shared/reviews/shirley-o.jpg',
            rating: 5
        },
        {
            name: 'Paradise57589505611',
            date: 'November 2025',
            title: 'Local, genuine and ethical experience in Lijiang',
            text: 'My wife and I had the pleasure of being guided by Lynne and Lukas in the best of authentic Lijiang. Local, genuine culture meeting local villagers, walk in natural hills, guided walk through Lijiang\'s amazing streets and markets with everything covered and no hidden (negative) surprises or cost. All this while having meaningful and informed discussions. Thoroughly recommend this for anybody who want to experience the real Lijiang while making a positive impact as eco tourist.',
            avatar: 'P',
            image: '/images/shared/reviews/paradise.jpg',
            rating: 5
        },
        {
            name: 'Sven',
            date: 'August 2025',
            title: 'Fantastic Experience with Cloud Mountain Eco Tours',
            text: 'We had an unforgettable time with Cloud Mountain Eco Tours, thanks to our amazing guide Lukas. He was incredibly friendly and connected with the kids right away. Lukas has a wonderful way of explaining things to children and made the whole experience exciting and engaging for all of us. The highlight was definitely seeing the monkeys up close and enjoying a warm, authentic dinner with a local family. Lukas is incredibly knowledgeable about the local nature. A truly special adventure for families. Highly recommended!',
            avatar: 'S',
            image: '/images/shared/reviews/sven.jpg',
            rating: 5
        },
      {
            name: 'James O',
            date: 'March 2025',
            title: 'Magical landscape of Jade Dragon Snow Mountain',
            text: 'Really awesome and memorable day out in some magical landscapes around the foothills of Jade Dragon Snow mountain. It was a great opportunity to take my parents and a friend visiting from NZ to see some of the natural beauty of Yunnan, as well as some ethnic diversity. I absolutely love the aesthetic and charm of the villages. It was a rather cold day in March, but that seemed to add to the mystique of the landscape. Lukas and Lynne are great hosts, with an intimate knowledge of the places, people and biodiversity. Highly recommended! The meals with the locals were also incredible.',
            avatar: 'J',
            image: '/images/shared/reviews/james-o.jpg',
            rating: 5
        },
        {
            name: 'John M',
            date: 'June 2024',
            title: 'We saw the beautiful snub nosed monkey',
            text: 'Lukas is the man, his seemly endless knowledge and enthusiasm for nature is amazing. It was a privilege to have him share his love of this wonderful part of the world with us. Thank you Lukas',
            avatar: 'J',
            image: '/images/shared/reviews/john-m.jpg',
            rating: 5
        },
        {
            name: 'Lisa_in_Lijiang',
            date: 'May 2024',
            title: 'Unforgettable experience with wonderful people',
            text: 'I had the pleasure of participating on a trip with Lukas as part of a student group. We had an unforgettable experience getting up close to the endangered Yunnan snub-nosed monkey, hiking through pristine forests, and eating home-cooked meals with local families. Lukas and Lynne are wonderful guides with extensive knowledge about the region\'s culture, history and wildlife. I highly recommend Cloud Mountain, especially if you like traveling at your own pace, going off the beaten path, and getting an authentic, personalized experience.',
            avatar: 'L',
            image: '/images/shared/reviews/lisa.jpg',
            rating: 5
        },
        {
            name: 'J M',
            date: 'May 2024',
            title: 'The real deal',
            text: 'It\'s an experience on a completely different level than anything that you\'d be able to put together on your own, and so worth it! The views are simply breathtaking, the trail is totally manageable and the best part is the company. Lukas has so much knowledge about Yunnan, its people and nature, he feels at home there and makes you feel the same too. If you have a chance to make this trip, do it. We\'ve been all around Yunnan and this trip is ontop of our list!',
            avatar: 'J',
            image: '/images/shared/reviews/j-m.jpg',
            rating: 5
        },
        {
            name: 'Internationalbabe001',
            date: 'February 2025',
            title: 'Meeting the endangered black-snub nosed monkeys',
            text: 'I went on a solo trip in February arranged by my guide, Lukas, a Biologist/Conservationist into the Baima Snow Mountain National Park. With his vast knowledge of the local area, he took me first to the Lashi Wetlands and spotted over a dozen species of birds. Finally, made it to Tacheng, a reserve within Baima Snow Mountain where we spent a night in a cozy log cabin. The next morning, after a simple breakfast we went up to 3,000 metres and finally glimpsed the incredible endangered Black Snub-Nosed Monkeys. It was an amazing trip!',
            avatar: 'I',
            image: '/images/shared/reviews/internationalbabe.jpg',
            rating: 5
        },
        {
            name: 'Hollie C',
            date: 'March 2025',
            title: 'Unforgettable',
            text: 'We took a one-day tour with Lukas to explore a few places in Lijiang, and it was truly an unforgettable experience. From the start, Lukas was incredibly thoughtful in tailoring the tour to suit our preferences and needs. One of the highlights was having lunch at a local family\'s home. After lunch, we went on a hike in the mountains, where we had the chance to enjoy some fresh air and a truly breathtaking view. The landscape was absolutely stunning. We would highly recommend this tour to anyone visiting Lijiang!',
            avatar: 'H',
            image: '/images/shared/reviews/hollie-c.jpg',
            rating: 5
        }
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
