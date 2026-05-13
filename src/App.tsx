import { useMemo, useState, useCallback } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { LEAD_STAGES } from "./constants/stages";
import type { Lead, LeadStage } from "./types/lead";
import StageCounters from "./components/StageCounters";
import LeadForm from "./components/LeadForm";
import LeadCard from "./components/LeadCard";
import EmptyState from "./components/EmptyState";
import DeleteModal from "./components/DeleteModal";

const STORAGE_KEY = "mini-lead-tracker-leads";

function App() {
  const [leads, setLeads] = useLocalStorage<Lead[]>(STORAGE_KEY, []);
  const [activeFilter, setActiveFilter] = useState<LeadStage | "All">("All");
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [deletingLead, setDeletingLead] = useState<Lead | null>(null);

  // Compute stage counts
  const counts = useMemo(() => {
    const c: Record<LeadStage | "All", number> = { All: leads.length } as Record<LeadStage | "All", number>;
    LEAD_STAGES.forEach((stage) => {
      c[stage] = leads.filter((l) => l.stage === stage).length;
    });
    return c;
  }, [leads]);

  // Filter leads
  const filteredLeads = useMemo(() => {
    const filtered = activeFilter === "All"
      ? leads
      : leads.filter((l) => l.stage === activeFilter);
    // Sort by most recent first
    return [...filtered].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [leads, activeFilter]);

  // Add lead
  const handleAddLead = useCallback(
    (data: Omit<Lead, "id" | "createdAt" | "updatedAt">) => {
      const now = new Date().toISOString();
      const newLead: Lead = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: now,
        updatedAt: now,
      };
      setLeads((prev) => [...prev, newLead]);
    },
    [setLeads]
  );

  // Edit lead
  const handleEditLead = useCallback(
    (data: Omit<Lead, "id" | "createdAt" | "updatedAt">) => {
      if (!editingLead) return;
      setLeads((prev) =>
        prev.map((l) =>
          l.id === editingLead.id
            ? { ...l, ...data, updatedAt: new Date().toISOString() }
            : l
        )
      );
      setEditingLead(null);
    },
    [editingLead, setLeads]
  );

  // Delete lead
  const handleDeleteLead = useCallback(
    (id: string) => {
      const lead = leads.find((l) => l.id === id);
      if (lead) setDeletingLead(lead);
    },
    [leads]
  );

  const confirmDelete = useCallback(() => {
    if (!deletingLead) return;
    setLeads((prev) => prev.filter((l) => l.id !== deletingLead.id));
    setDeletingLead(null);
  }, [deletingLead, setLeads]);

  return (
    <div className="relative z-10 min-h-screen">
      {/* Background gradient orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-500/[0.07] rounded-full blur-[120px] animate-glow-pulse" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-purple-500/[0.05] rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: "1.5s" }} />
        <div className="absolute -bottom-40 right-1/3 w-72 h-72 bg-cyan-500/[0.04] rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Header */}
        <header className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Sales Pipeline Tracker
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Mini Lead Tracker
          </h1>
          <p className="text-zinc-500 text-sm sm:text-base max-w-md mx-auto">
            Track and manage your sales prospects in one place. Simple, fast, and works offline.
          </p>
        </header>

        {/* Stage Counters */}
        <StageCounters
          counts={counts}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        {/* Lead Form */}
        <LeadForm
          onSubmit={editingLead ? handleEditLead : handleAddLead}
          editingLead={editingLead}
          onCancel={() => setEditingLead(null)}
        />

        {/* Lead List */}
        <section className="space-y-3">
          {/* List header */}
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-medium text-zinc-400">
              {activeFilter === "All" ? "All Prospects" : `${activeFilter} Prospects`}
              <span className="ml-2 text-zinc-600">({filteredLeads.length})</span>
            </h2>
            {activeFilter !== "All" && (
              <button
                onClick={() => setActiveFilter("All")}
                className="text-xs text-zinc-500 hover:text-indigo-400 transition-colors cursor-pointer"
              >
                Clear filter
              </button>
            )}
          </div>

          {/* Cards or empty state */}
          {filteredLeads.length === 0 ? (
            <EmptyState
              isFiltered={activeFilter !== "All"}
              filterName={activeFilter}
            />
          ) : (
            <div className="space-y-3">
              {filteredLeads.map((lead) => (
                <LeadCard
                  key={lead.id}
                  lead={lead}
                  onEdit={setEditingLead}
                  onDelete={handleDeleteLead}
                />
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="text-center text-xs text-zinc-700 pt-8 pb-4">
          Built with React + TypeScript + TailwindCSS — Data stored locally
        </footer>
      </div>

      {/* Delete Modal */}
      {deletingLead && (
        <DeleteModal
          lead={deletingLead}
          onConfirm={confirmDelete}
          onCancel={() => setDeletingLead(null)}
        />
      )}
    </div>
  );
}

export default App;
