import Link from "next/link";

type Plan = {
  name: string;
  price: string;
  unit: string;
  audience: string;
  features: string[];
  featured?: boolean;
};

const externalPlans: Plan[] = [
  {
    name: "SME",
    price: "PKR 5,000",
    unit: "per user / month",
    audience: "For small audit teams getting started.",
    features: ["Core engagement workspace", "Trial balance review", "Essential audit workflows"],
  },
  {
    name: "Mid-size",
    price: "PKR 8,000",
    unit: "per user / month",
    audience: "For growing firms that need the full toolkit.",
    features: ["All features", "Full audit workflow", "Team review and collaboration"],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Let's talk",
    unit: "tailored for your firm",
    audience: "For larger firms with custom requirements.",
    features: ["Custom firm-wide setup", "Enterprise support", "Tailored onboarding"],
  },
];

const internalPlans: Plan[] = [
  {
    name: "Starter",
    price: "PKR 20,000",
    unit: "per month",
    audience: "For one company starting regular reviews.",
    features: ["1 company", "Limited features", "Findings tracker"],
  },
  {
    name: "Growth",
    price: "PKR 50,000",
    unit: "per month",
    audience: "For teams reviewing multiple operations.",
    features: ["Up to 3 companies or branches", "All features", "Board report and action tracking"],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Let's talk",
    unit: "tailored for your organization",
    audience: "For groups and larger internal audit teams.",
    features: ["Multiple entities", "Group workflows", "Custom support and onboarding"],
  },
];

function PlanCards({ plans }: { plans: Plan[] }) {
  return (
    <div className="plan-grid">
      {plans.map((plan) => (
        <article className={`plan-card ${plan.featured ? "recommended" : ""}`} key={plan.name}>
          <p className="eyebrow">{plan.name}</p>
          <h3 className="price">{plan.price}</h3>
          <p className="plan-unit">{plan.unit}</p>
          <p className="plan-audience">{plan.audience}</p>
          <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <Link className="button" href={`/book-demo?plan=${encodeURIComponent(plan.name)}`}>
            {plan.name === "Enterprise" ? "Talk to our team" : "Get started"}
          </Link>
        </article>
      ))}
    </div>
  );
}

export default function Pricing() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Pricing</p>
          <h1>Plans that fit your team.</h1>
          <p>Per-user pricing for External Audit. Simple monthly plans for Internal Audit.</p>
        </div>
      </section>
      <section className="section" id="external">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">For audit firms</p>
            <h2>External Audit</h2>
            <p>Choose a plan for your firm&apos;s team size and workflow.</p>
          </div>
          <PlanCards plans={externalPlans} />
        </div>
      </section>
      <section className="section tinted" id="internal">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">For SMEs and enterprises</p>
            <h2>Internal Audit</h2>
            <p>Review business activity regularly and keep follow-up work in one place.</p>
          </div>
          <PlanCards plans={internalPlans} />
        </div>
      </section>
    </>
  );
}
