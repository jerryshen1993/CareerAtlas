interface MetricBarProps {
  label: string
  value: number
  max: number
}

export default function MetricBar({ label, value, max }: MetricBarProps) {
  const percentage = Math.min((value / max) * 100, 100)
  return (
    <div className="mb-3">
      <div className="flex justify-between text-gray-800 font-medium mb-1">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-5 w-full bg-gray-300 rounded">
        <div
          className="h-5 bg-green-500 rounded transition-all"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  )
}