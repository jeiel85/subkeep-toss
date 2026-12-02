import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { formatKRW } from '../../lib/format';
import { getBillingInfo } from './logic';
import { categoryLabels, type SubscriptionItem } from './model';

type Props = {
  items: SubscriptionItem[];
  today: Date;
  onDelete: (id: string) => void;
};

function billingBadge(daysUntil: number | null): string | null {
  if (daysUntil === null) return null;
  if (daysUntil === 0) return '오늘 결제';
  return `${daysUntil}일 후 결제`;
}

export function SubscriptionList({ items, today, onDelete }: Props) {
  if (items.length === 0) {
    return (
      <Card className="empty-state">
        <h2>아직 등록된 구독이 없어요</h2>
        <p className="muted">첫 구독을 추가하면 월 구독료와 연 환산 금액을 바로 볼 수 있어요.</p>
      </Card>
    );
  }

  return (
    <Card>
      <div className="section-heading">
        <h2>구독 목록</h2>
        <p className="muted">이번 달 결제가 남은 항목부터 보여드려요.</p>
      </div>
      <ul className="subscription-list">
        {items.map((item) => {
          const billing = getBillingInfo(item.billingDay, today);
          const badge = billingBadge(billing.daysUntil);
          return (
            <li key={item.id} className="subscription-item">
              <div className="item-main">
                <strong className="item-name">{item.name}</strong>
                <span>
                  {categoryLabels[item.category]} · 매월 {item.billingDay}일
                  {billing.isClamped && ` (이번 달은 ${billing.dayThisMonth}일)`}
                </span>
                {badge && <span className="billing-badge">{badge}</span>}
              </div>
              <div className="item-side">
                <strong>{formatKRW(item.monthlyPrice)}</strong>
                <Button type="button" variant="danger" onClick={() => onDelete(item.id)} aria-label={`${item.name} 삭제`}>
                  삭제
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
