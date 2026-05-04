interface SkeletonGridProps {
  columns?: number
  count?: number
  aspectSquare?: boolean
}

export default function SkeletonGrid({
  columns = 3,
  count = 9,
  aspectSquare = true,
}: SkeletonGridProps) {
  return (
    <div
      className="grid gap-4"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`bg-gray-200 animate-pulse rounded-sm ${aspectSquare ? 'aspect-square' : ''}`}
          style={!aspectSquare ? { height: `${200 + (i % 3) * 80}px` } : {}}
        />
      ))}
    </div>
  )
}
