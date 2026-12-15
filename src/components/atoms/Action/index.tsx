import * as React from 'react';
import classNames from 'classnames';
import { iconMap } from '../../svgs';
import Link from '../Link';
import Calendar from '../../svgs/calendar';

export default function Action(props) {
    const { elementId, className, label, altText, url, showIcon, icon, iconPosition = 'right', style = 'secondary', isActive = false, target } = props;
    const IconComponent = icon ? iconMap[icon] : null;
    const fieldPath = props['data-sb-field-path'];
    const annotations = fieldPath
        ? { 'data-sb-field-path': [fieldPath, `${fieldPath}.url#@href`, `${fieldPath}.altText#@aria-label`, `${fieldPath}.elementId#@id`].join(' ').trim() }
        : {};
    const type = props.__metadata?.modelName;

    // Auto-detect booking buttons and use primary style
    const isBookingButton = url && url.includes('/plan');
    const effectiveStyle = isBookingButton ? 'primary' : style;
    const showCalendarIcon = isBookingButton && showIcon !== false;

    // The link that points at the page you are on. It keeps the look it
    // shows on hover, so the current page is visible in the nav bar. Only
    // plain links get the treatment - a primary button (the green "Plan
    // Your Trip" CTA) is already green, and colouring it green-on-green
    // would hide its label.
    const showActiveStyle = isActive && type === 'Link';

    return (
        <Link
            href={url}
            target={target}
            aria-label={altText}
            id={elementId}
            aria-current={isActive ? 'page' : undefined}
            className={classNames(
                'sb-component',
                'sb-component-block',
                'text-center',
                type === 'Button' ? 'sb-component-button' : 'sb-component-link',
                {
                    'sb-component-button-primary': type === 'Button' && effectiveStyle === 'primary',
                    'sb-component-button-secondary': type === 'Button' && effectiveStyle === 'secondary',
                    'sb-component-button-outline': type === 'Button' && effectiveStyle === 'outline',
                    'sb-component-link-primary': type === 'Link' && effectiveStyle === 'primary',
                    'sb-component-link-secondary': type === 'Link' && effectiveStyle === 'secondary',
                    'sb-component-link-outline': type === 'Link' && effectiveStyle === 'outline',
                    'sb-component-link-active': showActiveStyle
                },
                className
            )}
            {...annotations}
        >
            {showCalendarIcon && (
                <Calendar
                    className="shrink-0 w-[1.25em] h-[1.25em] mr-[0.5em]"
                />
            )}
            {label && <span {...(fieldPath && { 'data-sb-field-path': '.label' })}>{label}</span>}
            {showIcon && !isBookingButton && IconComponent && (
                <IconComponent
                    className={classNames('shrink-0', 'w-[1.25em]', 'h-[1.25em]', {
                        'order-first': iconPosition === 'left',
                        'mr-[0.5em]': label && iconPosition === 'left',
                        'ml-[0.5em]': label && iconPosition === 'right'
                    })}
                    {...(fieldPath && { 'data-sb-field-path': '.icon' })}
                />
            )}
        </Link>
    );
}
