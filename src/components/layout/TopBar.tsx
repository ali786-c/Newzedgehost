import { useCurrency } from '../../app/currency';
import { formatPrice } from '../../lib/format';
import { Container } from '../ui/Container';

const currencies = ['PKR', 'USD'] as const;

export function TopBar() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="zh-topbar">
      <Container>
        <div className="zh-topbar__inner">
          <div className="zh-topbar__offer">
            <span className="zh-announcement">
              <strong>Limited offer</strong>
              <span>Unlimited hosting + free .com (first year)</span>
              <span className="zh-announcement__price">{formatPrice(4999, currency)}/year</span>
            </span>
          </div>
          <div className="zh-topbar__links">
            <div className="zh-currency" role="group" aria-label="Select currency">
              {currencies.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={currency === option}
                  onClick={() => setCurrency(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
