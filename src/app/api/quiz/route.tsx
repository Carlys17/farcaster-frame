import { getFrameMessage, getFrameHtml } from 'frames.js';
import { NextRequest, NextResponse } from 'next/server';

type QuizState = { currentQuestion: number; score: number; answered: boolean; };

const QUESTIONS = [
  { question: "What is Farcaster?", options: ["A blockchain", "A social protocol", "A DEX", "A wallet"], correct: 1 },
  { question: "What chain is Farcaster on?", options: ["Ethereum", "Solana", "Optimism", "Base"], correct: 2 },
];

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await getFrameMessage(body);

  if (!result.isValid) {
    return new NextResponse('Message not valid', { status: 401 });
  }

  let state: QuizState = result.state ? JSON.parse(result.state) : { currentQuestion: 0, score: 0, answered: false };
  const buttonIndex = result.buttonIndex;
  const currentQ = QUESTIONS[state.currentQuestion];

  if (!state.answered && buttonIndex) {
    state.answered = true;
    if (buttonIndex - 1 === currentQ.correct) state.score += 1;
  }

  if (state.answered && buttonIndex === 5) {
    if (state.currentQuestion < QUESTIONS.length - 1) {
      state.currentQuestion += 1;
      state.answered = false;
    }
  }

  const buttons = currentQ.options.map((opt, i) => ({
    label: state.answered ? (i === currentQ.correct ? '✓' : '✗') + ' ' + opt : opt,
    action: 'post' as const,
  }));

  if (state.answered) {
    buttons.push({ label: state.currentQuestion < QUESTIONS.length - 1 ? 'Next →' : '🏆 Results', action: 'post' as const });
  }

  const html = getFrameHtml({
    version: 'vNext',
    image: `https://placehold.co/1200x630/10b981/ffffff?text=${encodeURIComponent(currentQ.question)}`,
    imageAspectRatio: '1.91:1',
    buttons,
    postUrl: new URL('/api/quiz', req.url).toString(),
    state: JSON.stringify(state),
  });

  return new NextResponse(html, { status: 200, headers: { 'Content-Type': 'text/html' } });
}

export const GET = POST;
