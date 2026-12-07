interface ContactRequest {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  company?: string;
  budget?: string;
}

const API = import.meta.env.VITE_API_URL ?? '';

export async function submitContact(request: ContactRequest): Promise<void> {
  const response = await fetch(`${API}/api/contacts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (response.status !== 201) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error || 'Unable to save your request. Please try again.');
  }
}
