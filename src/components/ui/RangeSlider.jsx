const THUMB =
  'pointer-events-none absolute inset-x-0 top-0 h-8 w-full appearance-none bg-transparent outline-none ' +
  '[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-3 [&::-webkit-slider-thumb]:border-solid [&::-webkit-slider-thumb]:border-brand [&::-webkit-slider-thumb]:bg-white ' +
  '[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:cursor-grab [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-3 [&::-moz-range-thumb]:border-solid [&::-moz-range-thumb]:border-brand [&::-moz-range-thumb]:bg-white ' +
  'focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-accent/40 focus-visible:[&::-moz-range-thumb]:ring-4 focus-visible:[&::-moz-range-thumb]:ring-accent/40'

// Slider with two handles, made of two range inputs on top of each other.
//   <RangeSlider label="price" limits={[0, 900]} step={50} value={[100, 500]} onChange={([lo, hi]) => ...} />
export default function RangeSlider({
  label,
  limits,
  step = 1,
  value,
  onChange,
  format = String,
}) {
  const [min, max] = limits
  const [low, high] = value
  const percent = (n) => ((n - min) / (max - min)) * 100
  const shared = { type: 'range', min, max, step, className: THUMB }

  return (
    <div className="relative h-8">
      <div className="bg-line absolute inset-x-0 top-3.5 h-1 rounded-full" />
      <div
        className="bg-brand absolute top-3.5 h-1"
        style={{ left: `${percent(low)}%`, right: `${100 - percent(high)}%` }}
      />
      <input
        {...shared}
        aria-label={`Lowest ${label}`}
        aria-valuetext={format(low)}
        value={low}
        // When both handles meet at the far right, the low one must stay on top to be movable.
        style={{ zIndex: low > (min + max) / 2 ? 2 : 1 }}
        onChange={(e) => onChange([Math.min(Number(e.target.value), high), high])}
      />
      <input
        {...shared}
        aria-label={`Highest ${label}`}
        aria-valuetext={format(high)}
        value={high}
        style={{ zIndex: 1 }}
        onChange={(e) => onChange([low, Math.max(Number(e.target.value), low)])}
      />
    </div>
  )
}
