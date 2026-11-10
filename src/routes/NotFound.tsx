
export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#3A2A5E] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#A855F7]/10 blur-[120px] rounded-full -z-10" />
      
      <div className="flex flex-col items-center justify-center text-center z-10 w-full max-w-2xl">
        
        {/* Main 404 Display */}
        <div className="relative mb-6">
          {/* Large Gradient 404 */}
          <h1 className="text-9xl md:text-[16rem] font-black italic leading-none tracking-tighter bg-gradient-to-b from-[#C4B5FD] to-[#4B3774] bg-clip-text text-transparent select-none">
            404
          </h1>
          {/* Not Found Subtext on Next Line */}
          <div className="text-3xl md:text-5xl font-black uppercase italic tracking-[0.2em] text-gray-300 -mt-8 md:-mt-12">
            Not Found
          </div>
        </div>

      </div>
    </div>
  )
}