"use client"

import { useRef, useState } from "react"
import { ArrowUpRight, Banknote, CalendarDays, Check, Clock, ScrollText } from "lucide-react"

import { cn } from "@/lib/utils"

/* Sample data for the interactive preview. Names and figures are illustrative. */

const features = [
  {
    id: "attendance",
    label: "Attendance",
    icon: Clock,
    text: "Clock-ins with location verification, so the day's record is right the first time.",
  },
  {
    id: "leave",
    label: "Leave",
    icon: CalendarDays,
    text: "Requests, balances and team cover in one view. Try approving one.",
  },
  {
    id: "payroll",
    label: "Payroll",
    icon: Banknote,
    text: "Runs calculated from attendance and leave, with nothing to re-enter.",
  },
  {
    id: "audit",
    label: "Audit trail",
    icon: ScrollText,
    text: "Every change recorded with who made it and when.",
  },
] as const

type FeatureId = (typeof features)[number]["id"]
type Decision = "pending" | "approved" | "declined"

const DAY_START = 8
const DAY_SPAN = 10
const NOW = 15.35
const at = (hour: number) => `${((hour - DAY_START) / DAY_SPAN) * 100}%`

const attendance: { name: string; note: string; blocks: [number, number][]; late?: boolean; leave?: boolean }[] = [
  { name: "Ananya Rao", note: "In at 8:56", blocks: [[8.93, 13], [13.7, NOW]] },
  { name: "Farid Hakim", note: "In at 9:02", blocks: [[9.03, 12.6], [13.3, NOW]] },
  { name: "Meera Iyer", note: "Late, 10:14", blocks: [[10.23, 13.4], [14, NOW]], late: true },
  { name: "Daniel Tan", note: "Annual leave", blocks: [[9, 18]], leave: true },
  { name: "Kavya Nair", note: "In at 8:48", blocks: [[8.8, 12.9], [13.5, NOW]] },
  { name: "Rohan Sethi", note: "In at 9:07", blocks: [[9.12, 13.1], [13.8, NOW]] },
]

const payroll = [
  { name: "Ananya Rao", days: 31, gross: 120000, deductions: 14400 },
  { name: "Farid Hakim", days: 31, gross: 95000, deductions: 10450 },
  { name: "Meera Iyer", days: 30, gross: 110000, deductions: 12900 },
  { name: "Daniel Tan", days: 31, gross: 88000, deductions: 9240 },
  { name: "Kavya Nair", days: 31, gross: 78000, deductions: 7800 },
]
const rupees = (value: number) => `₹${value.toLocaleString("en-IN")}`
const netTotal = payroll.reduce((sum, row) => sum + row.gross - row.deductions, 0)

const auditLog = [
  { time: "15:04", who: "Farid Hakim", what: "exported the December attendance report" },
  { time: "13:47", who: "Ananya Rao", what: "changed the Engineering shift to 9:00–18:00" },
  { time: "11:20", who: "Kavya Nair", what: "requested annual leave, 19–21 January" },
  { time: "10:31", who: "Ananya Rao", what: "added a late arrival note for Meera Iyer" },
  { time: "09:12", who: "Rohan Sethi", what: "updated their bank details" },
]

function ViewHeader({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b px-5 py-4 sm:px-6">
      <p className="text-[17px] font-semibold tracking-[-0.02em]">{title}</p>
      <p className="text-[13px] text-muted-foreground">{meta}</p>
    </div>
  )
}

function AttendanceView() {
  return (
    <>
      <ViewHeader title="Today" meta="Tuesday, 13 January" />
      <div className="px-5 pt-4 pb-5 sm:px-6">
        <div className="grid grid-cols-[7.25rem_1fr] sm:grid-cols-[9rem_1fr]">
          <span />
          <div className="relative h-6 text-xs text-muted-foreground">
            {[8, 10, 12, 14, 16].map((hour) => (
              <span key={hour} className="absolute" style={{ left: at(hour) }}>
                {hour}:00
              </span>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 right-0 left-[7.25rem] sm:left-36">
            {[8, 10, 12, 14, 16].map((hour) => (
              <span key={hour} className="absolute inset-y-0 w-px bg-border" style={{ left: at(hour) }} />
            ))}
            <span className="absolute inset-y-0 z-10 w-[1.5px] bg-ink" style={{ left: at(NOW) }}>
              <span className="absolute -top-1 -left-[3px] size-[7.5px] rounded-full bg-ink" />
            </span>
          </div>
          {attendance.map((person, row) => (
            <div key={person.name} className="grid grid-cols-[7.25rem_1fr] items-center sm:grid-cols-[9rem_1fr]">
              <div className="py-2 leading-tight">
                <p className="text-sm font-medium tracking-[-0.01em]">{person.name}</p>
                <p className={cn("mt-0.5 text-[13px]", person.late ? "text-[#96561a]" : "text-muted-foreground")}>
                  {person.note}
                </p>
              </div>
              <div className="relative h-6">
                {person.blocks.map(([from, to], i) => (
                  <span
                    key={from}
                    className={cn(
                      "bar-in absolute inset-y-0 rounded-[5px]",
                      person.leave ? "hatch border border-leaf/25" : person.late ? "bg-[#f0cd9d]" : "bg-[#a9e685]",
                    )}
                    style={
                      { left: at(from), width: `${((to - from) / DAY_SPAN) * 100}%`, "--i": row + i } as React.CSSProperties
                    }
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

const week = [
  ["Mon", 19],
  ["Tue", 20],
  ["Wed", 21],
  ["Thu", 22],
  ["Fri", 23],
] as const

function LeaveView({ decision, onDecide }: { decision: Decision; onDecide: (value: Decision) => void }) {
  return (
    <>
      <ViewHeader title="Leave requests" meta="19–23 January" />
      <div className="grid gap-6 p-5 sm:p-6 xl:grid-cols-[15rem_1fr]">
        <div className="self-start rounded-xl border p-4">
          <p className="text-[15px] font-semibold tracking-[-0.015em]">Kavya Nair</p>
          <p className="text-sm text-muted-foreground">Annual leave, 3 days</p>
          <dl className="mt-4 space-y-1.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Dates</dt>
              <dd>19–21 Jan</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Balance after</dt>
              <dd>{decision === "declined" ? "12 days" : "9 days"}</dd>
            </div>
          </dl>
          <div className="mt-4 flex h-9 items-center gap-2" aria-live="polite">
            {decision === "pending" ? (
              <>
                <button
                  type="button"
                  onClick={() => onDecide("approved")}
                  className="h-9 flex-1 rounded-lg bg-ink text-sm font-medium text-white transition-colors hover:bg-forest"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => onDecide("declined")}
                  className="h-9 flex-1 rounded-lg border border-input text-sm font-medium transition-colors hover:bg-mist"
                >
                  Decline
                </button>
              </>
            ) : (
              <p className="view-in flex w-full items-center justify-between text-sm font-medium">
                <span className="flex items-center gap-1.5">
                  {decision === "approved" && <Check className="size-4 text-leaf" strokeWidth={2.5} />}
                  {decision === "approved" ? "Approved" : "Declined"}
                </span>
                <button
                  type="button"
                  onClick={() => onDecide("pending")}
                  className="-m-2 p-2 text-muted-foreground underline underline-offset-4 hover:text-ink"
                >
                  Undo
                </button>
              </p>
            )}
          </div>
        </div>

        <div className="min-w-0">
          <div className="grid grid-cols-[5.5rem_repeat(5,1fr)] pb-2 text-[13px] text-muted-foreground">
            <span />
            {week.map(([day, date]) => (
              <span key={day} className="text-center">
                <span className="max-sm:hidden">{day} </span>
                <span>{date}</span>
              </span>
            ))}
          </div>
          {[
            { name: "Kavya", from: 1, to: 4, request: true },
            { name: "Daniel", from: 4, to: 6 },
            { name: "Ananya" },
            { name: "Meera", from: 3, to: 4 },
            { name: "Rohan" },
          ].map((row, i) => (
            <div key={row.name} className="grid h-12 grid-cols-[5.5rem_1fr] lg:h-14 items-center border-t">
              <span className="text-sm font-medium">{row.name}</span>
              <div className="grid h-8 grid-cols-5 gap-1">
                {row.from && (
                  <span
                    className={cn(
                      "bar-in rounded-[5px] transition-[background-color,border-color,opacity] duration-500",
                      !row.request && "bg-sage",
                      row.request && decision === "pending" && "border border-dashed border-leaf bg-lime/10",
                      row.request && decision === "approved" && "bg-lime",
                      row.request && decision === "declined" && "opacity-0",
                    )}
                    style={{ gridColumn: `${row.from} / ${row.to}`, "--i": i } as React.CSSProperties}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

function PayrollView() {
  return (
    <>
      <ViewHeader title="December payroll" meta="Paid 31 December" />
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <p className="text-[13px] text-muted-foreground">Net pay</p>
            <p className="mt-1 text-[32px] leading-none font-medium tracking-[-0.035em]">
              {rupees(netTotal)}
            </p>
          </div>
          <ol className="flex w-full max-w-[20rem] gap-1.5 text-[13px]">
            {["Calculated", "Approved", "Paid"].map((step, i) => (
              <li key={step} className="flex-1">
                <span className="block h-1 overflow-hidden rounded-full bg-sage">
                  <span className="bar-in block h-full bg-leaf" style={{ "--i": i * 6 } as React.CSSProperties} />
                </span>
                <span className="mt-2 block">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <table className="mt-6 w-full text-sm">
          <thead className="text-[13px] text-muted-foreground">
            <tr className="border-b [&>th]:pb-2 [&>th]:font-normal">
              <th className="text-left">Employee</th>
              <th className="text-right max-sm:hidden">Days paid</th>
              <th className="text-right max-sm:hidden">Gross</th>
              <th className="text-right">Deductions</th>
              <th className="text-right">Net</th>
            </tr>
          </thead>
          <tbody>
            {payroll.map((row) => (
              <tr key={row.name} className="border-b last:border-0 [&>td]:py-2.5">
                <td className="font-medium">{row.name}</td>
                <td className="text-right max-sm:hidden">{row.days}</td>
                <td className="text-right max-sm:hidden">{rupees(row.gross)}</td>
                <td className="text-right text-muted-foreground">{rupees(row.deductions)}</td>
                <td className="text-right font-medium">{rupees(row.gross - row.deductions)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

function AuditView({ decision }: { decision: Decision }) {
  const entries =
    decision === "pending"
      ? auditLog
      : [{ time: "Now", who: "You", what: `${decision} Kavya Nair's leave, 19–21 January` }, ...auditLog]
  return (
    <>
      <ViewHeader title="Audit trail" meta="Tuesday, 13 January" />
      <ol className="px-5 py-2 sm:px-6">
        {entries.map((entry) => (
          <li
            key={entry.time}
            className="grid grid-cols-[3.25rem_1fr] gap-3 border-b py-3.5 text-sm lg:py-[17px] leading-snug last:border-0"
          >
            <span className={cn(entry.time === "Now" ? "font-medium text-leaf" : "text-muted-foreground")}>
              {entry.time}
            </span>
            <span className="text-muted-foreground">
              <span className="font-medium text-ink">{entry.who}</span> {entry.what}
            </span>
          </li>
        ))}
      </ol>
    </>
  )
}

export function Nexus() {
  const [active, setActive] = useState<FeatureId>("attendance")
  const [decision, setDecision] = useState<Decision>("pending")
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const index = features.findIndex((feature) => feature.id === active)

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = features.length - 1
    const next = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowRight: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(features[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <section id="products" className="pt-16 pb-24 sm:pt-20 lg:pb-32">
      <div className="shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h2 className="headline max-w-[16em]">Nexus takes HR from clock-in to payslip.</h2>
          <div className="max-w-[25rem] lg:pb-1.5">
            <p className="lede text-muted-foreground">
              Our own platform brings attendance, leave, payroll and audit into a single system.
            </p>
            <a href="https://hrcms.amslabs.in" target="_blank" rel="noreferrer" className="link mt-4">
              Visit Nexus <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 w-full max-w-[1320px] px-3 sm:px-8 lg:mt-16">
        <div className="dock on-dark relative overflow-hidden rounded-[22px] bg-forest-deep sm:rounded-[28px]">
          <svg
            aria-hidden="true"
            viewBox="0 0 1256 640"
            preserveAspectRatio="xMaxYMid slice"
            className="absolute inset-0 size-full"
            fill="none"
          >
            <defs>
              <pattern id="nexus-lines" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
                <rect width="7.5" height="13" fill="#367d0f" />
              </pattern>
            </defs>
            <circle className="max-lg:hidden" cx="1130" cy="90" r="270" fill="url(#nexus-lines)" />
            <circle cx="180" cy="770" r="260" fill="#285a0e" />
            <circle cx="330" cy="730" r="260" stroke="#89e755" strokeOpacity="0.4" strokeWidth="1.5" />
            <circle cx="60" cy="690" r="260" stroke="#e8d68c" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3 5" />
          </svg>

          <div className="relative grid gap-6 p-3 pt-6 sm:p-6 lg:grid-cols-[21rem_1fr] lg:gap-10 lg:p-10">
            <div className="px-2 text-white sm:px-0 lg:self-center">
              <div
                role="tablist"
                aria-label="Nexus features"
                onKeyDown={onKeyDown}
                className="relative grid grid-cols-2 gap-x-2 lg:grid-cols-1 lg:auto-rows-fr"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 hidden h-1/4 transition-transform duration-600 ease-settle lg:block"
                  style={{ transform: `translateY(${index * 100}%)` }}
                >
                  <span className="mt-[25px] block size-2.5 rounded-full bg-lime" />
                </span>
                {features.map((feature, i) => (
                  <button
                    key={feature.id}
                    ref={(node) => {
                      tabs.current[i] = node
                    }}
                    type="button"
                    role="tab"
                    id={`nexus-tab-${feature.id}`}
                    aria-selected={feature.id === active}
                    aria-controls="nexus-panel"
                    tabIndex={feature.id === active ? 0 : -1}
                    onClick={() => setActive(feature.id)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-left transition-[background-color,opacity] duration-300 lg:px-0 lg:py-4 lg:pl-8",
                      feature.id === active
                        ? "bg-white/12 lg:bg-transparent"
                        : "opacity-80 hover:opacity-100",
                    )}
                  >
                    <span className="block text-base font-medium tracking-[-0.015em] lg:text-xl lg:tracking-[-0.022em]">
                      {feature.label}
                    </span>
                    <span className="mt-1.5 hidden text-[15px] leading-snug text-white/85 lg:block">{feature.text}</span>
                  </button>
                ))}
              </div>
              <p className="mt-4 min-h-11 px-3 text-[15px] leading-snug text-white/80 lg:hidden">{features[index].text}</p>
            </div>

            <div className="flex min-w-0 overflow-hidden rounded-[14px] bg-white shadow-[0_2px_4px_rgb(10_23_3/0.2),0_24px_60px_-12px_rgb(10_23_3/0.55)] lg:rounded-2xl">
              <div aria-hidden="true" className="hidden w-[60px] shrink-0 flex-col items-center gap-2 border-r bg-mist py-4 sm:flex">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/Logo_short.svg" alt="" className="mb-3 size-10" />
                {features.map((feature) => (
                  <span
                    key={feature.id}
                    className={cn(
                      "grid size-9 place-items-center rounded-lg transition-colors duration-300",
                      feature.id === active ? "bg-ink text-white" : "text-muted-foreground",
                    )}
                  >
                    <feature.icon className="size-[18px]" strokeWidth={1.75} />
                  </span>
                ))}
              </div>
              <div
                key={active}
                role="tabpanel"
                id="nexus-panel"
                aria-labelledby={`nexus-tab-${active}`}
                className="view-in min-h-[430px] min-w-0 flex-1 sm:min-h-[456px]"
              >
                {active === "attendance" && <AttendanceView />}
                {active === "leave" && <LeaveView decision={decision} onDecide={setDecision} />}
                {active === "payroll" && <PayrollView />}
                {active === "audit" && <AuditView decision={decision} />}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="shell">
        <p className="mt-4 text-sm text-muted-foreground">Interactive preview with sample data.</p>
        <p className="mt-14 max-w-[26em] text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-[1.22] font-medium tracking-[-0.028em] text-pretty text-[#6f7b67] lg:mt-20">
          <span className="text-ink">500+ organizations</span> use Nexus to manage{" "}
          <span className="text-ink">more than 50,000 people</span>, with{" "}
          <span className="text-ink">99.99% uptime</span>.
        </p>
      </div>
    </section>
  )
}
