export const boDauTiengViet = (str = '') =>
  String(str)
    .normalize('NFC')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();

export const khopTimKiemTiengViet = (vanBanGoc = '', tuKhoa = '') => {
  const kwGoc = String(tuKhoa).normalize('NFC').toLowerCase().trim();
  if (!kwGoc) return true;

  const nguonGoc = String(vanBanGoc).normalize('NFC').toLowerCase();
  if (nguonGoc.includes(kwGoc)) return true;

  const kwKhongDau = boDauTiengViet(kwGoc);
  const nguonKhongDau = boDauTiengViet(nguonGoc);
  return nguonKhongDau.includes(kwKhongDau);
};