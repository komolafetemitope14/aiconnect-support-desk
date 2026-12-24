export type TicketPriority = "Low" | "Normal" | "High";

export type TicketStatus =
  | "Open"
  | "In progress"
  | "Resolved";

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  priority: TicketPriority;
  description: string;
  status: TicketStatus;
  createdAt: string;
}

export type NewTicket = Omit<
  SupportTicket,
  "id" | "status" | "createdAt"
>;

interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const STORAGE_KEY = "connect-desk-tickets";

export function getTickets(
  storage: StorageLike
): SupportTicket[] {
  try {
    const saved = storage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) return [];

    return parsed as SupportTicket[];
  } catch {
    return [];
  }
}

export function createTicket(
  input: NewTicket,
  storage: StorageLike
): SupportTicket {
  const subject = input.subject.trim();
  const description = input.description.trim();

  if (!subject || !description) {
    throw new Error("Subject and description are required.");
  }

  const ticket: SupportTicket = {
    ...input,
    subject,
    description,
    id: `TKT-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 7)
      .toUpperCase()}`,
    status: "Open",
    createdAt: new Date().toISOString(),
  };

  const tickets = getTickets(storage);
  storage.setItem(
    STORAGE_KEY,
    JSON.stringify([ticket, ...tickets])
  );

  return ticket;
}

export function getTicketById(
  id: string,
  storage: StorageLike
): SupportTicket | undefined {
  return getTickets(storage).find((ticket) => ticket.id === id);
}
