export default function Skeleton() {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 p-4">
      {/* Search Skeleton */}
      <div className="w-full max-w-md mx-auto h-12 bg-white/10 rounded-full animate-pulse"></div>
      
      {/* Current Weather Skeleton */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 w-full animate-pulse">
        <div className="w-48 h-10 bg-white/10 rounded-lg mb-4"></div>
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 my-8">
          <div className="w-32 h-32 md:w-40 md:h-40 bg-white/10 rounded-full"></div>
          <div className="flex flex-col gap-4">
            <div className="w-32 h-24 bg-white/10 rounded-lg"></div>
            <div className="w-48 h-6 bg-white/10 rounded-lg"></div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/20">
          <div className="h-16 bg-white/10 rounded-lg"></div>
          <div className="h-16 bg-white/10 rounded-lg"></div>
          <div className="h-16 bg-white/10 rounded-lg"></div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hourly Skeleton */}
        <div className="glass-panel rounded-3xl p-6 h-48 animate-pulse">
           <div className="w-32 h-6 bg-white/10 rounded-lg mb-6"></div>
           <div className="flex gap-4">
             {[...Array(5)].map((_, i) => (
               <div key={i} className="flex-1 h-24 bg-white/10 rounded-lg"></div>
             ))}
           </div>
        </div>
        
        {/* Daily Skeleton */}
        <div className="glass-panel rounded-3xl p-6 h-64 animate-pulse">
          <div className="w-32 h-6 bg-white/10 rounded-lg mb-6"></div>
          <div className="flex flex-col gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-full h-8 bg-white/10 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
