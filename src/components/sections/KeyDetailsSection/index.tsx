import * as React from 'react';
import Section from '../Section';
import TitleBlock from '../../blocks/TitleBlock';
import { Badge } from '../../atoms';
import IconDisplay from '../../atoms/IconDisplay';

interface KeyDetail {
    icon: string;
    title: string;
    subtitle: string;
    highlight?: string;
}

interface KeyDetailsSectionProps {
    elementId?: string;
    colors?: string;
    backgroundImage?: any;
    badge?: any;
    title?: any;
    subtitle?: string;
    items?: KeyDetail[];
    styles?: any;
    /**
     * The size of the icon above each item's title.
     *
     *   sm - a 32px image in a 48px box.
     *   md (default) - a 40px image in a 56px box. This is what the tour
     *                  pages use for their "EcoTour Overview" band.
     *   lg - a 56px image in a 64px box, for the partnership steps, where
     *        the icon is the only visual anchor.
     */
    iconSize?: 'sm' | 'md' | 'lg';
    /**
     * Where the item's subtitle sits, and in what colour.
     *
     *   below (default) - under the title, in the brand green. The tour
     *                     pages' "EcoTour Overview" band.
     *   above           - directly under the icon, in the sage the icon is
     *                     drawn in. The partnership steps, where the icon
     *                     already carries the colour and the step number
     *                     has to sit next to it.
     */
    subtitlePlacement?: 'below' | 'above';
}

// The box keeps its own size so the space the icon reserves does not
// change when the image inside it grows.
const ICON_SIZE = {
    sm: { box: 'w-12 h-12', img: 'w-8 h-8' },
    md: { box: 'w-14 h-14', img: 'w-10 h-10' },
    lg: { box: 'w-16 h-16', img: 'w-14 h-14' },
};

export default function KeyDetailsSection(props) {
    const { elementId, colors, backgroundImage, badge, title, subtitle, items = [], styles = {}, iconSize = 'md', subtitlePlacement = 'below' } = props;
    const iconSizeClasses = ICON_SIZE[iconSize] || ICON_SIZE.md;
    const subtitleAbove = subtitlePlacement === 'above';
    // The tour pages' "EcoTour Overview" band keeps its near-black
    // title. The partnership steps sit on a page whose own heading
    // and body copy are the brand dark (#434343), so a tile title
    // darker than the heading above it reads as a different weight
    // of heading. The colour follows the branch the page is in.
    const titleColor = subtitleAbove ? 'text-dark' : 'text-gray-900';

    return (
        <Section
            elementId={elementId}
            className="sb-component-key-details-section"
            colors={colors}
            backgroundImage={backgroundImage}
            styles={styles?.self}
        >
            <div className="w-full max-w-5xl mx-auto">
                <div className="text-center mb-12">
                    {badge && <Badge {...badge} className="mb-4" />}
                    {title && <TitleBlock {...title} />}
                    {subtitle && <p className="text-gray-600 mt-3 text-lg">{subtitle}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl pt-0 pb-4 px-8"
                            data-sb-field-path={`.items.${index}`}
                        >
                            {/* Icon centered at top */}
                            <div className="flex flex-col items-center mb-4">
                                <div className={`${iconSizeClasses.box} flex items-center justify-center`}>
                                    <IconDisplay icon={item.icon} className={iconSizeClasses.img} />
                                </div>
                                {subtitleAbove && (
                                    <p className="text-sage font-semibold text-base text-center mt-1 mb-1">{item.subtitle}</p>
                                )}
                                <h3 className={`font-bold text-lg ${titleColor} mb-1 text-center`}>{item.title}</h3>
                                {!subtitleAbove && (
                                    <p className="text-primary font-semibold text-sm text-center">{item.subtitle}</p>
                                )}
                            </div>
                            {/* Body text centered */}
                            {item.highlight && (
                                <p
                                    className="text-gray-500 text-sm leading-relaxed text-center"
                                    dangerouslySetInnerHTML={{ __html: item.highlight }}
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
