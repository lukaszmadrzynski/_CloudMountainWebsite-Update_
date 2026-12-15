import * as React from 'react';

import { iconMap } from '../../svgs';
import { imageDims } from '../../../utils/image-dims';

interface IconDisplayProps {
    /**
     * An image path (e.g. '/images/shared/partner-benefits/net-rates.png')
     * or a name from the SVG registry (e.g. 'calendar').
     */
    icon?: string;
    /** CSS class for the rendered element - this sets the final size. */
    className?: string;
    /** Intrinsic size for <img>, so the browser reserves the space. */
    dims?: { width: number; height: number };
}

/**
 * Renders one icon, either from an image file or from the SVG registry.
 *
 * Icons are decorative: they always repeat the card title beside them, so
 * the <img> carries an empty alt rather than repeating the label for a
 * screen reader.
 */
export default function IconDisplay({ icon, className, dims }: IconDisplayProps) {
    if (!icon) {
        return null;
    }

    // An image path renders as <img>; anything else is a registry name.
    if (icon.startsWith('/') || icon.startsWith('http')) {
        const size = dims || imageDims(icon);
        return (
            <img
                src={icon}
                alt=""
                width={size.width}
                height={size.height}
                className={className}
                loading="lazy"
                decoding="async"
            />
        );
    }

    const IconComponent = iconMap[icon];
    if (!IconComponent) {
        // Fallback icon, so a typo never leaves a hole in the layout.
        return (
            <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        );
    }

    return <IconComponent className={className} />;
}
