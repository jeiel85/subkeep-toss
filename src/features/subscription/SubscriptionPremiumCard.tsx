import { PaywallCard } from '../../components/PaywallCard';
import { FREE_LIMIT, PRODUCTS } from './model';

export function SubscriptionPremiumCard() {
  return (
    <PaywallCard
      title={PRODUCTS.premium.name}
      description={`구독 ${FREE_LIMIT}개 제한을 풀고 광고 없이 사용할 수 있어요.`}
      priceLabel={PRODUCTS.premium.priceLabel}
      benefits={['구독 무제한 등록', '연간 구독비 리포트', '광고 제거']}
    />
  );
}

export function SubscriptionRemoveAdsCard() {
  return (
    <PaywallCard
      title={PRODUCTS.removeAds.name}
      description="구독 등록 한도는 그대로 두고 광고만 없앨 수 있어요."
      priceLabel={PRODUCTS.removeAds.priceLabel}
      benefits={['광고 없이 사용']}
    />
  );
}
