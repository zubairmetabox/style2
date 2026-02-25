import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { createFallbackSteps } from '@/lib/workflow';

export const runtime = 'nodejs';

function fallbackStream(workflow: string) {
  const encoder = new TextEncoder();
  const lines = createFallbackSteps(workflow).map((step) => `STEP::${step.title}::${step.detail}\n`);

  return new ReadableStream({
    start(controller) {
      for (const line of lines) {
        controller.enqueue(encoder.encode(line));
      }
      controller.close();
    }
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { workflow?: string };
    const workflow = body.workflow?.trim();

    if (!workflow) {
      return new Response('A workflow description is required.', { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return new Response(fallbackStream(workflow), {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8'
        }
      });
    }

    const result = streamText({
      model: openai(process.env.OPENAI_MODEL ?? 'gpt-4.1-mini'),
      temperature: 0.35,
      system:
        'You are an enterprise process automation architect. Output only one step per line in this exact format: STEP::Title::Detail. Return 4-7 lines. Avoid any extra text.',
      prompt: workflow
    });

    return result.toTextStreamResponse({
      headers: {
        'Content-Type': 'text/plain; charset=utf-8'
      }
    });
  } catch {
    return new Response('Failed to generate workflow steps.', { status: 500 });
  }
}
