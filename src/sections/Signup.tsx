import { type FormEvent, useRef, useState } from 'react';
import { MagneticButton } from '../components/MagneticButton';
import { subscribe } from '../lib/subscribe';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const PRIVACY_URL = 'https://www.founderos.com/privacy-policy';
const TERMS_URL = 'https://www.founderos.com/terms-of-service';

type Step = 1 | 2 | 3;

function ErrorMessage({ id, message }: { id: string; message: string }) {
  return (
    <p
      id={id}
      role="alert"
      className="mt-2.5 flex items-start gap-2 text-[14px] font-medium text-[#B42318]"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className="mt-0.5 shrink-0"
        aria-hidden="true"
      >
        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 4.8V8.4M8 10.9H8.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span>{message}</span>
    </p>
  );
}

export function Signup() {
  const [step, setStep] = useState<Step>(1);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [phone, setPhone] = useState('');
  const [smsConsent, setSmsConsent] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [consentError, setConsentError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const emailRef = useRef<HTMLInputElement | null>(null);
  const firstNameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);

  const focusStepInput = (nextStep: Step) => {
    window.setTimeout(() => {
      if (nextStep === 1) emailRef.current?.focus();
      if (nextStep === 2) firstNameRef.current?.focus();
      if (nextStep === 3) phoneRef.current?.focus();
    }, 30);
  };

  const handleBack = () => {
    setError(null);
    setConsentError(null);
    if (step === 2) {
      setStep(1);
      focusStepInput(1);
    } else if (step === 3) {
      setStep(2);
      focusStepInput(2);
    }
  };

  const submitForm = async (phoneValue: string, consentValue: boolean) => {
    setSubmitting(true);
    setError(null);
    setConsentError(null);

    try {
      const result = await subscribe({
        email: email.trim(),
        firstName: firstName.trim(),
        phone: phoneValue.trim() || undefined,
        smsConsent: consentValue,
      });

      if (result.ok) {
        setSuccessMessage(result.message);
      } else {
        setError(result.message);
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStep1 = () => {
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address.');
      emailRef.current?.focus();
      return;
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address (for example, name@company.com).');
      emailRef.current?.focus();
      return;
    }
    setError(null);
    setStep(2);
    focusStepInput(2);
  };

  const handleStep2 = () => {
    const trimmed = firstName.trim();
    if (!trimmed) {
      setError('Please enter your first name.');
      firstNameRef.current?.focus();
      return;
    }
    setError(null);
    setStep(3);
    focusStepInput(3);
  };

  const handleStep3 = async () => {
    const trimmedPhone = phone.trim();
    if (trimmedPhone.length > 0) {
      const digits = trimmedPhone.replace(/\D/g, '');
      if (digits.length < 7) {
        setError('Please enter a valid phone number, or click Skip.');
        phoneRef.current?.focus();
        return;
      }
      if (!smsConsent) {
        setError(null);
        setConsentError(
          'Please check the box to agree to receive text messages, or clear your phone number.',
        );
        return;
      }
    }

    await submitForm(trimmedPhone, trimmedPhone.length > 0 ? smsConsent : false);
  };

  const handleSkipPhone = async () => {
    setPhone('');
    setSmsConsent(false);
    setError(null);
    setConsentError(null);
    await submitForm('', false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting || successMessage) return;

    if (step === 1) {
      handleStep1();
    } else if (step === 2) {
      handleStep2();
    } else {
      void handleStep3();
    }
  };

  const progressScale = successMessage ? 1 : step / 3;

  return (
    <section
      id="signup"
      aria-label="Subscribe to The Founder OS Newsletter"
      className="relative z-10 w-full bg-[#EEF1F4] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 sm:px-8 lg:px-12">
        {/* Destination yellow route marker */}
        <div className="relative mb-6 flex flex-col items-center">
          <div
            data-route-anchor="signup-destination"
            aria-hidden="true"
            className="relative z-20 flex h-12 w-12 items-center justify-center rounded-full bg-[#FFC531] text-[#0E1B2C] ring-8 ring-[#FFC531]/25"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 2.5C6.96 2.5 4.5 4.96 4.5 8C4.5 12.1 10 17.5 10 17.5C10 17.5 15.5 12.1 15.5 8C15.5 4.96 13.04 2.5 10 2.5Z"
                stroke="#0E1B2C"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="8" r="2" fill="#0E1B2C" />
            </svg>
          </div>
          <span className="mt-3 text-[14px] font-medium text-[#0E1B2C]/65">
            Destination
          </span>
        </div>

        <h2 className="display-section text-center text-[#0E1B2C]">
          Get one system a week.
        </h2>

        <p className="mt-4 max-w-[46ch] text-center text-[17px] text-[#0E1B2C]/75">
          Free. Join 302,591 founders and receive the Content GPS series right away.
        </p>

        {/* White form surface */}
        <div className="mt-10 w-full max-w-[600px] rounded-md border border-[#C5CEDA] bg-white p-6 sm:p-10 guide-cover-shadow">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="mb-2 flex items-center justify-between text-[13px] font-medium text-[#0E1B2C]/65 tabular-nums">
              <span>{successMessage ? 'Complete' : `Step ${step} of 3`}</span>
              <span>{successMessage ? '100%' : `${Math.round((step / 3) * 100)}%`}</span>
            </div>
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={3}
              aria-valuenow={successMessage ? 3 : step}
              aria-label="Signup progress"
              className="h-1.5 w-full overflow-hidden rounded-full bg-[#EEF1F4]"
            >
              <div
                className="h-full w-full origin-left bg-[#1F45E0] transition-transform duration-300 ease-out"
                style={{ transform: `scaleX(${progressScale})` }}
              />
            </div>
          </div>

          {successMessage ? (
            <div
              role="status"
              aria-live="polite"
              className="py-4 text-left"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FFC531] text-[#0E1B2C]">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                  <path
                    d="M5 11.5L9 15.5L17 6.5"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-5 font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-[#0E1B2C]">
                {successMessage}
              </h3>
              <p className="mt-3 text-[16px] text-[#0E1B2C]/72">
                Demo confirmation only. No email or phone number was sent or stored.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSuccessMessage(null);
                  setStep(1);
                  setEmail('');
                  setFirstName('');
                  setPhone('');
                  setSmsConsent(false);
                  focusStepInput(1);
                }}
                className="mt-6 text-[15px] font-semibold text-[#1F45E0] route-link cursor-pointer"
              >
                Start over
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {step === 1 && (
                <div>
                  <label
                    htmlFor="signup-email"
                    className="block font-display text-[22px] font-bold leading-snug tracking-[-0.02em] text-[#0E1B2C] sm:text-[25px]"
                  >
                    What&apos;s your best email address for us to send this framework to?
                  </label>
                  <input
                    ref={emailRef}
                    id="signup-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'signup-email-error' : undefined}
                    placeholder="you@company.com"
                    className="mt-5 h-13 w-full rounded-md border border-[#C5CEDA] bg-[#EEF1F4]/45 px-4 text-[17px] text-[#0E1B2C] placeholder:text-[#0E1B2C]/40 focus:border-[#1F45E0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F45E0]/25"
                  />
                  {error && <ErrorMessage id="signup-email-error" message={error} />}
                </div>
              )}

              {step === 2 && (
                <div>
                  <label
                    htmlFor="signup-first-name"
                    className="block font-display text-[22px] font-bold leading-snug tracking-[-0.02em] text-[#0E1B2C] sm:text-[25px]"
                  >
                    What&apos;s your first name?
                  </label>
                  <input
                    ref={firstNameRef}
                    id="signup-first-name"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      if (error) setError(null);
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'signup-name-error' : undefined}
                    placeholder="First name"
                    className="mt-5 h-13 w-full rounded-md border border-[#C5CEDA] bg-[#EEF1F4]/45 px-4 text-[17px] text-[#0E1B2C] placeholder:text-[#0E1B2C]/40 focus:border-[#1F45E0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F45E0]/25"
                  />
                  {error && <ErrorMessage id="signup-name-error" message={error} />}
                </div>
              )}

              {step === 3 && (
                <div>
                  <label
                    htmlFor="signup-phone"
                    className="block font-display text-[22px] font-bold leading-snug tracking-[-0.02em] text-[#0E1B2C] sm:text-[25px]"
                  >
                    Want an invite to Matt&apos;s live trainings?
                  </label>
                  <p className="mt-1.5 text-[15px] text-[#0E1B2C]/65">
                    Phone number (optional)
                  </p>
                  <input
                    ref={phoneRef}
                    id="signup-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (error) setError(null);
                      if (consentError) setConsentError(null);
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'signup-phone-error' : undefined}
                    placeholder="+1 (555) 000-0000"
                    className="mt-4 h-13 w-full rounded-md border border-[#C5CEDA] bg-[#EEF1F4]/45 px-4 text-[17px] text-[#0E1B2C] placeholder:text-[#0E1B2C]/40 focus:border-[#1F45E0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F45E0]/25"
                  />
                  {error && <ErrorMessage id="signup-phone-error" message={error} />}

                  {/* Separate unchecked SMS marketing consent checkbox */}
                  <div className="mt-5 rounded-md border border-[#C5CEDA] bg-[#EEF1F4]/40 p-4">
                    <label
                      htmlFor="signup-sms-consent"
                      className="flex items-start gap-3 cursor-pointer"
                    >
                      <input
                        id="signup-sms-consent"
                        type="checkbox"
                        checked={smsConsent}
                        onChange={(e) => {
                          setSmsConsent(e.target.checked);
                          if (consentError) setConsentError(null);
                        }}
                        aria-invalid={Boolean(consentError)}
                        aria-describedby={
                          consentError ? 'signup-consent-error' : 'signup-consent-note'
                        }
                        className="mt-1 h-4 w-4 shrink-0 rounded-[2px] border-[#0E1B2C]/40 accent-[#1F45E0]"
                      />
                      <span
                        id="signup-consent-note"
                        className="text-[13px] leading-[1.5] text-[#0E1B2C]/78"
                      >
                        I agree to receive marketing text messages about Matt&apos;s live
                        trainings. Message and data rates may apply. Reply STOP to opt out.
                      </span>
                    </label>
                    {consentError && (
                      <ErrorMessage id="signup-consent-error" message={consentError} />
                    )}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={submitting}
                      className="inline-flex h-12 items-center gap-1.5 rounded-md border border-[#C5CEDA] bg-white px-4 text-[15px] font-medium text-[#0E1B2C] hover:bg-[#EEF1F4] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M10 3L5 8L10 13"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Back</span>
                    </button>
                  )}

                  {step === 3 && (
                    <button
                      type="button"
                      onClick={() => void handleSkipPhone()}
                      disabled={submitting}
                      className="inline-flex h-12 items-center rounded-md border border-[#C5CEDA] bg-white px-5 text-[15px] font-semibold text-[#0E1B2C] hover:bg-[#EEF1F4] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      Skip
                    </button>
                  )}
                </div>

                <MagneticButton
                  type="submit"
                  disabled={submitting}
                  className="h-12 bg-[#1F45E0] px-7 text-[15px] font-semibold text-white hover:bg-[#1635B5] disabled:opacity-60"
                >
                  {submitting
                    ? 'Sending...'
                    : step === 3
                      ? 'Send the framework'
                      : 'Continue'}
                </MagneticButton>
              </div>

              <p className="mt-6 border-t border-[#EEF1F4] pt-4 text-[12.5px] leading-[1.55] text-[#0E1B2C]/62">
                By subscribing, you agree to our{' '}
                <a
                  href={PRIVACY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0E1B2C] underline underline-offset-2 hover:text-[#1F45E0]"
                >
                  Privacy Policy
                </a>{' '}
                and{' '}
                <a
                  href={TERMS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0E1B2C] underline underline-offset-2 hover:text-[#1F45E0]"
                >
                  Terms of Service
                </a>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
