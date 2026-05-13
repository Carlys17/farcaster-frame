import { getFrameMessage, getFrameHtml } from 'frames.js';
import { NextRequest, NextResponse } from 'next/server';

type State = {
  voteCount: number;
  userVoted: boolean;
};

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await getFrameMessage(body);

  if (!result.isValid) {
    return new NextResponse('Message not valid', { status: 401 });
  }

  const state: State = result.state ? JSON.parse(result.state) : { voteCount: 0, userVoted: false };
  const buttonIndex = result.buttonIndex;

  if (buttonIndex === 1 && !state.userVoted) {
    state.voteCount += 1;
    state.userVoted = true;
  } else if (buttonIndex === 2) {
    state.voteCount = 0;
    state.userVoted = false;
  }

  const html = getFrameHtml({
    version: 'vNext',
    image: `https://placehold.co/1200x630/6366f1/ffffff?text=Votes:+${state.voteCount}`,
    imageAspectRatio: '1.91:1',
    buttons: [
      { label: state.userVoted ? '✓ Voted' : '👍 Vote', action: 'post' },
      { label: '🔄 Reset', action: 'post' },
      { label: '🔗 Share', action: 'link', target: 'https://warpcast.com/~/compose' },
    ],
    postUrl: new URL('/api/frame', req.url).toString(),
    state: JSON.stringify(state),
  });

  return new NextResponse(html, { status: 200, headers: { 'Content-Type': 'text/html' } });
}

export const GET = POST;
