import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, Bar, BarChart, XAxis, YAxis, CartesianGrid, Area, AreaChart } from 'recharts'

/** Shared palette – earthy, distinguishable hues; every pie also prints values in its legend. */
export const PALETTE = ['#527d49', '#e0a030', '#b5654a', '#8b5f9f', '#4a8f8c', '#c9b27c', '#96b98c', '#6f4a82', '#d9a58b', '#3f6238']
export const DOSHA_COLORS = { Vata: '#8b5f9f', Pitta: '#c9825f', Kapha: '#527d49' }

const tip = { borderRadius: 14, border: '1px solid #dfeadb', boxShadow: '0 8px 24px rgba(31,61,43,.15)', fontSize: 13 }

/** Donut chart with a centred label and a legend that includes the numbers (not colour alone). */
export function Donut({ data, unit = '%', colors, height = 260, center }) {
  if (!data?.length) return <Empty />
  const total = data.reduce((s, d) => s + d.value, 0)
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="52%" outerRadius="82%" paddingAngle={2} stroke="#fff" strokeWidth={2} isAnimationActive>
            {data.map((d, i) => <Cell key={i} fill={(colors && colors[d.name]) || PALETTE[i % PALETTE.length]} />)}
          </Pie>
          <Tooltip contentStyle={tip} formatter={(v, n) => [`${v}${unit}`, n]} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} formatter={(v, e) => `${v} · ${e.payload.value}${unit}`} />
        </PieChart>
      </ResponsiveContainer>
      {center && (
        <div className="pointer-events-none absolute inset-x-0 top-[calc(50%-48px)] -translate-y-1/2 text-center">
          <div className="font-display text-3xl font-semibold text-forest-800">{center.value ?? total}</div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-forest-500">{center.label}</div>
        </div>
      )}
    </div>
  )
}

export function Bars({ data, nameKey = 'name', height = 260, color = '#527d49', layout = 'horizontal' }) {
  if (!data?.length) return <Empty />
  const vertical = layout === 'vertical'
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout={vertical ? 'vertical' : 'horizontal'} margin={{ left: vertical ? 30 : 0, right: 12, top: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e9efe5" vertical={!vertical} horizontal={vertical ? false : true} />
        {vertical ? <><XAxis type="number" allowDecimals={false} fontSize={12} /><YAxis type="category" dataKey={nameKey} width={130} fontSize={11} tickLine={false} /></>
          : <><XAxis dataKey={nameKey} fontSize={11} tickLine={false} /><YAxis allowDecimals={false} fontSize={12} /></>}
        <Tooltip contentStyle={tip} cursor={{ fill: 'rgba(127,174,110,.12)' }} />
        <Bar dataKey="value" fill={color} radius={vertical ? [0, 8, 8, 0] : [8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function Trend({ data, height = 220 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ left: -18, right: 8, top: 8 }}>
        <defs><linearGradient id="trend" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#527d49" stopOpacity=".5" /><stop offset="1" stopColor="#527d49" stopOpacity="0" /></linearGradient></defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e9efe5" />
        <XAxis dataKey="day" fontSize={11} tickLine={false} interval={1} />
        <YAxis allowDecimals={false} fontSize={12} />
        <Tooltip contentStyle={tip} />
        <Area type="monotone" dataKey="count" stroke="#3f6238" strokeWidth={2.5} fill="url(#trend)" />
      </AreaChart>
    </ResponsiveContainer>
  )
}

const Empty = () => <div className="grid h-40 place-items-center rounded-2xl border border-dashed border-forest-200 text-sm text-forest-500">—</div>
