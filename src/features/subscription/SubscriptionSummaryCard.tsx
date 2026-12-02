import { Card } from '../../components/Card';
import { formatKRW } from '../../lib/format';
import type { SubscriptionSummary } from './model';

type Props = {
  summary: SubscriptionSummary;
};

export function SubscriptionSummaryCard({ summary }: Props) {
  return (
    <Card className="summary-card">
      <p className="eyebrow">이번 달 구독료</p>
      <strong className="summary-amount">{formatKRW(summary.monthlyTotal)}</strong>
      <div className="summary-grid">
        <div>
          <span>연 환산</span>
          <strong>{formatKRW(summary.yearlyTotal)}</strong>
        </div>
        <div>
          <span>등록 구독</span>
          <strong>{summary.count}개</strong>
        </div>
        <div>
          <span>남은 결제</span>
          <strong>{summary.upcomingThisMonth.length}개</strong>
        </div>
      </div>
    </Card>
  );
}
