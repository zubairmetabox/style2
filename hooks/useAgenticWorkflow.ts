'use client';

import { useCallback, useMemo, useState } from 'react';
import { parseWorkflowLine, type WorkflowStep } from '@/lib/workflow';

type UseAgenticWorkflow = {
  steps: WorkflowStep[];
  isLoading: boolean;
  error: string | null;
  submitWorkflow: (description: string) => Promise<void>;
  reset: () => void;
};

export function useAgenticWorkflow(): UseAgenticWorkflow {
  const [steps, setSteps] = useState<WorkflowStep[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setSteps([]);
    setError(null);
    setIsLoading(false);
  }, []);

  const submitWorkflow = useCallback(async (description: string) => {
    const prompt = description.trim();
    if (!prompt) {
      setError('Please describe the workflow you want to automate.');
      return;
    }

    setError(null);
    setSteps([]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/agentic-workflow', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ workflow: prompt })
      });

      if (!response.ok) {
        throw new Error(`Request failed (${response.status}).`);
      }

      if (!response.body) {
        throw new Error('No streamed content received from the agent.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          const parsed = parseWorkflowLine(line);
          if (parsed) {
            setSteps((current) => [...current, parsed]);
          }
        }
      }

      const finalParsed = parseWorkflowLine(buffer);
      if (finalParsed) {
        setSteps((current) => [...current, finalParsed]);
      }
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : 'Agentic workflow generation failed.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return useMemo(
    () => ({
      steps,
      isLoading,
      error,
      submitWorkflow,
      reset
    }),
    [error, isLoading, reset, steps, submitWorkflow]
  );
}
