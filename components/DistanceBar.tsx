interface Props {
  lunar: number;
  hazardous: boolean;
}

// Max lunar distance we show at full bar width — anything beyond this is 100%.
const MAX_LD = 50;

export default function DistanceBar({ lunar, hazardous }: Props) {
  const pct = Math.min((lunar / MAX_LD) * 100, 100).toFixed(1);
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-1 rounded-full ${hazardous ? "bg-red-500" : "bg-blue-400"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs text-gray-500 dark:text-gray-400 w-14 text-right whitespace-nowrap">
        {lunar.toFixed(1)} LD
      </span>
    </div>
  );
}
