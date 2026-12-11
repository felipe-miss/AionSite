export type ContactFormInput = {
  name: string;
  email: string;
  message: string;
  page?: string;
};

export type ContactFormForwardResult =
  | { skipped: true }
  | { ok: true; prospectId: string }
  | { ok: false; status?: number };

const DEFAULT_LEADS_CONTACT_FORM_URL = "https://leads.aionsite.com.mx/api/integrations/contact-form";
const REQUEST_TIMEOUT_MS = 5_000;

export async function forwardContactToLeads(input: ContactFormInput): Promise<ContactFormForwardResult> {
  const secret = process.env.LEADS_CONTACT_FORM_SECRET;
  if (!secret) {
    console.warn("LEADS_CONTACT_FORM_SECRET no configurado; se omite el reenvío a leads.");
    return { skipped: true };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const url = process.env.LEADS_CONTACT_FORM_URL || DEFAULT_LEADS_CONTACT_FORM_URL;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
      signal: controller.signal,
    });

    if (response.status !== 200) return { ok: false, status: response.status };

    const result: unknown = await response.json();
    if (
      typeof result === "object" &&
      result !== null &&
      "ok" in result &&
      result.ok === true &&
      "prospectId" in result &&
      typeof result.prospectId === "string"
    ) {
      return { ok: true, prospectId: result.prospectId };
    }

    return { ok: false, status: response.status };
  } catch {
    return { ok: false };
  } finally {
    clearTimeout(timeout);
  }
}
