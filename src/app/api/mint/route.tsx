import { getFrameMessage, getFrameHtml } from 'frames.js';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await getFrameMessage(body);

  if (!result.isValid) {
    return new NextResponse('Message not valid', { status: 401 });
  }

  const html = getFrameHtml({
    version: 'vNext',
    image: 'https://placehold.co/1200x630/6366f1/ffffff?text=Mint+Your+NFT',
    imageAspectRatio: '1.91:1',
    buttons: [
      { label: '🎨 Mint NFT', action: 'tx', target: 'https://your-contract-address.base.org' },
      { label: '📋 View Collection', action: 'link', target: 'https://opensea.io/collection/your-collection' },
    ],
    postUrl: new URL('/api/mint', req.url).toString(),
    inputText: 'Enter wallet address (optional)',
  });

  return new NextResponse(html, { status: 200, headers: { 'Content-Type': 'text/html' } });
}

export const GET = POST;
