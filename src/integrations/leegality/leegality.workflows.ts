export enum WorkflowType {
  AGREEMENT_AADHAAR = "AGREEMENT_AADHAAR",
  AGREEMENT_VIRTUAL = "AGREEMENT_VIRTUAL",
  LOAN_NESL = "LOAN_NESL",
}

export const WORKFLOW_MAP: Record<WorkflowType, string> = {
  [WorkflowType.AGREEMENT_AADHAAR]: process.env.WF_AGREEMENT_AADHAAR!,
  [WorkflowType.AGREEMENT_VIRTUAL]: process.env.WF_AGREEMENT_VIRTUAL!,
  [WorkflowType.LOAN_NESL]: process.env.WF_LOAN_NESL!,
};
