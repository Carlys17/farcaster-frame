import { getFrameHtml } from 'frames.js';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const count = searchParams.get('count') || '0';

  const html = getFrameHtml({
    version: 'vNext',
    image: `https://placehold.co/1200x630/1a1a2e/ffffff?text=Votes:+${count}`,
    imageAspectRatio: '1.91:1',
  });

  return new NextResponse(html, {
    status: 200,
    headers: { 'Content-Type': 'text/html' },
  });
}
