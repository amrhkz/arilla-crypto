var NumberFormatter = (num) => {
  return Number(num).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumSignificantDigits: 6,
  });
};

module.exports = { NumberFormatter };
