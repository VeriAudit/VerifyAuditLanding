import type { LucideIcon } from "lucide-react";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="rounded-lg bg-surface-card p-xl">
      <div className="mb-md inline-flex h-10 w-10 items-center justify-center rounded-md bg-canvas">
        <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
      </div>
      <h3 className="mb-sm text-lg font-medium text-ink">{title}</h3>
      <p className="text-base font-normal leading-relaxed text-body">{description}</p>
    </div>
  );
}