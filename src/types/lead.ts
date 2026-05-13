export type LeadStage =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Proposal"
  | "Won"
  | "Lost";

export type Lead = {
  id: string;
  name: string;
  company: string;
  email?: string;
  stage: LeadStage;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};
