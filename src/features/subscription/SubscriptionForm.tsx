import { useRef, useState, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { categoryLabels, MAX_NAME_LENGTH, subscriptionCategories, type SubscriptionCategory, type SubscriptionFormInput } from './model';
import {
  getFirstErrorField,
  keepDigits,
  parseSubscriptionForm,
  type CreateSubscriptionInput,
  type SubscriptionInputField,
  type SubscriptionValidationResult,
} from './logic';

const initialInput: SubscriptionFormInput = {
  name: '',
  monthlyPrice: '',
  billingDay: '',
  category: 'ai',
};

type Props = {
  disabled: boolean;
  /** 추가에 성공하면 true를 반환한다. */
  onAdd: (input: CreateSubscriptionInput) => boolean;
};

type FieldElement = HTMLInputElement | HTMLSelectElement;

export function SubscriptionForm({ disabled, onAdd }: Props) {
  const [input, setInput] = useState<SubscriptionFormInput>(initialInput);
  const [errors, setErrors] = useState<SubscriptionValidationResult['errors']>({});
  const fieldRefs = useRef<Partial<Record<SubscriptionInputField, FieldElement | null>>>({});

  function updateInput<K extends keyof SubscriptionFormInput>(key: K, value: SubscriptionFormInput[K]) {
    setInput((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (disabled) return;

    const { input: payload, validation } = parseSubscriptionForm(input);
    setErrors(validation.errors);

    if (!validation.valid) {
      const firstErrorField = getFirstErrorField(validation.errors);
      if (firstErrorField) fieldRefs.current[firstErrorField]?.focus();
      return;
    }

    if (onAdd(payload)) {
      setInput(initialInput);
      setErrors({});
    }
  }

  const fieldProps = (field: SubscriptionInputField, hint?: boolean) => {
    const id = `subscription-${field}`;
    const describedBy = [errors[field] ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(' ');
    return {
      id,
      name: field,
      ref: (element: FieldElement | null) => {
        fieldRefs.current[field] = element;
      },
      disabled,
      'aria-invalid': errors[field] ? true : undefined,
      'aria-describedby': describedBy || undefined,
    };
  };

  const errorText = (field: SubscriptionInputField) =>
    errors[field] && (
      <span className="error" id={`subscription-${field}-error`} role="alert">
        {errors[field]}
      </span>
    );

  return (
    <Card>
      <div className="section-heading">
        <h2>구독 추가</h2>
        <p className="muted">구독명, 금액, 결제일만 입력하면 돼요.</p>
      </div>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="subscription-name">구독명</label>
          <input
            {...fieldProps('name')}
            value={input.name}
            onChange={(event) => updateInput('name', event.target.value)}
            placeholder="예: ChatGPT Plus"
            maxLength={MAX_NAME_LENGTH}
            autoComplete="off"
            enterKeyHint="next"
          />
          {errorText('name')}
        </div>

        <div className="field">
          <label htmlFor="subscription-monthlyPrice">월 결제 금액</label>
          <input
            {...fieldProps('monthlyPrice')}
            type="text"
            inputMode="numeric"
            value={input.monthlyPrice}
            onChange={(event) => updateInput('monthlyPrice', keepDigits(event.target.value))}
            placeholder="예: 29000"
            autoComplete="off"
            enterKeyHint="next"
          />
          {errorText('monthlyPrice')}
        </div>

        <div className="field">
          <label htmlFor="subscription-billingDay">결제일</label>
          <input
            {...fieldProps('billingDay', true)}
            type="text"
            inputMode="numeric"
            value={input.billingDay}
            onChange={(event) => updateInput('billingDay', keepDigits(event.target.value).slice(0, 2))}
            placeholder="1~31"
            autoComplete="off"
            enterKeyHint="next"
          />
          <span className="hint" id="subscription-billingDay-hint">
            매월 결제되는 날짜예요. 짧은 달에는 말일로 계산해요.
          </span>
          {errorText('billingDay')}
        </div>

        <div className="field">
          <label htmlFor="subscription-category">카테고리</label>
          <select
            {...fieldProps('category')}
            value={input.category}
            onChange={(event) => updateInput('category', event.target.value as SubscriptionCategory)}
          >
            {subscriptionCategories.map((value) => (
              <option key={value} value={value}>
                {categoryLabels[value]}
              </option>
            ))}
          </select>
          {errorText('category')}
        </div>

        <Button type="submit" disabled={disabled}>
          구독 추가
        </Button>
      </form>
    </Card>
  );
}
