// ─────────────────────────────────────────────
//  Messiah Store · Utility / Helper Functions
// ─────────────────────────────────────────────

/**
 * Format a number as Indian Rupees.
 * e.g. formatINR(12500) → "₹12,500"
 */
export const formatINR = (amount) =>
  '₹' + Number(amount).toLocaleString('en-IN');

/**
 * Returns true if the user qualifies for wholesale pricing.
 * - Retailer accounts always qualify.
 * - Customer accounts qualify only with an active subscription.
 */
export const hasWholesaleAccess = (user) =>
  user &&
  (user.type === 'retailer' || (user.type === 'customer' && user.subscribed));

/**
 * Returns the effective price for a product given the current user.
 */
export const effectivePrice = (product, user) =>
  hasWholesaleAccess(user) ? product.wp : product.rp;

/**
 * Calculate the wholesale discount percentage for a product.
 * e.g. rp=100, wp=75 → 25%
 */
export const discountPercent = (product) =>
  Math.round((1 - product.wp / product.rp) * 100);

/**
 * Compute the cart grand total given the current user's access level.
 */
export const cartTotal = (cart, user) =>
  cart.reduce((sum, item) => sum + effectivePrice(item, user) * item.qty, 0);

/**
 * Compute the full retail total of a cart (no discounts).
 */
export const cartRetailTotal = (cart) =>
  cart.reduce((sum, item) => sum + item.rp * item.qty, 0);

/**
 * Validate a 15-character Indian GSTIN.
 * Format: 22AAAAA0000A1Z5
 */
export const validateGSTIN = (gst) =>
  /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(
    gst.trim().toUpperCase()
  );

/**
 * Generate a unique order ID.
 */
export const generateOrderId = () =>
  'MSG-' + Date.now().toString(36).toUpperCase();

/**
 * Format a card number string with spaces every 4 digits.
 * "1234567890123456" → "1234 5678 9012 3456"
 */
export const formatCardNumber = (raw) =>
  raw
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim();

/**
 * Format expiry input as MM/YY.
 */
export const formatExpiry = (raw) => {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  return digits.length >= 3
    ? digits.slice(0, 2) + '/' + digits.slice(2)
    : digits;
};

/**
 * Get today's readable date string.
 */
export const todayString = () =>
  new Date().toLocaleDateString('en-IN', {
    day:   '2-digit',
    month: 'short',
    year:  'numeric',
  });
