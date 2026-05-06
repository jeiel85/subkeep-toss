import { useEffect, useMemo, useState } from 'react';
import { AdPlaceholder } from '../../components/AdPlaceholder';
import { Card } from '../../components/Card';
import { calculateSubscriptionSummary, canAddSubscription, createSubscriptionItem, type CreateSubscriptionInput } from './logic';
import type { SubscriptionState } from './model';
import { FREE_LIMIT } from './model';
import { loadSubscriptionState, saveSubscriptionState } from './storage';
import { SubscriptionForm } from './SubscriptionForm';
import { SubscriptionList } from './SubscriptionList';
import { SubscriptionPremiumCard } from './SubscriptionPremiumCard';
import { SubscriptionSummaryCard } from './SubscriptionSummaryCard';

export function SubscriptionApp() {
  const [state, setState] = useState<SubscriptionState>(() => loadSubscriptionState());

  useEffect(() => {
    saveSubscriptionState(state);
  }, [state]);

  const summary = useMemo(() => calculateSubscriptionSummary(state.items), [state.items]);
  const canAdd = canAddSubscription(state);

  function handleAdd(input: CreateSubscriptionInput) {
    if (!canAdd) return;
    setState((current) => ({
      ...current,
      items: [createSubscriptionItem(input), ...current.items],
    }));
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

      <SubscriptionSummaryCard summary={summary} />

      {!state.entitlement.removeAds && <AdPlaceholder />}

      {!canAdd && (
        <Card className="limit-card">
          <h2>무료 등록 한도에 도달했어요</h2>
          <p className="muted">무료 버전에서는 구독을 {FREE_LIMIT}개까지 등록할 수 있어요.</p>
        </Card>
      )}

      <SubscriptionForm disabled={!canAdd} onAdd={handleAdd} />
      <SubscriptionList items={state.items} onDelete={handleDelete} />
      <SubscriptionPremiumCard />
    </main>
  );
}
