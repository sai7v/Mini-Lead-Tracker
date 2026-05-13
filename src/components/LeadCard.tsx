import { STAGE_COLORS } from "../constants/stages";
import type { Lead } from "../types/lead";

interface LeadCardProps {
  lead: Lead;
  onEdit: (lead: Lead) => void;
  onDelete: (id: string) => void;
}

export default function LeadCard({ lead, onEdit, onDelete }: LeadCardProps) {
  const colors = STAGE_COLORS[lead.stage];

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleDelete = () => {
    onDelete(lead.id);
  };

  return (
    <div className="group relative rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/[0.12] transition-all duration-300 p-5 animate-fade-in">
      {/* Stage indicator line */}
      <div className={`absolute top-0 left-6 right-6 h-[2px] rounded-full ${colors.dot} opacity-40 group-hover:opacity-70 transition-opacity`} />

      <div className="flex items-start justify-between gap-4">
        {/* Left content */}
        <div className="flex-1 min-w-0 space-y-3">
          {/* Name & Company */}
          <div>
            <h3 className="text-base font-semibold text-white truncate">{lead.name}</h3>
            <p className="text-sm text-zinc-400 truncate">{lead.company}</p>
          </div>

          {/* Email */}
          {lead.email && (
            <a
              href={`mailto:${lead.email}`}
              className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-indigo-400 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {lead.email}
            </a>
          )}

          {/* Notes */}
          {lead.notes && (
            <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed">
              {lead.notes}
            </p>
          )}

          {/* Meta */}
          <div className="flex items-center gap-3 text-xs text-zinc-600">
            <span>Added {formatDate(lead.createdAt)}</span>
            {lead.createdAt !== lead.updatedAt && (
              <>
                <span className="w-1 h-1 rounded-full bg-zinc-700" />
                <span>Updated {formatDate(lead.updatedAt)}</span>
              </>
            )}
          </div>
        </div>

        {/* Right side */}
        <div className="flex flex-col items-end gap-3 shrink-0">
          {/* Stage badge */}
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${colors.bg} ${colors.text} ${colors.border}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
            {lead.stage}
          </span>

          {/* Actions */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={() => onEdit(lead)}
              className="p-2 rounded-lg text-zinc-500 hover:text-indigo-400 hover:bg-indigo-500/10 transition-all cursor-pointer"
              title="Edit prospect"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={handleDelete}
              className="p-2 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
              title="Delete prospect"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
