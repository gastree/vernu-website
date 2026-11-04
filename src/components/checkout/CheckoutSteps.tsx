// ponytail: no Payment step until real payments exist (checkout is a demo); add it to STEPS then.
const STEPS = ["Bag", "Delivery", "Done"] as const;

export type CheckoutStep = (typeof STEPS)[number];

/** The checkout flow as one connected stepper: done steps ticked, the current one highlighted. */
export function CheckoutSteps({ current }: { current: CheckoutStep }) {
  const currentIndex = STEPS.indexOf(current);
  const isFinished = currentIndex === STEPS.length - 1;

  return (
    <nav aria-label="Checkout progress" className="mt-8">
      <ol className="flex items-center">
        {STEPS.map((step, i) => {
          const isDone = i < currentIndex || isFinished;
          const isCurrent = i === currentIndex;
          return (
            <li
              key={step}
              aria-current={isCurrent ? "step" : undefined}
              className="flex items-center gap-2.5 not-last:flex-1 sm:gap-3"
            >
              <span
                aria-hidden
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold ${
                  isDone
                    ? "bg-ink text-volt"
                    : isCurrent
                      ? "bg-volt text-ink ring-2 ring-ink"
                      : "border border-ink/20 text-smoke"
                }`}
              >
                {isDone ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  i + 1
                )}
              </span>
              <span
                className={`text-sm font-semibold ${isCurrent || isDone ? "" : "text-smoke"}`}
              >
                {step}
                {isDone && <span className="sr-only"> (completed)</span>}
              </span>
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className={`mx-1 h-0.5 min-w-4 flex-1 rounded-full sm:mx-2 ${i < currentIndex ? "bg-ink" : "bg-ink/15"}`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
