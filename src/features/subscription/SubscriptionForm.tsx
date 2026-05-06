import { useState, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { categoryLabels, type SubscriptionCategory, type SubscriptionFormInput } from './model';
import { validateSubscriptionInput, type CreateSubscriptionInput } from './logic';

const initialInput: SubscriptionFormInput = {
  name: '',
  monthlyPrice: '',
  billingDay: '',
  category: 'ai',
};

type Props = {
  disabled: boolean;
  onAdd: (input: CreateSubscriptionInput) => void;
};

export function SubscriptionForm({ disabled, onAdd }: Props) {
  const [input, setInput] = useState<SubscriptionFormInput>(initialInput);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function updateInput<K extends keyof SubscriptionFormInput>(key: K, value: SubscriptionFormInput[K]) {
    setInput((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const payload: CreateSubscriptionInput = {
      name: input.name,
      monthlyPrice: Number(input.monthlyPrice),
      billingDay: Number(input.billingDay),
      category: input.category,
    };
    const validation = validateSubscriptionInput(payload);
    setErrors(validation.errors as Record<string, string>);

    if (!validation.valid || disabled) return;

    onAdd(payload);
    setInput(initialInput);
    setErrors({});
  }

  return (
    <Card>
      <div className="section-heading">
        <h2>구독 추가</h2>
        <p className="muted">구독명, 금액, 결제일만 입력하면 돼요.</p>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          구독명
          <input
            value={input.name}
            onChange={(event) => updateInput('name', event.target.value)}
            placeholder="예: ChatGPT Plus"
            disabled={disabled}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </label>

        <label>
          월 결제 금액
          <input
            inputMode="numeric"
            value={input.monthlyPrice}
            onChange={(event) => updateInput('monthlyPrice', event.target.value.replace(/[^0-9]/g, ''))}
            placeholder="예: 29000"
            disabled={disabled}
          />
          {errors.monthlyPrice && <span className="error">{errors.monthlyPrice}</span>}
        </label>

        <label>
          결제일
          <input
            inputMode="numeric"
            value={input.billingDay}
            onChange={(event) => updateInput('billingDay', event.target.value.replace(/[^0-9]/g, ''))}
            placeholder="1~31"
            disabled={disabled}
          />
          {errors.billingDay && <span className="error">{errors.billingDay}</span>}
        </label>

        <label>
          카테고리
          <select
            value={input.category}
            onChange={(event) => updateInput('category', event.target.value as SubscriptionCategory)}
            disabled={disabled}
          >
            {Object.entries(categoryLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <Button type="submit" disabled={disabled}>
          구독 추가
        </Button>
      </form>
    </Card>
  );
}
