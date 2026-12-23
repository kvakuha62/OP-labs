function ipToNumber(ip = '127.0.0.1') {
  const bytes = ip.split('.').map(Number);

  return bytes.reduce((result, byte, index) => {
    return result + (byte << ((3 - index) * 8));
  }, 0);
}

module.exports = { ipToNumber };
