export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold mb-4">Farcaster Frame</h1>
      </div>
      
      <div className="mt-16 bg-white p-8 rounded-lg shadow-xl max-w-2xl">
        <h2 className="text-2xl font-semibold mb-4">Frame Endpoint</h2>
        <p className="mb-4">Your frame is available at:</p>
        <code className="bg-gray-100 p-3 rounded block mb-4">
          /api/frame
        </code>
        <p className="text-sm text-gray-600">
          Deploy this to Vercel or any HTTPS host, then submit the URL to 
          Warpcast for frame discovery.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">🖼️ Frame Preview</h3>
          <p className="text-sm">Test your frame at:</p>
          <a 
            href="https://warpcast.com/~/developers/frames" 
            target="_blank" 
            className="text-blue-600 underline text-sm"
          >
            Warpcast Frame Debugger
          </a>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">📚 Documentation</h3>
          <p className="text-sm mb-2">Learn more:</p>
          <ul className="text-sm space-y-1">
            <li>
              <a href="https://framesjs.org" target="_blank" className="text-green-600 underline">
                frames.js docs
              </a>
            </li>
            <li>
              <a href="https://docs.farcaster.xyz/reference/frames/spec" target="_blank" className="text-green-600 underline">
                Farcaster spec
              </a>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
