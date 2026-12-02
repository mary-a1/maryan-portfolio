import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CircleCheck, ListChecks, Search } from "lucide-react";
import { Fragment } from "react";

const STEPS = [
  {
    icon: Search,
    title: "Find the real problem",
    trait: "Problem solver",
    text: "Tracing, pain points and root cause analysis before any fix.",
    proof: "Traced a KYC gap",
  },
  {
    icon: ListChecks,
    title: "Organize the solution",
    trait: "Organized",
    text: "PRDs, backlog and requirements engineers never have to chase.",
    proof: "Owned a chatbot channel",
  },
  {
    icon: CircleCheck,
    title: "Check every detail",
    trait: "Detail-oriented",
    text: "Test cases and validation checks, including on my AI outputs.",
    proof: "20+ test cases",
  },
];

export function HowIOperate({ delay = 0 }: { delay?: number }) {
  return (
    <section id="how-i-operate">
      <BlurFade delay={delay}>
        <h2 className="text-xl font-bold section-title">How I Operate</h2>
        <p className="text-sm text-muted-foreground mt-1 mb-4">
          Every product I touch goes through the same three steps.
        </p>
      </BlurFade>
      <div className="flex flex-col sm:flex-row items-stretch gap-2">
        {STEPS.map((step, i) => (
          <Fragment key={step.title}>
            <BlurFade delay={delay + 0.05 * (i + 1)} className="flex-1">
              <div className="h-full rounded-xl border bg-card p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="flex size-7 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                    {i + 1}
                  </span>
                  <step.icon className="size-4 text-muted-foreground" />
                </div>
                <p className="font-semibold text-sm">{step.title}</p>
                <p className="text-xs text-muted-foreground mb-2">{step.trait}</p>
                <p className="text-xs text-muted-foreground mb-3">{step.text}</p>
                <Badge variant="secondary" className="text-xs">{step.proof}</Badge>
              </div>
            </BlurFade>
            {i < STEPS.length - 1 && (
              <div className="flex items-center justify-center text-muted-foreground">
                <ArrowRight className="size-4 rotate-90 sm:rotate-0" />
              </div>
            )}
          </Fragment>
        ))}
      </div>
    </section>
  );
}