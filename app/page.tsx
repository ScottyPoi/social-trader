import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Hyperliquid Social Vault
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          A Farcaster Mini App where users vote every epoch on direction and leverage for Hyperliquid markets.
        </p>
        
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">How it works</h2>
          <div className="space-y-4 text-left">
            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</div>
              <p className="text-gray-700">Users vote on direction (long/short/flat) and leverage (1x-5x) every 30 minutes</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</div>
              <p className="text-gray-700">Votes are aggregated using median leverage and majority direction</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</div>
              <p className="text-gray-700">An operator account executes trades based on the aggregated votes</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Link 
            href="/frames" 
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            Open Farcaster Frame
          </Link>
          
          <div className="text-sm text-gray-500">
            <p>Share this frame in Warpcast to start voting!</p>
            <p className="mt-2 font-mono text-xs bg-gray-100 p-2 rounded">
              {typeof window !== 'undefined' ? window.location.origin : 'https://your-app.vercel.app'}/frames
            </p>
          </div>
        </div>

        <div className="mt-12 text-sm text-gray-500">
          <p>Built with Next.js, Frog, and Hyperliquid API</p>
        </div>
      </div>
    </main>
  );
}

