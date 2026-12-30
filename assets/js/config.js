/* ===== 測試站設定：只需要改這個檔案 ===== */
window.SITE_CONFIG = {
  // 換成你的 GTM 容器 ID，例如 'GTM-ABC1234'。保持 'GTM-XXXXXXX' 代表不載入 GTM。
  GTM_ID: 'GTM-PBK53BZS',
  // 畫面右下角顯示 dataLayer 事件面板（測試用），不需要時改成 false
  DEBUG_PANEL: true,
  CURRENCY: 'TWD',
  SHIPPING_FEE: 80,
  FREE_SHIPPING_THRESHOLD: 1000,
  /* 折扣碼（測試用，任何人都看得到，不要放真實折扣碼）
     type：amount 折固定金額、percent 折百分比（10 = 打 9 折）、shipping 免運
     min：商品小計至少要多少才能用（折扣前金額） */
  COUPONS: [
    { code: 'MEOW100', type: 'amount', value: 100, min: 500, label: '滿 NT$500 折 NT$100' },
    { code: 'CAN10', type: 'percent', value: 10, min: 0, label: '全館 9 折' },
    { code: 'FREESHIP', type: 'shipping', min: 0, label: '免運費' }
  ]
};
window.dataLayer = window.dataLayer || [];
