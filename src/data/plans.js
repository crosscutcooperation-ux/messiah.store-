// ─────────────────────────────────────────────
//  Messiah Store · Subscription Plans
// ─────────────────────────────────────────────

export const PLANS = [
  {
    id:       'monthly',
    label:    'Monthly',
    price:    299,
    desc:     'per month',
    tag:      '',
    perMonth: 299,
    savings:  '',
  },
  {
    id:       'quarterly',
    label:    'Quarterly',
    price:    699,
    desc:     'per 3 months',
    tag:      'BEST VALUE',
    perMonth: 233,
    savings:  'Save ₹198',
  },
  {
    id:       'yearly',
    label:    'Yearly',
    price:    1999,
    desc:     'per year',
    tag:      'MAX SAVINGS',
    perMonth: 167,
    savings:  'Save ₹1,589',
  },
];

export const SUBSCRIPTION_BENEFITS = [
  '20–30% off every product',
  'No minimum order quantity',
  'Priority customer support',
  'Early access to new stock',
  'Cancel anytime, no lock-in',
];

export const getPlanById = (id) =>
  PLANS.find((p) => p.id === id) || PLANS[0];
