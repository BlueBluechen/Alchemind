interface NavigationDotsProps {
  total: number;
  current: number;
}

export function NavigationDots({ total, current }: NavigationDotsProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      {[...Array(total)].map((_, i) => (
        <div
          key={i}
          className={`transition-all duration-300 rounded-full ${
            i === current
              ? 'w-8 h-2 bg-gradient-to-r from-[#9b7ebd] to-[#d4a5b0]'
              : 'w-2 h-2 bg-[#9b7ebd]/30'
          }`}
        />
      ))}
    </div>
  );
}
