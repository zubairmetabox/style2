export type WorkflowStep = {
  id: string;
  title: string;
  detail: string;
};

const STEP_PATTERN = /^STEP::(.+?)::(.+)$/i;

export function parseWorkflowLine(line: string): WorkflowStep | null {
  const cleaned = line.trim();
  if (!cleaned) return null;

  const match = cleaned.match(STEP_PATTERN);
  if (!match) return null;

  const [, titleRaw, detailRaw] = match;
  const title = titleRaw.trim();
  const detail = detailRaw.trim();

  if (!title || !detail) return null;

  return {
    id: crypto.randomUUID(),
    title,
    detail
  };
}

export function createFallbackSteps(input: string): WorkflowStep[] {
  const subject = input.trim() || 'manual business workflow';
  return [
    {
      id: crypto.randomUUID(),
      title: 'Capture Trigger',
      detail: `Detect when ${subject} starts and collect key context.`
    },
    {
      id: crypto.randomUUID(),
      title: 'Normalize Inputs',
      detail: 'Map incoming details into structured fields and validation checks.'
    },
    {
      id: crypto.randomUUID(),
      title: 'Execute Automation',
      detail: 'Run decision rules, route tasks, and post updates to connected tools.'
    },
    {
      id: crypto.randomUUID(),
      title: 'Confirm Completion',
      detail: 'Notify stakeholders and archive outputs with a complete audit log.'
    }
  ];
}
