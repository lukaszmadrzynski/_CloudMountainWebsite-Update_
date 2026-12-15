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
}

export default function KeyDetailsSection(props) {
    const { elementId, colors, backgroundImage, badge, title, subtitle, items = [], styles = {} } = props;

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
                                <div className="w-14 h-14 flex items-center justify-center">
                                    <IconDisplay icon={item.icon} className="w-10 h-10" />
                                </div>
                                <h3 className="font-bold text-lg text-gray-900 mb-1 text-center">{item.title}</h3>
                                <p className="text-primary font-semibold text-sm text-center">{item.subtitle}</p>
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
