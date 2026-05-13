# Farcaster Frame Mini App

Interactive Farcaster Frames built with frames.js and Next.js.

## 🎯 Features

- ✅ **Voting Frame** - Interactive poll with state persistence
- ✅ **Mint Frame** - NFT minting with transaction support
- ✅ **Quiz Frame** - Multi-question interactive quiz
- ✅ **Base Integration** - Ready for Base chain deployments

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Test Your Frame

Use Warpcast Frame Debugger:
- https://warpcast.com/~/developers/frames

Or use ngrok for local testing:
```bash
ngrok http 3000
# Then submit https://your-ngrok-url.ngrok.io/api/frame to Warpcast
```

## 📁 Frame Endpoints

| Endpoint | Description | Action Type |
|----------|-------------|-------------|
| `/api/frame` | Voting poll | `post` |
| `/api/mint` | NFT mint | `tx` |
| `/api/quiz` | Interactive quiz | `post` |

## 🛠️ Frame Types

### 1. Voting Frame (`/api/frame`)
Simple poll with vote counting. Tracks state across interactions.

**Features:**
- Vote button (one vote per user)
- Reset button
- Share button
- State persistence via `state` parameter

### 2. Mint Frame (`/api/mint`)
NFT minting frame with transaction support.

**Features:**
- Transaction button (opens wallet)
- Link to collection
- Optional text input for wallet address

**Setup:**
Replace `https://your-contract-address.base.org` with your actual mint contract URL.

### 3. Quiz Frame (`/api/quiz`)
Multi-question quiz with score tracking.

**Features:**
- Multiple choice questions
- Score tracking
- Progress through questions
- Final results

## 📦 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Deploy automatically

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Alternative: Railway, Render, Fly.io

Any platform that supports Next.js will work.

## 🔧 Configuration

### Update Frame Images

Replace placeholder images in each route:

```typescript
image: {
  src: 'https://your-cdn.com/image.png',
  aspectRatio: '1.91:1',
}
```

### Add Custom State

```typescript
type State = {
  // Your custom state
  voteCount: number;
  userVoted: boolean;
};
```

### Transaction Frames

For tx frames, ensure your contract:
- Is deployed on Base (or supported chain)
- Has verified source code
- Supports frame transaction standards

## 📚 Resources

- [frames.js Documentation](https://framesjs.org)
- [Farcaster Frame Spec](https://docs.farcaster.xyz/reference/frames/spec)
- [Warpcast Frame Debugger](https://warpcast.com/~/developers/frames)
- [OnchainKit (Base)](https://onchainkit.xyz)

## 🎨 Customization

### Add More Buttons

```typescript
buttons: [
  { label: 'Button 1', action: 'post' },
  { label: 'Button 2', action: 'link', target: 'https://...' },
  { label: 'Button 3', action: 'tx', target: 'https://...' },
  { label: 'Button 4', action: 'mint', target: 'https://...' },
]
```

### Input Fields

```typescript
input: {
  text: 'Enter your answer...',
}
```

### State Management

```typescript
state: {
  state: JSON.stringify({ key: value }),
}
```

## 🔐 Security

- Always validate frame messages with `getFrameMessage()`
- Verify `isValid` before processing
- Use HTTPS in production
- Rate limit your endpoints

## 📝 License

MIT
