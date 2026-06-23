import {
  Activity,
  Users,
  Workflow,
  ShieldCheck,
  SplitSquareHorizontal,
  DollarSign,
} from "lucide-react";
import { features } from "@/data/content";

const icons = [Activity, Users, Workflow, ShieldCheck, SplitSquareHorizontal, DollarSign];

export function Features() {
  return (
    <section className="border-t border-border bg-section py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything you need to send smarter
          </h2>
          <p className="mt-4 text-muted-foreground">
            Pulse gives you the full picture — from the first open to the last sale —
            without stitching together five different tools.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = icons[i];
            return (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-background p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
