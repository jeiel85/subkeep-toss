import { Card } from './Card';
import { Button } from './Button';

type PaywallCardProps = {
  title: string;
  description: string;
  priceLabel: string;
  benefits: string[];
};

export function PaywallCard({ title, description, priceLabel, benefits }: PaywallCardProps) {
  return (
    <Card className="paywall-card">
      <div>
        <p className="eyebrow">프리미엄</p>
        <h2>{title}</h2>
        <p className="muted">{description}</p>
      </div>
      <ul className="benefit-list">
        {benefits.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
      <Button type="button" variant="secondary" disabled>
        {priceLabel} · 준비 중
      </Button>
    </Card>
  );
}
