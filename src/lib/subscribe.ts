export interface SubscribePayload {
  email: string;
  firstName: string;
  phone?: string;
  smsConsent: boolean;
}

export interface SubscribeResult {
  ok: boolean;
  message: string;
}

/**
 * Front-end demo handler. Does not send or store any data.
 * Replace the body of this function to connect a real email/SMS provider.
 */
export async function subscribe(payload: SubscribePayload): Promise<SubscribeResult> {
  // Validate minimum contract without persisting or transmitting anything
  if (!payload.email || !payload.firstName) {
    return {
      ok: false,
      message: 'Please provide your email address and first name.',
    };
  }

  // Brief local transition so the submit control provides responsive feedback
  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, 420);
  });

  return {
    ok: true,
    message: "You're all set! The Content GPS series is on its way to your inbox.",
  };
}
