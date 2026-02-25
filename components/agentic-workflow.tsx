'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { useAgenticWorkflow } from '@/hooks/useAgenticWorkflow';

export function AgenticWorkflow() {
  const [workflow, setWorkflow] = useState('');
  const { steps, isLoading, error, submitWorkflow, reset } = useAgenticWorkflow();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitWorkflow(workflow);
  }

  return (
    <section id="automator" className="relative rounded-2xl border border-neon/40 bg-black/30 p-6 shadow-panel backdrop-blur">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl tracking-[0.15em] text-white">Business Process Automator</h2>
        <button
          type="button"
          onClick={reset}
          className="rounded-md border border-neon/50 px-3 py-1 text-sm uppercase tracking-[0.1em] text-neon transition hover:bg-neon/10"
        >
          Reset
        </button>
      </div>

      <form onSubmit={onSubmit} className="space-y-3">
        <label htmlFor="workflow" className="block text-sm uppercase tracking-[0.1em] text-neon/90">
          Describe your manual workflow
        </label>
        <textarea
          id="workflow"
          value={workflow}
          onChange={(event) => setWorkflow(event.target.value)}
          rows={4}
          placeholder="Ex: A sales rep gets lead emails, copies details to CRM, asks finance for quote approval, and then sends a proposal PDF."
          className="w-full rounded-lg border border-neon/35 bg-ink/80 p-3 text-base text-white outline-none ring-neon/70 placeholder:text-white/35 focus:ring"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-neon px-5 py-2 font-display text-sm font-semibold uppercase tracking-[0.16em] text-[#06110e] shadow-neon transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isLoading ? 'Streaming Agent...' : 'Generate Automation Flow'}
        </button>
      </form>

      {error ? <p className="mt-4 text-sm text-red-300">{error}</p> : null}

      <div className="mt-8 space-y-4">
        {steps.length === 0 && !isLoading ? (
          <p className="text-white/70">Your generated flowchart will appear here as the agent streams each step.</p>
        ) : null}

        {steps.map((step, index) => (
          <div key={step.id}>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              className="rounded-xl border border-neon/35 bg-ink/80 p-4"
            >
              <p className="text-xs uppercase tracking-[0.12em] text-neon">Step {index + 1}</p>
              <h3 className="mt-1 font-display text-lg text-white">{step.title}</h3>
              <p className="mt-1 text-white/80">{step.detail}</p>
            </motion.div>
            {index < steps.length - 1 ? (
              <div className="mx-auto my-2 h-8 w-px bg-gradient-to-b from-neon/70 to-transparent" aria-hidden="true" />
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
