import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  createTicket,
  getTicketById,
  getTickets,
} from "../src/lib/ticketStorage";

class MemoryStorage {
  private data = new Map<string, string>();

  getItem(key: string): string | null {
    return this.data.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.data.set(key, value);
  }
}

const sampleTicket = {
  subject: "Development server will not start",
  category: "Development server",
  priority: "High" as const,
  description: "The local development server displays an error.",
};

describe("Support ticket storage", () => {
  it("returns an empty list when no tickets exist", () => {
    const storage = new MemoryStorage();

    assert.deepEqual(getTickets(storage), []);
  });

  it("creates and saves a support ticket", () => {
    const storage = new MemoryStorage();

    const ticket = createTicket(sampleTicket, storage);

    assert.match(ticket.id, /^TKT-/);
    assert.equal(ticket.subject, sampleTicket.subject);
    assert.equal(ticket.status, "Open");
    assert.equal(getTickets(storage).length, 1);
  });

  it("finds a ticket using its reference", () => {
    const storage = new MemoryStorage();

    const ticket = createTicket(sampleTicket, storage);

    assert.equal(
      getTicketById(ticket.id, storage)?.subject,
      sampleTicket.subject
    );
  });

  it("returns undefined for an unknown ticket reference", () => {
    const storage = new MemoryStorage();

    assert.equal(getTicketById("TKT-UNKNOWN", storage), undefined);
  });

  it("preserves existing tickets when another is created", () => {
    const storage = new MemoryStorage();

    createTicket(sampleTicket, storage);
    createTicket({
      ...sampleTicket,
      subject: "A second support request",
    }, storage);

    assert.equal(getTickets(storage).length, 2);
  });

  it("rejects tickets with an empty subject or description", () => {
    const storage = new MemoryStorage();

    assert.throws(
      () => createTicket({
        ...sampleTicket,
        subject: "   ",
      }, storage),
      /required/
    );

    assert.throws(
      () => createTicket({
        ...sampleTicket,
        description: "   ",
      }, storage),
      /required/
    );
  });

  it("handles invalid saved data safely", () => {
    const storage = new MemoryStorage();
    storage.setItem("connect-desk-tickets", "not valid JSON");

    assert.deepEqual(getTickets(storage), []);
  });
});
