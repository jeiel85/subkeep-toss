import { PaywallCard } from '../../components/PaywallCard';

export function SubscriptionPremiumCard() {
  return (
    <PaywallCard
      title="구독료 정리함 프리미엄"
      description="구독 5개 제한을 풀고 광고 없이 사용할 수 있어요."
      priceLabel="3,300원"
      benefits={['구독 무제한 등록', '연간 구독비 리포트', '광고 제거']}
    />
  );
}
