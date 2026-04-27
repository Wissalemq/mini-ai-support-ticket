"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "low",
  });

  const API_URL = "http://127.0.0.1:8000";

  const fetchTickets = async () => {
    try {
      const res = await fetch(`${API_URL}/tickets`);
      const data = await res.json();
      setTickets(data);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const createTicket = async (e) => {
    e.preventDefault();

    await fetch(`${API_URL}/tickets`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    setForm({
      title: "",
      description: "",
      priority: "low",
    });

    fetchTickets();
  };

  const resolveTicket = async (id) => {
    await fetch(`${API_URL}/tickets/${id}/resolve`, {
      method: "PATCH",
    });

    fetchTickets();
  };

  const priorityStyle = {
    low: "bg-green-100 text-green-700",
    medium: "bg-yellow-100 text-yellow-700",
    high: "bg-red-100 text-red-700",
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-blue-600 font-semibold uppercase tracking-wide">
            Support Dashboard
          </p>
          <h1 className="text-4xl font-extrabold text-slate-900 mt-2">
            Mini AI Support Ticket System
          </h1>
          <p className="text-slate-600 mt-3">
            Create, track, and resolve support tickets in one simple dashboard.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <section className="lg:col-span-1 bg-white/80 backdrop-blur p-6 rounded-3xl shadow-xl border border-white">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Create Ticket
            </h2>
            <p className="text-slate-500 text-sm mb-6">
              Fill the form below to add a new support request.
            </p>

            <form onSubmit={createTicket} className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Title
                </label>
                <input
                  type="text"
                  placeholder="Example: Login issue"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Description
                </label>
                <textarea
                  placeholder="Describe the issue..."
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 min-h-32"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">
                  Priority
                </label>
                <select
                  value={form.priority}
                  onChange={(e) =>
                    setForm({ ...form, priority: e.target.value })
                  }
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
              </div>

              <button className="w-full rounded-2xl bg-blue-600 py-3 font-bold text-white shadow-lg hover:bg-blue-700 transition">
                Submit Ticket
              </button>
            </form>
          </section>

          <section className="lg:col-span-2">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Tickets List
                </h2>
                <p className="text-slate-500 text-sm">
                  {tickets.length} ticket(s) available
                </p>
              </div>
            </div>

            <div className="grid gap-5">
              {tickets.length === 0 ? (
                <div className="bg-white/80 rounded-3xl p-10 text-center shadow border border-white">
                  <p className="text-slate-500">No tickets created yet.</p>
                </div>
              ) : (
                tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="bg-white/90 backdrop-blur rounded-3xl p-6 shadow-lg border border-white hover:shadow-xl transition"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold ${
                              priorityStyle[ticket.priority]
                            }`}
                          >
                            {ticket.priority.toUpperCase()}
                          </span>

                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold ${
                              ticket.status === "Resolved"
                                ? "bg-slate-200 text-slate-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {ticket.status}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-slate-900">
                          {ticket.title}
                        </h3>
                        <p className="text-slate-600 mt-2">
                          {ticket.description}
                        </p>
                      </div>

                      {ticket.status !== "Resolved" && (
                        <button
                          onClick={() => resolveTicket(ticket.id)}
                          className="rounded-2xl bg-emerald-600 px-5 py-3 text-white font-bold hover:bg-emerald-700 transition"
                        >
                          Resolve
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}