import * as React from 'react';
import classNames from 'classnames';
import { useRouter } from 'next/router';
import Script from 'next/script';

import { getComponent } from '../../components-registry';
import { mapStylesToClassNames as mapStyles } from '../../../utils/map-styles-to-class-names';
import SubmitButtonFormControl from './SubmitButtonFormControl';

function FormBlockInner(props) {
    const formRef = React.createRef<HTMLFormElement>();
    const turnstileRef = React.createRef<HTMLDivElement>();
    const { fields = [], elementId, submitButton, className, styles = {}, 'data-sb-field-path': fieldPath } = props;

    // Get URL params via Pages Router (static-export safe; populated client-side after hydration)
    const router = useRouter();
    const tourFromUrl = typeof router.query.tour === 'string' ? router.query.tour : '';
    const partnershipTypeFromUrl = typeof router.query.type === 'string' ? router.query.type : '';

    // State for form submission
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [submitStatus, setSubmitStatus] = React.useState<'idle' | 'success' | 'error'>('idle');
    const [statusMessage, setStatusMessage] = React.useState('');
    // Turnstile token captured via the widget's callback. Used because the script
    // is loaded with `?render=explicit`, so the token is NOT auto-inserted into
    // the form as a hidden input — we have to pass it ourselves.
    const [turnstileToken, setTurnstileToken] = React.useState<string>('');

    if (fields.length === 0) {
        return null;
    }

    // Update fields with prefilled values from URL
    const updatedFields = fields.map(field => {
        if (field.name === 'tourName' && tourFromUrl) {
            return { ...field, defaultValue: decodeURIComponent(tourFromUrl) };
        }
        if (field.name === 'partnershipType' && partnershipTypeFromUrl) {
            return { ...field, defaultValue: partnershipTypeFromUrl };
        }
        return field;
    });

    async function handleSubmit(event) {
        event.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');
        setStatusMessage('');

        try {
            const formData = new FormData(formRef.current);

            // Cloudflare Turnstile: with `?render=explicit`, the token is NOT auto-
            // inserted into the form as a hidden input. It's captured in component
            // state via the widget's callback (see useEffect above). We append it
            // to FormData ourselves so the Worker reads it from the same
            // 'cf-turnstile-response' field name it already knows how to verify.
            const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
            if (turnstileSiteKey) {
                if (!turnstileToken || turnstileToken.length === 0) {
                    setSubmitStatus('error');
                    setStatusMessage('Please complete the security check before submitting.');
                    setIsSubmitting(false);
                    return;
                }
                formData.append('cf-turnstile-response', turnstileToken);
            }

            // Diagnostic: log field names only. NEVER log values - they contain PII
            // (name, email, phone). Console-logging PII leaks via browser extensions,
            // screen-share tools, and any future error reporter that auto-captures console.*.
            console.log('Submitting form to Worker', [...formData.keys()]);

            // Send to Cloudflare Worker endpoint as FormData. The Worker is
            // reached via a Workers Route on the apex domain (route:
            // cloudmountain.top/api/contact* -> contact-form Worker), so the
            // request is same-origin — no CORS round-trip, and no exposure to
            // GFW throttling of `workers.dev`. The Worker still verifies the
            // 'cf-turnstile-response' token server-side via siteverify.
            const response = await fetch('https://cloudmountain.top/api/contact', {
                method: 'POST',
                body: formData,
            });

            const responseText = await response.text();

            if (response.ok || response.status === 200) {
                setSubmitStatus('success');
                setStatusMessage('Thank you for your message! We will get back to you soon.');
                if (formRef.current) {
                    formRef.current.reset();
                    // Reset the Turnstile widget so a returning visitor has to re-verify
                    setTurnstileToken('');
                    if (typeof (window as any).turnstile !== 'undefined') {
                        (window as any).turnstile.reset();
                    }
                }
            } else {
                throw new Error(`Server error: ${response.status} - ${responseText}`);
            }
        } catch (error) {
            console.error('Form submission error:', error);
            setSubmitStatus('error');
            const errorMsg = error instanceof Error ? error.message : 'Unknown error';
            setStatusMessage(`Error: ${errorMsg}. Please try again or contact us directly via email.`);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form
            className={classNames(
                'sb-component',
                'sb-component-block',
                'sb-component-form-block',
                className,
                styles?.self?.margin ? mapStyles({ margin: styles?.self?.margin }) : undefined,
                styles?.self?.padding ? mapStyles({ padding: styles?.self?.padding }) : undefined,
                styles?.self?.borderWidth && styles?.self?.borderWidth !== 0 && styles?.self?.borderStyle !== 'none'
                    ? mapStyles({
                          borderWidth: styles?.self?.borderWidth,
                          borderStyle: styles?.self?.borderStyle,
                          borderColor: styles?.self?.borderColor ?? 'border-primary'
                      })
                    : undefined,
                styles?.self?.borderRadius ? mapStyles({ borderRadius: styles?.self?.borderRadius }) : undefined
            )}
            name={elementId}
            id={elementId}
            onSubmit={handleSubmit}
            ref={formRef}
            data-sb-field-path= {fieldPath}
        >
            <div
                className={classNames('w-full', 'flex', 'flex-wrap', 'gap-8', mapStyles({ justifyContent: styles?.self?.justifyContent ?? 'flex-start' }))}
                {...(fieldPath && { 'data-sb-field-path': '.fields' })}
            >
                <input type="hidden" name="form-name" value={elementId} />
                {updatedFields.map((field, index) => {
                    const modelName = field.__metadata.modelName;
                    if (!modelName) {
                        throw new Error(`form field does not have the 'modelName' property`);
                    }
                    const FormControl = getComponent(modelName);
                    if (!FormControl) {
                        throw new Error(`no component matching the form field model name: ${modelName}`);
                    }
                    return <FormControl key={index} {...field} {...(fieldPath && { 'data-sb-field-path': `.${index}` })} />;
                })}
            </div>
            {submitButton && (
                <div className={classNames('mt-8', 'flex', 'justify-center')}>
                    <SubmitButtonFormControl
                        {...submitButton}
                        disabled={isSubmitting}
                        {...(fieldPath && { 'data-sb-field-path': '.submitButton' })}
                    />
                </div>
            )}

            {/* Cloudflare Turnstile widget. Renders only when the site key is set.
                Loads `?render=explicit` per form via `next/script`'s onLoad, then
                calls window.turnstile.render() explicitly. Per-form loading is more
                reliable than a single global loader because the widget is rendered
                immediately when its own form mounts — no race with other forms,
                hydration order, or external state. The elementId-scoped <Script id>
                prevents Next's "duplicate script id" warning when multiple forms
                are on the same page (each form has a unique elementId).
                minHeight: 65 reserves visible space for the iframe before it loads. */}
            {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && (
                <div className="mt-6 flex justify-center">
                    <Script
                        id={`cf-turnstile-script-${elementId || 'default'}`}
                        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                        strategy="afterInteractive"
                        async
                        defer
                        onLoad={() => {
                            const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
                            if (
                                typeof window !== 'undefined' &&
                                (window as any).turnstile &&
                                turnstileRef.current
                            ) {
                                try {
                                    (window as any).turnstile.render(turnstileRef.current, {
                                        sitekey: siteKey,
                                        theme: 'light',
                                        callback: (token: string) => setTurnstileToken(token),
                                        'expired-callback': () => setTurnstileToken(''),
                                        'error-callback': () => setTurnstileToken(''),
                                    });
                                } catch (e) {
                                    // Most common cause: render() was already called on
                                    // this element (e.g. on fast navigation / remount).
                                    // Safe to ignore — widget is already up.
                                    console.warn('Turnstile render skipped:', e);
                                }
                            }
                        }}
                    />
                    <div
                        ref={turnstileRef}
                        className="cf-turnstile"
                        style={{ minWidth: 300, minHeight: 65 }}
                    />
                </div>
            )}
            
            {/* Status Messages */}
            {submitStatus === 'success' && (
                <div
                    role="status"
                    aria-live="polite"
                    className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center"
                >
                    {statusMessage}
                </div>
            )}
            {submitStatus === 'error' && (
                <div
                    role="alert"
                    className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-center"
                >
                    {statusMessage}
                </div>
            )}
        </form>
    );
}

export default function FormBlock(props) {
    return <FormBlockInner {...props} />;
}
