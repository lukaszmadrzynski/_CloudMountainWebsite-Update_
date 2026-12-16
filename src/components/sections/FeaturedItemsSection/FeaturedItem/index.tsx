import * as React from 'react';
import classNames from 'classnames';
import Markdown from 'markdown-to-jsx';

import { mapStylesToClassNames as mapStyles } from '../../../../utils/map-styles-to-class-names';
import { imageDims } from '../../../../utils/image-dims';
import Action from '../../../atoms/Action';
import IconDisplay from '../../../atoms/IconDisplay';

export default function FeaturedItem(props) {
    const { elementId, title, tagline, subtitle, text, image, icon, actions = [], colors = 'bg-light-fg-dark', styles = {}, hasSectionTitle, align = 'left' } = props;
    const fieldPath = props['data-sb-field-path'];
    const TitleTag = hasSectionTitle ? 'h3' : 'h2';

    // "center" centres the icon, the title and the body over each other.
    // It is opt-in, so the cards that are left-aligned across the rest of
    // the site keep their alignment.
    const isCentered = align === 'center';
    
    const hasImage = !!(image?.url || image?.altText);

    // Look up image dimensions from the build-time manifest so the
    // browser reserves the correct aspect-ratio space BEFORE the image
    // loads. Without width/height, the card has 0 height for the image
    // area and grows as the image streams in — that reflow shifts the
    // whole grid below the card (huge CLS). See EcotourCard for the
    // same fix.
    const imgDims = image?.url ? imageDims(image.url) : { width: 500, height: 300, found: false };

    // Check if this is a testimonial
    const isTestimonial = !!(tagline && subtitle && text && image?.altText && !image?.url);

    // Card classes - basic styling without hover effects or outlines
    const cardClasses = classNames(
        'sb-card',
        colors,
        styles?.self?.margin ? mapStyles({ margin: styles?.self?.margin }) : undefined,
        styles?.self?.padding ? mapStyles({ padding: styles?.self?.padding }) : 'p-3',
        styles?.self?.borderRadius ? mapStyles({ borderRadius: styles?.self?.borderRadius }) : 'rounded-lg',
        styles?.self?.textAlign ? mapStyles({ textAlign: styles?.self?.textAlign }) : undefined,
        'overflow-hidden',
        'relative',
        'h-full',
        'flex',
        'flex-col'
    );

    return (
        <div
            id={elementId}
            className={cardClasses}
            data-sb-field-path={fieldPath}
        >
            {/* Image on top */}
            {hasImage && !isTestimonial && image.url && (
                <div className="mb-4 flex-shrink-0 relative z-10 overflow-hidden flex items-center justify-center rounded-xl bg-neutral-100 group">
                    <img
                        src={image.url}
                        alt={image.altText || ''}
                        width={imgDims.width}
                        height={imgDims.height}
                        className="w-full h-auto object-contain block transition-transform duration-300 group-hover:scale-110"
                        loading="lazy"
                        decoding="async"
                    />
                </div>
            )}

            {/* Text content below */}
            <div className="flex flex-col flex-1 relative z-10">
                {/* The icon sits flush with the card's text column and
                    directly above the title - or centred over the card
                    when the card asks for it. The artwork fills 96% of the
                    canvas, so a 56px box leaves a 54px mark with an even
                    8px gap to the title. */}
                {icon && (
                    <div className={classNames('mb-2 flex-shrink-0', isCentered && 'flex justify-center')}>
                        <IconDisplay icon={icon} className="w-14 h-14" />
                    </div>
                )}
                {tagline && !isTestimonial && (
                    <p
                        className={classNames('text-xs text-primary font-medium', isCentered && 'text-center')}
                        {...(fieldPath && { 'data-sb-field-path': '.tagline' })}
                    >
                        {tagline}
                    </p>
                )}
                {title && (
                    <TitleTag
                        className={classNames('text-xl font-semibold', {
                            'mt-1': tagline
                        }, isCentered && 'text-center')}
                        {...(fieldPath && { 'data-sb-field-path': '.title' })}
                    >
                        {title}
                    </TitleTag>
                )}
                {text && (
                    <div
                        className={classNames('text-base mt-3', colors?.includes('bg-dark-fg-light') ? 'text-white' : 'text-dark', {
                            'mt-3': tagline || title || subtitle
                        }, isCentered && 'text-center')}
                        {...(fieldPath && { 'data-sb-field-path': '.text' })}
                    >
                        <Markdown className={colors?.includes('bg-dark-fg-light') ? 'text-white' : 'text-dark'}>{text}</Markdown>
                    </div>
                )}
                {isTestimonial && (
                    <div className="mt-4 pt-4 border-t border-gray-200 flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-green-700 flex items-center justify-center text-white text-xl font-semibold overflow-hidden border-2 border-green-200 flex-shrink-0">
                            {image.altText.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p className="font-semibold text-gray-900">{image?.altText}</p>
                            <p className="text-sm text-gray-500">{subtitle} | {tagline}</p>
                        </div>
                    </div>
                )}
                {actions.length > 0 && (
                    <div
                        className="mt-4 w-full flex justify-center"
                        {...(fieldPath && { 'data-sb-field-path': '.actions' })}
                    >
                        {actions.map((action, actionIndex) => (
                            <Action
                                key={actionIndex}
                                {...action}
                                className="text-sm"
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}