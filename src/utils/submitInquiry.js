import { WEB3FORMS_ACCESS_KEY, CONTACT_FORM_ENDPOINT } from '../data/siteData';

/**
 * Submits a contact or quote inquiry via Web3Forms (preferred),
 * optional custom endpoint fallback, or local preview mode.
 */
export async function submitInquiry({ formData, source, botcheck = false }) {
  // Silent spam trap: bots that fill the hidden honeypot field don't burn quota
  if (botcheck) {
    return { mode: 'honeypot' };
  }

  if (WEB3FORMS_ACCESS_KEY) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        from_name: 'SPLG Engineers Website',
        replyto: formData.email,
        subject: `New Inquiry: ${formData.subject}`,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        inquiry_subject: formData.subject,
        message: formData.message || '(No additional details provided)',
        source,
        botcheck: '',
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Web3Forms submission failed');
    }
    return { mode: 'web3forms' };
  }

  if (CONTACT_FORM_ENDPOINT) {
    const res = await fetch(CONTACT_FORM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ ...formData, source }),
    });
    if (!res.ok) {
      throw new Error('Endpoint submission failed');
    }
    return { mode: 'endpoint' };
  }

  await new Promise((r) => setTimeout(r, 400));
  return { mode: 'preview' };
}
