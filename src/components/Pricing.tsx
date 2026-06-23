import { Check } from "lucide-react";
import { plans } from "@/data/content";
import { cn } from "@/lib/utils";
import { APP_URL } from "@/lib/config";

export function Pricing() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Simple pricing that scales with your list
          </h2>
          <p className="mt-4 text-muted-foreground">
            Start free. Upgrade when your audience grows, not before.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "flex flex-col rounded-2xl border p-7",
                plan.highlighted
                  ? "border-accent bg-foreground text-white shadow-lg"
                  : "border-border bg-background",
              )}
            >
              {plan.highlighted && (
                <span className="mb-3 inline-flex w-fit items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                  Most popular
                </span>
              )}
              <h3 className="font-semibold">{plan.name}</h3>
              <p
                className={cn(
                  "mt-1 text-sm",
                  plan.highlighted ? "text-white/70" : "text-muted-foreground",
                )}
              >
                {plan.description}
              </p>
              <p className="mt-5">
                <span className="text-3xl font-semibold">{plan.price}</span>
                <span className={cn("text-sm", plan.highlighted ? "text-white/70" : "text-muted-foreground")}>
                  /month
                </span>
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        plan.highlighted ? "text-white" : "text-accent",
                      )}
                    />
                    <span className={plan.highlighted ? "text-white/90" : ""}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "mt-7 rounded-lg px-5 py-2.5 text-center text-sm font-semibold",
                  plan.highlighted
                    ? "bg-white text-foreground hover:bg-white/90"
                    : "bg-accent text-white hover:bg-accent/90",
                )}
              >
                Get started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
