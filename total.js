function maskCard(cardNumber) {
  if (typeof cardNumber !== 'string') {
    throw new TypeError('Expected a string');
  }

  const n = cardNumber.length;

  if (n < 12 || n > 16) {
    return 'Invalid Credit Card';
  }
  const tail = cardNumber.slice(-4);
  const mask = ''.padStart(n - 4, '*');
  return mask + tail;
}

module.exports = maskCard;
