interface MetricBarProps {
  label: string
  value: number
  max: number
}

export default function MetricBar({ label, value, max }: MetricBarProps) {
  const percentage = Math.min((value / max) * 100, 100)
  return (
    <div className="mb-2">
      <div className="flex justify-between">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-4 w-full bg-gray-300 rounded">
        <div
          className="h-4 bg-green-500 rounded"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  )
}