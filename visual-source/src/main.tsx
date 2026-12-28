import * as React from "react"
import { createRoot } from "react-dom/client"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, ReferenceLine, XAxis, YAxis, Label, Cell } from "recharts"
import { ArrowDown, ArrowRight, ArrowUp, Calendar, Check, CircleAlert, Clock, FileText, Mail, MessageCircle, Moon, Package, Phone, Printer, Search, ShoppingCart, Star, Sun, Truck, User, Wallet, Wrench } from "lucide-react"
import { cn } from "cn"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/card"
import { Badge } from "@/ui/badge"
import { Button } from "@/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/ui/table"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/ui/chart"
import "./index.css"

type Any = any
const root = document.documentElement
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
const C = (i: number) => `var(--c${(i % 6) + 1})`
let cur = ""
const day = (s: string) => { const p = String(s).split("-"); return new Date(+p[0], +p[1] - 1, +p[2] || 1) }
const nice = (d: any, y = false) => (d instanceof Date ? d : typeof d === "number" ? new Date(d) : day(d)).toLocaleDateString(undefined, { day: "numeric", month: "short", ...(y ? { year: "numeric" } : {}) } as Any)
function fmt(v: number, u?: string, short = false) {
  if (typeof v !== "number") return String(v ?? "")
  const a = Math.abs(v), s = v < 0 ? "\u2212" : "", big = short && a >= 1e4
  const n = big ? (a / (a >= 1e6 ? 1e6 : 1e3)).toLocaleString(undefined, { maximumFractionDigits: 1 }) + (a >= 1e6 ? "m" : "k") : a.toLocaleString(undefined, { maximumFractionDigits: a < 100 ? 1 : 0 })
  if (u === "money") return s + cur + n
  if (u === "percent") return s + n + "%"
  if (u === "days" || u === "hours") return s + n + " " + (a === 1 ? u.slice(0, -1) : u)
  return s + n
}
const ICONS: Any = { mail: Mail, phone: Phone, calendar: Calendar, person: User, money: Wallet, delivery: Truck, document: FileText, chat: MessageCircle, shop: ShoppingCart, work: Wrench, star: Star, wait: Clock, done: Check, problem: CircleAlert, search: Search, stock: Package }
function axis(vals: number[]) {
  let lo = Math.min(0, ...vals), hi = Math.max(0, ...vals); const raw = (hi - lo) / 4 || 1, m = Math.pow(10, Math.floor(Math.log10(raw))), s = [1, 2, 5, 10].map((k) => k * m).find((k) => k >= raw)!
  lo = Math.floor(lo / s) * s; hi = Math.ceil(hi / s) * s
  const ticks = []; for (let v = lo; v <= hi + s / 2; v += s) ticks.push(+v.toFixed(6))
  return { domain: [lo, hi] as Any, ticks }
}
const TICK = { fill: "var(--muted-foreground)" }
const anyHi = (a: Any[]) => a.some((i) => i.highlight)

function CountUp({ v, u, short }: Any) {
  const [n, set] = React.useState(calm || typeof v !== "number" ? v : 0)
  React.useEffect(() => {
    if (calm || typeof v !== "number") return
    let id = 0; const t0 = performance.now(), whole = Number.isInteger(v)
    const f = (t: number) => { const k = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - k, 3); set(k === 1 ? v : whole ? Math.round(v * e) : v * e); if (k < 1) id = requestAnimationFrame(f) }
    id = requestAnimationFrame(f)
    const done = () => { cancelAnimationFrame(id); set(v) }
    addEventListener("beforeprint", done)
    return () => { cancelAnimationFrame(id); removeEventListener("beforeprint", done) }
  }, [v])
  return <>{fmt(n, u, short)}</>
}

function Change({ s, onHero }: Any) {
  if (s.change == null) return null
  const up = s.change > 0, ok = s.change === 0 ? null : up === (s.good !== "down"), I = up ? ArrowUp : ArrowDown
  return <span className={cn("inline-flex items-center gap-1 text-sm font-medium", onHero ? "text-white" : ok == null ? "text-muted-foreground" : ok ? "text-good" : "text-bad")}>
    {s.change !== 0 && <I className="size-3.5" />}{s.change === 0 ? "No change" : fmt(Math.abs(s.change), s.changeUnit || "percent")}{ok != null && (ok ? " better" : " worse")}{s.versus ? " than " + s.versus : ""}</span>
}

function Hero({ d, dark, setDark, children }: Any) {
  const st = (d.stats || []).slice(0, 4)
  return <header className="rise relative overflow-hidden rounded-3xl bg-hero text-white">
    <svg aria-hidden className="pointer-events-none absolute -right-24 -top-40 size-[560px] max-sm:hidden" viewBox="0 0 560 560" fill="none" stroke="#fff">{[85, 143, 201, 259].map((r, i) => <circle key={r} cx="280" cy="280" r={r} strokeWidth="30" opacity={0.11 - i * 0.022} />)}</svg>
    <div className="relative p-7 sm:p-12">
      <div className="flex items-start justify-between gap-4">
        <p className="text-white/85">{d.title}</p>
        <div className="no-print -mr-2 -mt-2 flex shrink-0 gap-1">
          <Button variant="ghost" size="icon" aria-label="Print or save as PDF" title="Print or save as PDF" className="hover:bg-white/15 hover:text-white dark:hover:bg-white/15" onClick={() => print()}><Printer /></Button>
          <Button variant="ghost" size="icon" aria-label="Switch light or dark" title="Switch light or dark" className="hover:bg-white/15 hover:text-white dark:hover:bg-white/15" onClick={() => setDark(!dark)}>{dark ? <Sun /> : <Moon />}</Button>
        </div>
      </div>
      <h1 className="mt-3 max-w-[18ch] text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{d.takeaway}</h1>
      {d.summary && <p className="mt-5 max-w-[52ch] text-pretty text-lg text-white/85">{d.summary}</p>}
      {st.length > 0 && <div className="mt-10 flex flex-wrap gap-x-12 gap-y-7">{st.map((s: Any, i: number) =>
        <div key={i}><div className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl"><CountUp v={s.value} u={s.unit} short /></div><div className="mt-1 text-sm text-white/85">{s.label}</div><Change s={s} onHero /></div>)}</div>}
      {children}
    </div>
  </header>
}

/* ---------- blocks ---------- */
function ChartOrTable({ b, chart, heads, rows }: Any) {
  return <Tabs defaultValue="chart" className="gap-0">
    <CardHeader><CardTitle className="text-lg leading-snug">{b.title}</CardTitle>{b.note && <CardDescription>{b.note}</CardDescription>}
      <CardAction className="no-print"><TabsList><TabsTrigger value="chart">Chart</TabsTrigger><TabsTrigger value="table">Numbers</TabsTrigger></TabsList></CardAction></CardHeader>
    <CardContent className="pt-6"><TabsContent value="chart">{chart}</TabsContent>
      <TabsContent value="table"><Table><TableHeader><TableRow>{heads.map((h: string, i: number) => <TableHead key={i} className={i ? "text-right" : ""}>{h}</TableHead>)}</TableRow></TableHeader>
        <TableBody>{rows.map((r: Any[], i: number) => <TableRow key={i}>{r.map((c, j) => <TableCell key={j} className={j ? "text-right tabular-nums" : ""}>{c}</TableCell>)}</TableRow>)}</TableBody></Table></TabsContent></CardContent>
  </Tabs>
}
const tip = (u: string, cfg: Any) => <ChartTooltip content={<ChartTooltipContent labelFormatter={(_: Any, p: Any) => p?.[0]?.payload?.full} formatter={(v: Any, n: Any) => <div className="flex w-full items-center gap-2"><i className="size-2.5 rounded-[3px]" style={{ background: cfg[n]?.color }} /><span className="text-muted-foreground">{cfg[n]?.label}</span><b className="ml-auto pl-4 font-medium tabular-nums">{fmt(v, u)}</b></div>} />} />

function LineBlock({ b }: Any) {
  const S = b.series.slice(0, 3), m = new Map<number, Any>()
  S.forEach((s: Any, i: number) => s.points.forEach(([d, v]: Any) => { const t = +day(d); m.set(t, { ...(m.get(t) || { t, full: nice(t, true) }), ["s" + i]: v }) }))
  const rows = [...m.values()].sort((a, z) => a.t - z.t), cfg: Any = Object.fromEntries(S.map((s: Any, i: number) => ["s" + i, { label: s.name || b.title || "Value", color: C(i) }]))
  const gid = "g" + React.useId().replace(/\W/g, ""), one = S.length === 1, K: Any = one ? AreaChart : LineChart
  const lastDot = (i: number) => (p: Any) => p.index === rows.length - 1 && p.cy != null ? <circle key={p.index} cx={p.cx} cy={p.cy} r={6} fill={C(i)} stroke="var(--card)" strokeWidth={3} /> : <g key={p.index} />
  const chart = <ChartContainer config={cfg} className="aspect-auto h-[320px] w-full"><K data={rows} accessibilityLayer margin={{ top: b.marks?.length ? 26 : 12, right: 18, left: 0, bottom: 0 }}>
    <defs><linearGradient id={gid} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={C(0)} stopOpacity={0.45} /><stop offset="1" stopColor={C(0)} stopOpacity={0.03} /></linearGradient></defs>
    <CartesianGrid vertical={false} /><XAxis dataKey="t" type="number" scale="time" domain={["dataMin", "dataMax"]} ticks={rows.map((r) => r.t)} tickFormatter={(t) => nice(t)} tickLine={false} axisLine={false} tickMargin={10} minTickGap={24} tick={TICK} padding={{ left: 14, right: 14 }} />
    <YAxis width={62} tickLine={false} axisLine={false} tickFormatter={(v) => fmt(v, b.unit, true)} tick={TICK} {...axis([...S.flatMap((s: Any) => s.points.map((p: Any) => p[1])), ...(b.target != null ? [b.target] : [])])} />
    {tip(b.unit, cfg)}{!one && <ChartLegend content={<ChartLegendContent className="text-sm" />} />}
    {b.target != null && <ReferenceLine y={b.target} stroke="var(--muted-foreground)" strokeDasharray="5 4"><Label value={"Target " + fmt(b.target, b.unit, true)} position="insideBottomLeft" fill="var(--muted-foreground)" fontSize={12} /></ReferenceLine>}
    {(b.marks || []).map((k: Any, i: number) => <ReferenceLine key={i} x={+day(k.date)} stroke="var(--muted-foreground)" strokeDasharray="2 3"><Label value={k.label} position="top" fill="var(--foreground)" fontSize={12} /></ReferenceLine>)}
    {S.map((_: Any, i: number) => one ? <Area key={i} dataKey={"s" + i} type="monotone" stroke={C(i)} strokeWidth={3} fill={`url(#${gid})`} dot={lastDot(i)} activeDot={{ r: 6 }} isAnimationActive={!calm} connectNulls /> : <Line key={i} dataKey={"s" + i} type="monotone" stroke={C(i)} strokeWidth={3} dot={lastDot(i)} activeDot={{ r: 6 }} isAnimationActive={!calm} connectNulls />)}
  </K></ChartContainer>
  return <ChartOrTable b={b} chart={chart} heads={["Date", ...S.map((s: Any) => s.name || "Value")]} rows={rows.map((r) => [r.full, ...S.map((_: Any, i: number) => r["s" + i] == null ? "\u2013" : fmt(r["s" + i], b.unit))])} />
}

function ColumnsBlock({ b }: Any) {
  const S = b.series.slice(0, 6), rows = b.labels.map((l: string, i: number) => ({ l, full: l, ...Object.fromEntries(S.map((s: Any, j: number) => ["s" + j, s.values[i]])) }))
  const cfg: Any = Object.fromEntries(S.map((s: Any, i: number) => ["s" + i, { label: s.name || b.title || "Value", color: C(i) }])), one = S.length === 1
  const chart = <ChartContainer config={cfg} className="aspect-auto h-[320px] w-full"><BarChart data={rows} stackOffset="sign" accessibilityLayer margin={{ top: 22, right: 8, left: 0, bottom: 0 }} barCategoryGap="22%">
    <CartesianGrid vertical={false} /><XAxis dataKey="l" tick={TICK} tickLine={false} axisLine={false} tickMargin={10} /><YAxis width={62} tickLine={false} axisLine={false} tick={TICK} tickFormatter={(v) => fmt(v, b.unit, true)} {...axis(rows.flatMap((r: Any) => { const v = S.map((_: Any, i: number) => r["s" + i] || 0); return b.stacked === false ? v : [v.filter((x: number) => x > 0).reduce((a: number, x: number) => a + x, 0), v.filter((x: number) => x < 0).reduce((a: number, x: number) => a + x, 0)] }))} />
    {tip(b.unit, cfg)}{!one && <ChartLegend content={<ChartLegendContent className="flex-wrap text-sm" />} />}
    {S.map((_: Any, i: number) => <Bar key={i} dataKey={"s" + i} stackId={b.stacked === false ? undefined : "a"} fill={C(i)} stroke="var(--card)" strokeWidth={one ? 0 : 2} radius={one || b.stacked === false ? [8, 8, 0, 0] : i === S.length - 1 ? [6, 6, 0, 0] : 0} maxBarSize={64} isAnimationActive={!calm}>
      {one && b.highlight != null && rows.map((r: Any, j: number) => <Cell key={j} fill={r.l === b.highlight ? C(0) : "var(--quiet)"} />)}</Bar>)}
  </BarChart></ChartContainer>
  return <ChartOrTable b={b} chart={chart} heads={["", ...S.map((s: Any) => s.name || "Value")]} rows={rows.map((r: Any) => [r.l, ...S.map((_: Any, i: number) => fmt(r["s" + i], b.unit))])} />
}

function BarsBlock({ b }: Any) {
  const v = b.items.map((i: Any) => i.value), lo = Math.min(0, ...v), hi = Math.max(0, ...v), s = hi - lo || 1, h = anyHi(b.items)
  return <div className="grid gap-5">{b.items.map((i: Any, n: number) => <div key={n}>
    <div className="mb-2 flex items-baseline justify-between gap-4"><span className={cn((!h || i.highlight) && "font-medium")}>{i.label}{i.note && <span className="block text-sm font-normal text-muted-foreground">{i.note}</span>}</span><b className="whitespace-nowrap text-lg font-semibold tabular-nums">{fmt(i.value, b.unit)}</b></div>
    <div className="relative h-7 rounded-lg bg-muted"><div className="grow-x absolute inset-y-0 min-w-1 rounded-lg" style={{ left: ((Math.min(0, i.value) - lo) / s) * 100 + "%", width: (Math.abs(i.value) / s) * 100 + "%", background: !h || i.highlight ? C(0) : "var(--quiet)", animationDelay: n * 70 + "ms", transformOrigin: i.value < 0 ? "right" : "left" }} /></div></div>)}</div>
}

function StepsBlock({ b }: Any) {
  const I = b.items, top = I[0].value || 1, h = anyHi(I), W = 100 / I.length
  const y = (v: number) => 50 - Math.max(1.5, (v / top) * 48)
  const hot = I.findIndex((i: Any) => i.highlight), worst = hot > 0 ? hot : I.reduce((w: number, i: Any, n: number) => n && I[n - 1].value - i.value > (w ? I[w - 1].value - I[w].value : 0) ? n : w, 0)
  const lost = (n: number) => { const p = I[n - 1].value, l = p - I[n].value; return l <= 0 ? "none lost" : `${fmt(l, b.unit)} lost (${Math.round((l / p) * 100)}%)` }
  return <>
    <div className="max-md:hidden">
      <div className="grid" style={{ gridTemplateColumns: `repeat(${I.length},1fr)` }}>{I.map((i: Any, n: number) => <div key={n} className="pr-4"><div className="text-sm text-muted-foreground">{i.label}</div><div className="text-3xl font-semibold tracking-tight tabular-nums"><CountUp v={i.value} u={b.unit} /></div></div>)}</div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="my-5 h-56 w-full" aria-hidden>{I.map((i: Any, n: number) => { const nx = I[n + 1]?.value ?? i.value, x = n * W, a = y(i.value), z = y(nx), m = x + W * 0.55, e = x + W + (n < I.length - 1 ? 0.15 : 0)
        return <path key={n} className="rise" style={{ animationDelay: n * 110 + "ms" }} fill={h ? (i.highlight ? C(0) : "var(--quiet)") : C(0)} opacity={h ? 1 : 1 - n * 0.13} d={`M${x} ${a} L${m} ${a} C${x + W * 0.8} ${a} ${x + W * 0.8} ${z} ${e} ${z} L${e} ${100 - z} C${x + W * 0.8} ${100 - z} ${x + W * 0.8} ${100 - a} ${m} ${100 - a} L${x} ${100 - a} Z`} /> })}</svg>
      <div className="grid" style={{ gridTemplateColumns: `repeat(${I.length},1fr)` }}>{I.map((i: Any, n: number) => <div key={n} className="pr-4">{n > 0 && <Badge variant={n === worst ? "default" : "secondary"} className="h-auto whitespace-normal text-sm">{lost(n)}</Badge>}{i.note && <p className="mt-2 text-sm text-muted-foreground">{i.note}</p>}</div>)}</div>
    </div>
    <div className="grid gap-1 md:hidden">{I.map((i: Any, n: number) => <React.Fragment key={n}>{n > 0 && <div className="py-1"><Badge variant={n === worst ? "default" : "secondary"} className="text-sm"><ArrowDown />{lost(n)}</Badge></div>}
      <div><div className="mb-1 flex justify-between"><span>{i.label}</span><b className="tabular-nums">{fmt(i.value, b.unit)}</b></div><div className="grow-x h-9 min-w-1 rounded-lg" style={{ width: (i.value / top) * 100 + "%", background: !h || i.highlight ? C(0) : "var(--quiet)" }} />{i.note && <p className="mt-1 text-sm text-muted-foreground">{i.note}</p>}</div></React.Fragment>)}</div>
  </>
}

function SplitBlock({ b }: Any) {
  const I = b.items.slice(0, 6), t = I.reduce((a: number, i: Any) => a + i.value, 0) || 1, cfg: Any = Object.fromEntries(I.map((i: Any, n: number) => ["p" + n, { label: i.label, color: C(n) }]))
  return <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
    <ChartContainer config={cfg} className="mx-auto aspect-square h-[240px]"><PieChart><ChartTooltip content={<ChartTooltipContent hideLabel nameKey="key" formatter={(v: Any, _: Any, p: Any) => <span>{p.payload.label}: <b>{fmt(v, b.unit)}</b></span>} />} />
      <Pie data={I.map((i: Any, n: number) => ({ ...i, key: "p" + n, fill: C(n) }))} dataKey="value" nameKey="key" innerRadius={72} outerRadius={112} paddingAngle={2} cornerRadius={6} stroke="none" startAngle={90} endAngle={-270} isAnimationActive={!calm}>
        <Label content={({ viewBox: v }: Any) => <text x={v.cx} y={v.cy} textAnchor="middle"><tspan x={v.cx} y={v.cy + 4} className="fill-foreground text-2xl font-semibold">{b.unit === "percent" ? Math.round(I[0].value / t * 100) + "%" : fmt(t, b.unit, true)}</tspan><tspan x={v.cx} y={v.cy + 24} className="fill-muted-foreground text-xs">{b.unit === "percent" ? I[0].label : "total"}</tspan></text>} /></Pie></PieChart></ChartContainer>
    <ul className="grid min-w-[200px] flex-1 gap-3">{I.map((i: Any, n: number) => <li key={n} className="flex items-baseline gap-3"><i className="size-3 shrink-0 rounded" style={{ background: C(n) }} /><span className={cn("flex-1", i.highlight && "font-semibold")}>{i.label}{i.note && <span className="block text-sm font-normal text-muted-foreground">{i.note}</span>}</span>{b.unit !== "percent" && <span className="text-sm text-muted-foreground tabular-nums">{fmt(i.value, b.unit, true)}</span>}<b className="font-semibold tabular-nums">{Math.round((i.value / t) * 100)}%</b></li>)}</ul></div>
}

function GaugeBlock({ b }: Any) {
  const p = Math.max(0, b.target ? b.value / b.target : 0), L = Math.PI * 80, [k, set] = React.useState(calm ? Math.min(1, p) : 0)
  React.useEffect(() => { const i = setTimeout(() => set(Math.min(1, p)), 60); return () => clearTimeout(i) }, [p])
  return <div className="text-center"><svg viewBox="0 0 200 112" className="mx-auto w-full max-w-[320px]" aria-hidden><path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="var(--muted)" strokeWidth="20" strokeLinecap="round" /><path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke={C(0)} strokeWidth="20" strokeLinecap="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - k)} opacity={k ? 1 : 0} style={{ transition: "stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)" }} /></svg>
    <div className="-mt-14 text-4xl font-semibold tracking-tight tabular-nums"><CountUp v={b.value} u={b.unit} short /></div><p className="mt-3 text-muted-foreground">{Math.round(p * 100)}% of {fmt(b.target, b.unit, true)}{b.by ? " by " + nice(b.by, true) : ""}</p></div>
}

function TimelineBlock({ b }: Any) {
  const I = b.items, a = Math.min(...I.map((i: Any) => +day(i.start))), z = Math.max(...I.map((i: Any) => +day(i.end || i.start))) + 864e5, h = anyHi(I), pos = (t: number) => ((t - a) / (z - a)) * 100
  const now = b.today ? +day(b.today) : null, line = now != null && now >= a && now <= z
  return <div className="relative"><div className="mb-3 grid md:grid-cols-[minmax(140px,28%)_1fr] md:gap-6"><span /><div className="relative h-5 text-sm text-muted-foreground"><span className="absolute left-0">{nice(a)}</span><span className="absolute left-1/2 -translate-x-1/2">{nice((a + z) / 2)}</span><span className="absolute right-0">{nice(z - 864e5)}</span></div></div>
    {I.map((i: Any, n: number) => { const x = +day(i.start), y = +day(i.end || i.start) + 864e5, on = !h || i.highlight
      return <div key={n} className="grid items-center gap-2 border-t py-3 md:grid-cols-[minmax(140px,28%)_1fr] md:gap-6"><div><div className={cn(on && "font-medium")}>{i.label}</div><div className="text-sm text-muted-foreground">{nice(i.start)}{i.end && i.end !== i.start ? " to " + nice(i.end) : ""}{i.note ? ", " + i.note : ""}</div></div>
        <div className="relative h-9 rounded-lg bg-muted/60"><div className="grow-x absolute inset-y-0 min-w-2 rounded-lg" style={{ left: pos(x) + "%", width: pos(y) - pos(x) + "%", background: on ? C(0) : "var(--quiet)", animationDelay: n * 80 + "ms" }} />{line && <div title="Today" className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: pos(now!) + "%" }} />}</div></div> })}
    {line && <p className="mt-2 text-sm text-muted-foreground">The upright line is {nice(now!)}.</p>}</div>
}

function FlowBlock({ b }: Any) {
  return <ol className="grid gap-x-9 gap-y-9 sm:[grid-template-columns:repeat(auto-fit,minmax(170px,1fr))]">{b.items.map((i: Any, n: number) => { const I = ICONS[i.icon] || null, last = n === b.items.length - 1
    return <li key={n} className={cn("rise relative rounded-2xl border p-5", i.highlight ? "border-primary bg-primary text-primary-foreground" : "bg-card")} style={{ animationDelay: n * 90 + "ms" }}>
      <div className={cn("mb-4 grid size-10 place-items-center rounded-xl text-base font-semibold", i.highlight ? "bg-black/15" : "bg-muted")}>{I ? <I className="size-5" /> : n + 1}</div>
      <div className="font-semibold leading-snug">{i.label}</div>{(i.who || i.where) && <div className={cn("mt-1 text-sm", !i.highlight && "text-muted-foreground")}>{[i.who, i.where].filter(Boolean).join(", ")}</div>}{i.note && <div className="mt-3 text-sm font-medium">{i.note}</div>}
      {!last && <ArrowRight aria-hidden className="absolute -right-[29px] top-8 size-5 text-muted-foreground max-sm:-bottom-7 max-sm:right-auto max-sm:left-6 max-sm:top-auto max-sm:rotate-90" />}</li> })}</ol>
}

function CompareBlock({ b }: Any) {
  return <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))]">{b.columns.map((c: string, n: number) => { const best = n === b.best
    return <div key={n} className={cn("rise rounded-2xl border p-6", best && "border-primary ring-2 ring-primary")} style={{ animationDelay: n * 90 + "ms" }}><div className="flex min-h-7 items-center justify-between gap-2"><h3 className="text-xl font-semibold tracking-tight">{c}</h3>{best && <Badge><Star />Best fit</Badge>}</div>
      <dl className="mt-4">{b.rows.map((r: Any, i: number) => <div key={i} className="border-t py-3"><dt className="text-sm text-muted-foreground">{r.label}</dt><dd className={cn("mt-0.5", best && "font-semibold")}>{String(r.cells[n] ?? "\u2013")}</dd></div>)}</dl></div> })}</div>
}

function ActionsBlock({ b }: Any) {
  return <ol className="grid gap-4">{b.items.map((i: Any, n: number) => <li key={n} className="flex gap-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary font-semibold text-primary-foreground">{n + 1}</span><div className="pt-1"><div className="font-medium">{i.label || i}</div>{i.note && <div className="text-sm text-muted-foreground">{i.note}</div>}</div></li>)}</ol>
}

const BLOCKS: Any = { bars: BarsBlock, steps: StepsBlock, split: SplitBlock, gauge: GaugeBlock, timeline: TimelineBlock, flow: FlowBlock, compare: CompareBlock, actions: ActionsBlock, text: ({ b }: Any) => <p className="max-w-[62ch] text-lg">{b.text}</p> }
const HALF = ["bars", "split", "gauge", "actions", "text"]

class Guard extends React.Component<Any, Any> {
  state = { bad: false }
  static getDerivedStateFromError() { return { bad: true } }
  render() { return this.state.bad ? <CardContent className="text-muted-foreground">This part couldn’t be drawn. Ask Claude to fix it.</CardContent> : this.props.children }
}
function Block({ b, wide, n }: Any) {
  const own = b.type === "line" || b.type === "columns", K = BLOCKS[b.type]
  return <Card className={cn("rise min-w-0 rounded-3xl py-7 shadow-none sm:[&_[data-slot=card-content]]:px-8 sm:[&_[data-slot=card-header]]:px-8", wide && "lg:col-span-2")} style={{ animationDelay: 120 + n * 90 + "ms" }}><Guard>
    {b.type === "line" ? <LineBlock b={b} /> : b.type === "columns" ? <ColumnsBlock b={b} /> : <>{(b.title || b.note) && <CardHeader><CardTitle className="text-lg leading-snug">{b.title}</CardTitle>{b.note && <CardDescription>{b.note}</CardDescription>}</CardHeader>}<CardContent className={cn(["gauge", "split"].includes(b.type) && "my-auto")}>{K ? <K b={b} /> : <span className="text-muted-foreground">This part couldn’t be drawn. Ask Claude to fix it.</span>}</CardContent></>}
  </Guard></Card>
}

function Blocks({ B }: Any) {
  // Two half blocks share a row. A half block left alone takes the whole row.
  const wide: boolean[] = []; let open = -1
  B.forEach((b: Any, i: number) => { const half = b.size ? b.size === "half" : HALF.includes(b.type); if (!half) { if (open >= 0) wide[open] = true; open = -1; wide[i] = true } else { wide[i] = false; open = open >= 0 ? -1 : i } })
  if (open >= 0) wide[open] = true
  return <div className="grid gap-5 lg:grid-cols-2">{B.map((b: Any, i: number) => <Block key={i} b={b} wide={wide[i]} n={i} />)}</div>
}

/* ---------- dashboard ---------- */
function Metric({ m, big, n }: Any) {
  const P = [...(m.points || [])].sort((a: Any, z: Any) => (a[0] < z[0] ? -1 : 1)).slice(-24), last = P[P.length - 1], prev = P[P.length - 2]
  const diff = prev ? last[1] - prev[1] : 0, ok = diff === 0 ? null : diff > 0 === (m.good !== "down"), I = diff > 0 ? ArrowUp : ArrowDown
  const by = m.unit === "percent" ? fmt(Math.abs(diff), "count") + " points" : prev && prev[1] > 0 ? Math.round((Math.abs(diff) / prev[1]) * 100) + "%" : fmt(Math.abs(diff), m.unit)
  const down = m.good === "down", hit = m.target != null && (down ? last[1] <= m.target : last[1] >= m.target)
  const old = (Date.now() - +day(last[0])) / 864e5 > ({ day: 4, week: 14, month: 62 } as Any)[m.every || "month"]
  const rows = P.map(([d, v]: Any) => ({ t: +day(d), full: nice(d, true), v })), gid = "m" + React.useId().replace(/\W/g, ""), cfg = { v: { label: m.name, color: C(0) } }
  const [open, setOpen] = React.useState(false), v = P.map((p: Any) => p[1])
  return <Card className={cn("rise min-w-0 gap-0 overflow-hidden rounded-3xl py-0 shadow-none", big && "lg:col-span-2")} style={{ animationDelay: 120 + n * 80 + "ms" }}><Guard>
    <div className="p-6 pb-4 sm:p-7 sm:pb-4">
      <div className="flex items-start justify-between gap-3"><h3 className="text-muted-foreground">{m.name}</h3>{old ? <Badge variant="outline" className="shrink-0"><CircleAlert />Out of date</Badge> : hit ? <Badge className="shrink-0"><Check />On target</Badge> : null}</div>
      <div className={cn("mt-1 font-semibold tracking-tight tabular-nums", big ? "text-5xl sm:text-6xl" : "text-4xl")}><CountUp v={last[1]} u={m.unit} short={last[1] >= 1e6} /></div>
      {prev && <div className={cn("mt-2 flex items-center gap-1 text-sm font-medium", ok == null ? "text-muted-foreground" : ok ? "text-good" : "text-bad")}>{diff !== 0 && <I className="size-4" />}{diff === 0 ? "No change" : `${by} ${ok ? "better" : "worse"}`}<span className="font-normal text-muted-foreground">than {nice(prev[0])}</span></div>}
      {m.target != null && (down ? <p className="mt-3 text-sm text-muted-foreground">Goal: {fmt(m.target, m.unit)} or less</p> : <div className="mt-4"><div className="h-2 overflow-hidden rounded-full bg-muted"><div className="grow-x h-full rounded-full bg-primary" style={{ width: Math.max(0, Math.min(100, (last[1] / m.target) * 100)) + "%" }} /></div><p className="mt-1.5 text-sm text-muted-foreground">Goal: {fmt(m.target, m.unit)}</p></div>)}
    </div>
    {open ? <div className="px-6 pb-2 sm:px-7"><Table><TableBody>{[...P].reverse().map((p: Any) => <TableRow key={p[0]}><TableCell className="pl-0">{nice(p[0], true)}</TableCell><TableCell className="pr-0 text-right tabular-nums">{fmt(p[1], m.unit)}</TableCell></TableRow>)}</TableBody></Table>{m.how && <p className="mt-3 text-sm text-muted-foreground">{m.how}</p>}</div>
      : P.length > 1 && <ChartContainer config={cfg} className={cn("mt-auto aspect-auto w-full", big ? "h-56" : "h-28")}><AreaChart data={rows} accessibilityLayer margin={{ top: 10, right: 0, left: 0, bottom: 0 }}><defs><linearGradient id={gid} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={C(0)} stopOpacity={0.4} /><stop offset="1" stopColor={C(0)} stopOpacity={0.02} /></linearGradient></defs>
        <XAxis dataKey="t" type="number" domain={["dataMin", "dataMax"]} hide /><YAxis hide domain={[Math.min(0, ...v), Math.max(0, ...v)]} />{tip(m.unit, cfg)}<Area dataKey="v" type="monotone" stroke={C(0)} strokeWidth={3} fill={`url(#${gid})`} dot={false} activeDot={{ r: 5 }} isAnimationActive={!calm} /></AreaChart></ChartContainer>}
    <div className="mt-auto flex items-center justify-between gap-3 border-t px-6 py-3 text-sm text-muted-foreground sm:px-7"><span>{m.source ? m.source + ", " : ""}{nice(last[0])}</span><Button variant="ghost" size="sm" className="no-print -mr-3" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Chart" : "Numbers"}</Button></div>
  </Guard></Card>
}

function Dashboard({ d }: Any) {
  const [dark, setDark] = useDark(d)
  const M = (d.metrics || []).filter((m: Any) => m.points?.length && !m.stopped), need = d.needsYou || [], focus = (d.focus || []).slice(0, 3), blocks = d.blocks || []
  const empty = !M.length && !need.length && !focus.length && !blocks.length
  // The first number is the big one. It shares its row with what waits for the owner.
  const rest = M.slice(1), cols = rest.length % 3 === 0 ? "lg:grid-cols-3" : rest.length === 1 ? "" : rest.length % 2 === 0 ? "lg:grid-cols-2" : "lg:grid-cols-3"
  return <main className="mx-auto grid max-w-6xl gap-5 p-4 sm:p-8">
    <Hero d={{ title: [d.business, d.updated && "updated " + nice(d.updated, true)].filter(Boolean).join(", "), takeaway: d.headline || (empty ? "Your dashboard is ready" : "Here\u2019s where things stand"), summary: empty ? "Claude fills this in during setup." : d.summary }} dark={dark} setDark={setDark}>
      {focus.length > 0 && <div className="mt-10"><h2 className="mb-3 text-sm text-white/85">Focus now</h2><ol className="grid gap-3 md:auto-cols-fr md:grid-flow-col">{focus.map((f: string, i: number) => <li key={i} className="flex gap-3 rounded-2xl bg-black/20 p-4"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-sm font-semibold text-hero">{i + 1}</span><span className="pt-0.5">{f}</span></li>)}</ol></div>}
    </Hero>
    {(M.length > 0 || need.length > 0) && <div className="grid gap-5 lg:grid-cols-3">{M[0] && <div className={cn("grid min-w-0", need.length ? "lg:col-span-2" : "lg:col-span-3")}><Metric m={M[0]} big n={0} /></div>}
      {need.length > 0 && <Card className={cn("rise rounded-3xl py-7 shadow-none", !M[0] && "lg:col-span-3")} style={{ animationDelay: "160ms" }}><CardHeader className="sm:px-7"><CardTitle className="text-lg">Waiting for you</CardTitle></CardHeader><CardContent className="sm:px-7"><ul className="grid gap-4">{need.map((x: string, i: number) => <li key={i} className="flex gap-3"><span className="mt-2 size-2.5 shrink-0 rounded-full bg-primary" /><span>{x}</span></li>)}</ul></CardContent></Card>}</div>}
    {rest.length > 0 && <div className={cn("grid gap-5 sm:max-lg:grid-cols-2", cols)}>{rest.map((m: Any, i: number) => <Metric key={m.id || i} m={m} n={i + 1} />)}</div>}
    {blocks.length > 0 && <Blocks B={blocks} />}
  </main>
}

function useDark(d: Any): Any {
  const [dark, setDark] = React.useState(d.mode ? d.mode === "dark" : matchMedia("(prefers-color-scheme: dark)").matches)
  React.useLayoutEffect(() => { root.classList.toggle("dark", dark) }, [dark])
  React.useEffect(() => { const a = () => root.classList.remove("dark"), z = () => root.classList.toggle("dark", dark); addEventListener("beforeprint", a); addEventListener("afterprint", z); return () => { removeEventListener("beforeprint", a); removeEventListener("afterprint", z) } }, [dark])
  return [dark, setDark]
}

function App({ d }: Any) {
  const [dark, setDark] = useDark(d)
  return <main className="mx-auto grid max-w-6xl gap-5 p-4 sm:p-8"><Hero d={d} dark={dark} setDark={setDark} />
    <Blocks B={d.blocks || []} />
    {(d.note || d.source) && <footer className="px-2 pt-2 text-sm text-muted-foreground">{d.note && <p>{d.note}</p>}{d.source && <p>Source: {d.source}</p>}</footer>}</main>
}

// A dashboard loads metrics/numbers.js. A single visual carries its own data.
const isDash = root.hasAttribute("data-dashboard")
let d: Any
if (isDash) d = (window as Any).AIOS_DATA || { headline: "The numbers couldn\u2019t be read", summary: "Ask Claude: \u201cthe dashboard is broken, please fix it\u201d.", broken: true }
else try { d = JSON.parse(document.getElementById("data")!.textContent!) } catch { d = { title: "Something went wrong", takeaway: "This page has a mistake in it", summary: "Ask Claude to fix it.", blocks: [] } }
cur = d.currency || ""
root.dataset.theme = ["ocean", "sunset", "mint", "gold", "rose", "forest", "violet", "cherry"].includes(d.theme) ? d.theme : "ocean"
document.title = isDash ? (d.business || "Business") + " dashboard" : d.takeaway || "Visual"
createRoot(document.getElementById("root")!).render(isDash && !d.broken ? <Dashboard d={d} /> : <App d={isDash ? { takeaway: d.headline, summary: d.summary, blocks: [] } : d} />)
