import { ArrowUpRight, ArrowUp } from "lucide-react";
import { APP_URL } from "@/lib/config";

const bars = [38, 52, 44, 61, 49, 58, 70, 64, 72];

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
            Email marketing analytics, simplified
          </span>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Know exactly why your emails perform
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Pulse turns opens, clicks, and unsubscribes into a clear picture of what's
            working — so you stop guessing and start sending campaigns that convert.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-accent px-6 py-3 text-center text-sm font-semibold text-white hover:bg-accent/90"
            >
              Start free trial
            </a>
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-lg border border-border px-6 py-3 text-center text-sm font-semibold hover:bg-section"
            >
              View live demo <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            No credit card required · Free for up to 500 subscribers
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-section p-4 shadow-sm sm:p-6">
          <div className="rounded-xl border border-border bg-background p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Open Rate</p>
              <span className="flex items-center gap-0.5 text-xs font-semibold text-green-600">
                <ArrowUp className="h-3 w-3" /> 12.4%
              </span>
            </div>
            <p className="mt-1 text-3xl font-semibold">42.8%</p>

            <div className="mt-5 flex h-32 items-end gap-2">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm bg-accent/80"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-4 text-sm">
              <div>
                <p className="text-muted-foreground">Subscribers</p>
                <p className="font-semibold">48,250</p>
              </div>
              <div>
                <p className="text-muted-foreground">Click Rate</p>
                <p className="font-semibold">6.1%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
