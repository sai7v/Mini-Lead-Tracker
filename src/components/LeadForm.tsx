import { LEAD_STAGES, STAGE_COLORS } from "../constants/stages";
import type { Lead, LeadStage } from "../types/lead";
import { useState, useEffect } from "react";

interface LeadFormProps {
  onSubmit: (lead: Omit<Lead, "id" | "createdAt" | "updatedAt">) => void;
  editingLead?: Lead | null;
  onCancel?: () => void;
}

export default function LeadForm({ onSubmit, editingLead, onCancel }: LeadFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [stage, setStage] = useState<LeadStage>("New");
  const [notes, setNotes] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (editingLead) {
      setName(editingLead.name);
      setCompany(editingLead.company);
      setEmail(editingLead.email || "");
      setStage(editingLead.stage);
      setNotes(editingLead.notes || "");
      setIsOpen(true);
    }
  }, [editingLead]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!company.trim()) newErrors.company = "Company is required";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Invalid email format";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      name: name.trim(),
      company: company.trim(),
      email: email.trim() || undefined,
      stage,
      notes: notes.trim() || undefined,
    });

    resetForm();
  };

  const resetForm = () => {
    setName("");
    setCompany("");
    setEmail("");
    setStage("New");
    setNotes("");
    setErrors({});
    if (!editingLead) setIsOpen(false);
    if (onCancel) onCancel();
  };

  const isEditing = !!editingLead;

  return (
    <div className="relative">
      {/* Toggle button - only show when not editing */}
      {!isEditing && (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 cursor-pointer
            ${isOpen
              ? "bg-white/5 text-zinc-400 border border-white/10 hover:bg-white/10"
              : "bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.01]"
            }`}
        >
          {isOpen ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Cancel
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add New Prospect
            </>
          )}
        </button>
      )}

      {/* Form */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen || isEditing ? "max-h-[700px] opacity-100 mt-4" : "max-h-0 opacity-0"}`}>
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 space-y-5"
        >
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-sm">
              {isEditing ? "✏️" : "✦"}
            </span>
            {isEditing ? "Edit Prospect" : "New Prospect"}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label htmlFor="lead-name" className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                Name <span className="text-red-400">*</span>
              </label>
              <input
                id="lead-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className={`w-full bg-white/5 border rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 transition-all
                  ${errors.name ? "border-red-500/50 focus:ring-red-500/30" : "border-white/10 focus:ring-indigo-500/30 focus:border-indigo-500/50"}`}
              />
              {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
            </div>

            {/* Company */}
            <div className="space-y-1.5">
              <label htmlFor="lead-company" className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                Company <span className="text-red-400">*</span>
              </label>
              <input
                id="lead-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme Corp"
                className={`w-full bg-white/5 border rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 transition-all
                  ${errors.company ? "border-red-500/50 focus:ring-red-500/30" : "border-white/10 focus:ring-indigo-500/30 focus:border-indigo-500/50"}`}
              />
              {errors.company && <p className="text-xs text-red-400">{errors.company}</p>}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="lead-email" className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                Email
              </label>
              <input
                id="lead-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@acme.com"
                className={`w-full bg-white/5 border rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 transition-all
                  ${errors.email ? "border-red-500/50 focus:ring-red-500/30" : "border-white/10 focus:ring-indigo-500/30 focus:border-indigo-500/50"}`}
              />
              {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
            </div>

            {/* Stage */}
            <div className="space-y-1.5">
              <label htmlFor="lead-stage" className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                Stage <span className="text-red-400">*</span>
              </label>
              <select
                id="lead-stage"
                value={stage}
                onChange={(e) => setStage(e.target.value as LeadStage)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 transition-all appearance-none cursor-pointer"
              >
                {LEAD_STAGES.map((s) => (
                  <option key={s} value={s} className="bg-zinc-900 text-white">
                    {STAGE_COLORS[s] ? "● " : ""}{s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1.5">
            <label htmlFor="lead-notes" className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
              Notes
            </label>
            <textarea
              id="lead-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Additional notes about this prospect..."
              rows={3}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 transition-all resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="flex-1 sm:flex-none px-8 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-semibold rounded-lg shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
            >
              {isEditing ? "Save Changes" : "Add Prospect"}
            </button>
            {(isEditing || isOpen) && (
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-2.5 text-sm font-medium text-zinc-400 hover:text-white border border-white/10 rounded-lg hover:bg-white/5 transition-all cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
