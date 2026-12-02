import { useEffect, useMemo, useState } from 'react';
import { AdPlaceholder } from '../../components/AdPlaceholder';
import { Card } from '../../components/Card';
import {
  calculateSubscriptionSummary,
  canAddSubscription,
  createSubscriptionItem,
  sortByBillingSchedule,
  type CreateSubscriptionInput,
} from './logic';
import type { SubscriptionState } from './model';
import { FREE_LIMIT } from './model';
import { loadSubscriptionStorage, saveSubscriptionState } from './storage';
import { SubscriptionForm } from './SubscriptionForm';
import { SubscriptionList } from './SubscriptionList';
import { SubscriptionPremiumCard, SubscriptionRemoveAdsCard } from './SubscriptionPremiumCard';
import { SubscriptionSummaryCard } from './SubscriptionSummaryCard';

export function SubscriptionApp() {
  const [loaded] = useState(loadSubscriptionStorage);
  const [state, setState] = useState<SubscriptionState>(loaded.state);
  const [now, setNow] = useState(() => new Date());
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    // 손상된 원본을 백업하지 못했으면 원본을 지키기 위해 이번 실행에서는 저장하지 않는다.
    if (!loaded.canOverwrite) return;
    setSaveFailed(!saveSubscriptionState(state));
  }, [state, loaded.canOverwrite]);

  // 앱을 켜 둔 채 날짜가 바뀐 뒤 다시 돌아오면 오늘 기준으로 남은 결제를 다시 계산한다.
  useEffect(() => {
    const refreshNow = () => {
      if (document.visibilityState === 'visible') setNow(new Date());
    };
    document.addEventListener('visibilitychange', refreshNow);
    window.addEventListener('focus', refreshNow);
    return () => {
      document.removeEventListener('visibilitychange', refreshNow);
      window.removeEventListener('focus', refreshNow);
    };
  }, []);

  const summary = useMemo(() => calculateSubscriptionSummary(state.items, now), [state.items, now]);
  const sortedItems = useMemo(() => sortByBillingSchedule(state.items, now), [state.items, now]);
  const canAdd = canAddSubscription(state);

  function handleAdd(input: CreateSubscriptionInput): boolean {
    if (!canAdd) return false;
    const createdAt = new Date();
    setNow(createdAt);
    setState((current) =>
      canAddSubscription(current)
        ? { ...current, items: [createSubscriptionItem(input, createdAt), ...current.items] }
        : current,
    );
    return true;
  }

  function handleDelete(id: string) {
    setState((current) => ({
      ...current,
      items: current.items.filter((item) => item.id !== id),
    }));
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">SUBKEEP · Apps in Toss MVP</p>
        <h1>구독료 정리함</h1>
        <p>내 구독료가 한 달에 얼마인지 바로 정리해요.</p>
      </header>

      {!loaded.canOverwrite && (
        <p className="notice" role="status">
          저장된 데이터 일부를 읽지 못했어요. 저장 공간이 부족해 원본을 따로 보관하지 못해서, 원본을 지키려고 이번에는
          바꾼 내용을 저장하지 않아요.
        </p>
      )}

      {loaded.canOverwrite && saveFailed && (
        <p className="notice" role="status">
          기기 저장 공간에 저장하지 못했어요. 앱을 닫으면 방금 바꾼 내용이 사라질 수 있어요.
        </p>
      )}

      <SubscriptionSummaryCard summary={summary} />

      {!state.entitlement.removeAds && <AdPlaceholder />}

      {!canAdd && (
        <>
          <Card className="limit-card">
            <h2>무료 등록 한도에 도달했어요</h2>
            <p className="muted">
              무료 버전에서는 구독을 {FREE_LIMIT}개까지 등록할 수 있어요. 구독을 삭제하면 다시 추가할 수 있어요.
            </p>
          </Card>
          <SubscriptionPremiumCard />
        </>
      )}

      <SubscriptionForm disabled={!canAdd} onAdd={handleAdd} />
      <SubscriptionList items={sortedItems} today={now} onDelete={handleDelete} />
      {canAdd && <SubscriptionPremiumCard />}
      {!state.entitlement.removeAds && <SubscriptionRemoveAdsCard />}
    </main>
  );
}
