import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { formatKRW } from '../../lib/format';
import { categoryLabels, type SubscriptionItem } from './model';

type Props = {
  items: SubscriptionItem[];
  onDelete: (id: string) => void;
};

export function SubscriptionList({ items, onDelete }: Props) {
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
        <p className="muted">결제일이 남은 항목부터 점검해보세요.</p>
      </div>
      <ul className="subscription-list">
        {items.map((item) => (
          <li key={item.id} className="subscription-item">
            <div>
              <strong>{item.name}</strong>
              <span>
                {categoryLabels[item.category]} · 매월 {item.billingDay}일
              </span>
            </div>
            <div className="item-side">
              <strong>{formatKRW(item.monthlyPrice)}</strong>
              <Button type="button" variant="danger" onClick={() => onDelete(item.id)}>
                삭제
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
