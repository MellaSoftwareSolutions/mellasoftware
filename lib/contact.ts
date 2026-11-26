export interface ContactPayload {
  name: string
  contact: string
  message: string
  source?: string
}

export interface ContactResult {
  ok: boolean
  mode: 'web3forms' | 'formspree' | 'mailto'
  error?: string
}

const CONTACT_EMAIL = 'contact_us@mellasoftware.org'

/**
 * Submits a contact inquiry using Web3Forms or Formspree when configured via
 * environment variables. Falls back to a pre-filled mailto: link if no
 * form endpoint key is configured yet.
 */
export async function submitContactForm(payload: ContactPayload): Promise<ContactResult> {
  const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim()
  const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim()

  const sourceLabel = payload.source || 'Mella Software Website'

  if (formspreeEndpoint) {
    try {
      const res = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.name,
          contact: payload.contact,
          message: payload.message,
          _subject: `New Inquiry (${sourceLabel}) from ${payload.name}`,
          source: sourceLabel,
        }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => null)
        return {
          ok: false,
          mode: 'formspree',
          error: data?.error || 'Could not send your inquiry. Please email us directly.',
        }
      }

      return { ok: true, mode: 'formspree' }
    } catch {
      return {
        ok: false,
        mode: 'formspree',
        error: 'Network error while sending your inquiry. Please try again or email us directly.',
      }
    }
  }

  if (web3formsKey) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject: `New Inquiry (${sourceLabel}) from ${payload.name}`,
          from_name: payload.name,
          name: payload.name,
          contact: payload.contact,
          message: payload.message,
          source: sourceLabel,
        }),
      })

      const data = await res.json().catch(() => null)
      if (!res.ok || !data?.success) {
        return {
          ok: false,
          mode: 'web3forms',
          error: data?.message || 'Could not send your inquiry. Please email us directly.',
        }
      }

      return { ok: true, mode: 'web3forms' }
    } catch {
      return {
        ok: false,
        mode: 'web3forms',
        error: 'Network error while sending your inquiry. Please try again or email us directly.',
      }
    }
  }

  // Fallback when neither NEXT_PUBLIC_WEB3FORMS_KEY nor NEXT_PUBLIC_FORMSPREE_ENDPOINT is configured
  const subject = encodeURIComponent(`Project Inquiry (${sourceLabel}) — ${payload.name}`)
  const body = encodeURIComponent(
    `Name: ${payload.name}\nContact: ${payload.contact}\nPage: ${sourceLabel}\n\nMessage:\n${payload.message}`
  )
  if (typeof window !== 'undefined') {
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
  }

  return { ok: true, mode: 'mailto' }
}
