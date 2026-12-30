/* 假商品資料（測試用）。art 是商品圖的圖案代號，對應下方 ART；
   tints 是各規格的圖案顏色，順序和 variants 相同（沒有 tints 的商品，換規格時圖片不變） */
window.CATEGORIES = [
  { id: 'food', name: '主食罐罐', tagline: '開罐聲就是鬧鐘' },
  { id: 'toys', name: '玩具逗貓', tagline: '消耗半夜的體力' },
  { id: 'litter', name: '貓砂清潔', tagline: '鏟屎官的基本功' },
  { id: 'beds', name: '窩墊跳台', tagline: '雖然牠更愛紙箱' }
];

window.TILE_COLOR = '#E9EDF5'; // 商品圖與分類圖卡的底色，和 style.css 的 --tile 要一致

window.PRODUCTS = [
  { id: 'CN001', name: '鮪魚主食罐 6 入', category: 'food', price: 330, art: 'can', tint: '#E8452C', variants: ['鮪魚', '鮪魚鮭魚', '鮪魚吻仔魚'], tints: ['#E8452C', '#F0806A', '#5C9BD6'], brand: 'TestCan', desc: '整塊鮪魚肉，開罐三秒內主子就會出現在腳邊。', featured: true },
  { id: 'CN002', name: '雞肉主食罐 6 入', category: 'food', price: 330, art: 'can', tint: '#E08A1E', variants: ['雞肉', '雞肉南瓜'], tints: ['#E08A1E', '#F2B01E'], brand: 'TestCan', desc: '細緻肉泥口感，給不愛吃魚的主子。' },
  { id: 'CN003', name: '綜合主食罐 24 入', category: 'food', price: 1200, art: 'cans', tint: '#5C9BD6', variants: ['海味', '肉食', '海陸雙拼'], tints: ['#5C9BD6', '#E08A1E', '#E8452C'], brand: 'TestCan', desc: '一箱過整個月，直接達免運。紙箱請留給主子。', featured: true },
  { id: 'CN004', name: '無穀貓糧 1.5kg', category: 'food', price: 880, art: 'bag', tint: '#E08A1E', variants: ['雞肉', '鮭魚'], tints: ['#E08A1E', '#F0806A'], brand: 'TestCan', desc: '小顆粒好咀嚼，夾鏈袋保鮮。' },
  { id: 'CN005', name: '鮪魚肉泥條 20 入', category: 'food', price: 199, art: 'stick', tint: '#E8452C', variants: ['鮪魚', '干貝', '綜合'], tints: ['#E8452C', '#5C9BD6', '#7FB069'], brand: 'TestCan', desc: '剪指甲、洗澡後的賠罪專用。' },
  { id: 'CN006', name: '鮭魚主食罐 6 入', category: 'food', price: 345, art: 'can', tint: '#F0806A', variants: ['鮭魚', '鮭魚南瓜'], tints: ['#F0806A', '#F2B01E'], brand: 'TestCan', desc: '粉嫩鮭魚肉，連湯汁都會被舔乾淨。' },
  { id: 'CN007', name: '凍乾雞肉粒', category: 'food', price: 320, art: 'bag', tint: '#E08A1E', variants: ['50g'], brand: 'TestCan', desc: '捏碎撒在飼料上，挑食主子也會賞臉。' },
  { id: 'CN008', name: '貓草小餅乾', category: 'food', price: 150, art: 'jar', tint: '#7FB069', variants: ['貓草', '起司'], tints: ['#7FB069', '#F2B01E'], brand: 'TestCan', desc: '一次兩片，多了主子會食髓知味。' },

  { id: 'TY001', name: '羽毛逗貓棒', category: 'toys', price: 180, art: 'wand', tint: '#E8452C', variants: ['紅羽', '藍羽'], tints: ['#E8452C', '#3E7FC1'], brand: 'TestPlay', desc: '附 2 組替換羽毛，因為第一組撐不過今晚。', featured: true },
  { id: 'TY002', name: '貓薄荷老鼠', category: 'toys', price: 120, art: 'mouse', tint: '#5C9BD6', variants: ['藍', '灰'], tints: ['#5C9BD6', '#8E99B3'], brand: 'TestPlay', desc: '填充貓薄荷，抱著踢剛剛好。' },
  { id: 'TY003', name: '三層軌道球', category: 'toys', price: 390, art: 'track', tint: '#E8452C', variants: ['標準'], brand: 'TestPlay', desc: '球永遠拿不出來，主子永遠不放棄。', featured: true },
  { id: 'TY004', name: '響紙貓隧道', category: 'toys', price: 590, art: 'tunnel', tint: '#5C9BD6', variants: ['直筒', 'S 型'], brand: 'TestPlay', desc: '內層響紙，伏擊腳踝的最佳據點。' },
  { id: 'TY005', name: '鈴鐺球 3 入', category: 'toys', price: 90, art: 'balls', tint: '#E8452C', variants: ['綜合色'], brand: 'TestPlay', desc: '兩天後會全部出現在沙發底下。' },
  { id: 'TY006', name: '電動跳跳魚', category: 'toys', price: 450, art: 'fish', tint: '#5C9BD6', variants: ['藍魚', '紅魚'], tints: ['#5C9BD6', '#E8452C'], brand: 'TestPlay', desc: '碰到就會擺尾，USB 充電。' },
  { id: 'TY007', name: '貓草踢踢抱枕', category: 'toys', price: 220, art: 'kicker', tint: '#7FB069', variants: ['綠', '紅'], tints: ['#7FB069', '#E8452C'], brand: 'TestPlay', desc: '長度剛好抱住，後腳連環踢專用。' },
  { id: 'TY008', name: '紙箱小屋', category: 'toys', price: 350, art: 'house', variants: ['標準'], brand: 'TestPlay', desc: '既然主子只愛紙箱，那就直接賣紙箱。' },

  { id: 'LT001', name: '豆腐貓砂 7L', category: 'litter', price: 260, art: 'bag', tint: '#5C9BD6', variants: ['原味', '綠茶', '活性碳'], tints: ['#5C9BD6', '#7FB069', '#4A5268'], brand: 'TestSand', desc: '凝結快、粉塵低，可少量沖馬桶。', featured: true },
  { id: 'LT002', name: '礦砂 10kg', category: 'litter', price: 320, art: 'bag', tint: '#14235A', variants: ['細砂', '粗砂'], brand: 'TestSand', desc: '結團扎實好鏟，搬回家算重訓。' },
  { id: 'LT003', name: '全罩貓砂盆', category: 'litter', price: 1280, art: 'box', tint: '#F3F5FA', variants: ['白', '灰'], tints: ['#F3F5FA', '#8E99B3'], brand: 'TestSand', desc: '加大空間、附落砂踏板，保留主子的隱私。' },
  { id: 'LT004', name: '不鏽鋼貓砂鏟', category: 'litter', price: 150, art: 'scoop', tint: '#14235A', variants: ['細孔', '粗孔'], brand: 'TestSand', desc: '每天都要用的東西，值得買好一點。' },
  { id: 'LT005', name: '環境除臭噴霧', category: 'litter', price: 350, art: 'spray', tint: '#5C9BD6', variants: ['無香', '淡茶香'], tints: ['#5C9BD6', '#7FB069'], brand: 'TestSand', desc: '噴在環境使用，請勿直接噴主子。', featured: true },
  { id: 'LT006', name: '雙層落砂墊', category: 'litter', price: 290, art: 'mat', tint: '#8E99B3', variants: ['灰', '藍'], tints: ['#8E99B3', '#5C9BD6'], brand: 'TestSand', desc: '把貓砂留在墊子上，不是你的床上。' },
  { id: 'LT007', name: '貓砂除臭珠', category: 'litter', price: 180, art: 'jar', tint: '#5C9BD6', variants: ['無香', '綠茶'], tints: ['#5C9BD6', '#7FB069'], brand: 'TestSand', desc: '撒一匙進砂盆，客人來訪不心虛。' },
  { id: 'LT008', name: '寵物濕紙巾 3 包', category: 'litter', price: 199, art: 'wipes', tint: '#5C9BD6', variants: ['80 抽'], brand: 'TestSand', desc: '擦腳、擦桌子、擦主子推倒的水。' },

  { id: 'BD001', name: '瓦楞紙貓抓板', category: 'beds', price: 290, art: 'board', variants: ['弧形', '平板'], brand: 'TestNap', desc: '高密度瓦楞紙，拯救你的沙發。', featured: true },
  { id: 'BD002', name: '圓形窩墊', category: 'beds', price: 780, art: 'bed', tint: '#14235A', variants: ['M', 'L'], brand: 'TestNap', desc: '厚邊可以當枕頭，整隻可拆洗。' },
  { id: 'BD003', name: '五層貓跳台', category: 'beds', price: 2990, art: 'tower', tint: '#E0B47C', variants: ['原木', '白'], tints: ['#E0B47C', '#FFFFFF'], brand: 'TestNap', desc: '讓主子從更高的地方俯視你。', featured: true },
  { id: 'BD004', name: '窗邊吊床', category: 'beds', price: 690, art: 'hammock', tint: '#5C9BD6', variants: ['標準', '加寬'], brand: 'TestNap', desc: '曬太陽、看鳥、監視鄰居。' },
  { id: 'BD005', name: '冬季絨毛毯', category: 'beds', price: 390, art: 'blanket', tint: '#E8452C', variants: ['紅格', '藍格'], tints: ['#E8452C', '#3E7FC1'], brand: 'TestNap', desc: '鋪在哪，貓就在哪。' },
  { id: 'BD006', name: '劍麻貓抓柱', category: 'beds', price: 590, art: 'post', tint: '#14235A', variants: ['50cm', '70cm'], brand: 'TestNap', desc: '站直了抓，伸懶腰一次完成。' },
  { id: 'BD007', name: '貓咪小帳篷', category: 'beds', price: 990, art: 'tent', tint: '#FFFFFF', variants: ['米白', '藍'], tints: ['#FFFFFF', '#5C9BD6'], brand: 'TestNap', desc: '在客廳露營，由主子擔任營主。' },
  { id: 'BD008', name: '記憶棉睡墊', category: 'beds', price: 650, art: 'cushion', tint: '#5C9BD6', variants: ['藍', '紅'], tints: ['#5C9BD6', '#E8452C'], brand: 'TestNap', desc: '慢回彈記憶棉，記住主子的形狀。' }
];

/* 商品圖案，畫布 400x400，t = 商品的 tint 顏色 */
window.ART = (function () {
  var N = '#14235A', Y = '#FFC928', W = '#FFFFFF', G = '#F3F5FA', K = '#B9854A', L = '#E0B47C';
  function can(t) {
    return '<path d="M100 145V270Q200 312 300 270V145Z" fill="' + t + '"/><ellipse cx="200" cy="145" rx="100" ry="25" fill="' + G + '"/>' +
      '<ellipse cx="200" cy="142" rx="25" ry="6" fill="none" stroke="' + N + '" stroke-width="6"/>' +
      '<path d="M100 184Q200 224 300 184V250Q200 290 100 250Z" fill="' + W + '"/>' +
      '<path d="M150 236Q188 204 224 236L250 217V258L224 241Q188 272 150 236Z" fill="' + N + '"/>';
  }
  function ball(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/><path d="M' + (x - r * 0.5) + ' ' + y + 'H' + (x + r * 0.5) + '" stroke="' + N + '" stroke-width="7" stroke-linecap="round"/>'; }
  return {
    can: can,
    cans: function (t) {
      return '<g transform="translate(110 20) scale(.45)">' + can(t) + '</g><g transform="translate(55 130) scale(.45)">' + can(Y) + '</g><g transform="translate(165 130) scale(.45)">' + can(t) + '</g>' +
        '<path d="M80 262H320V340H80Z" fill="' + K + '"/><path d="M80 262H320V280H80Z" fill="' + L + '"/>';
    },
    bag: function (t) {
      return '<path d="M120 80H280L270 108L292 322H108L130 108Z" fill="' + W + '"/><path d="M120 80H280L270 108H130Z" fill="' + N + '"/><rect x="142" y="158" width="116" height="100" rx="12" fill="' + t + '"/>' +
        '<g fill="' + W + '"><circle cx="172" cy="194" r="10"/><circle cx="200" cy="184" r="10"/><circle cx="228" cy="194" r="10"/><ellipse cx="200" cy="225" rx="25" ry="18"/></g>';
    },
    stick: function (t) {
      return [-22, 0, 22].map(function (a, i) {
        return '<g transform="rotate(' + a + ' 200 340)"><path d="M178 84H222V316H178Z" fill="' + [Y, t, W][i] + '"/><path d="M178 84H222V112H178Z" fill="' + N + '"/><path d="M200 170Q218 200 200 230Q182 200 200 170Z" fill="' + N + '"/></g>';
      }).join('');
    },
    wand: function (t) {
      return '<path d="M80 320L250 110" stroke="' + N + '" stroke-width="14" stroke-linecap="round"/><path d="M250 110Q324 116 294 194" fill="none" stroke="' + N + '" stroke-width="5"/>' +
        '<path d="M294 194Q240 236 258 310Q296 276 294 194Z" fill="' + t + '"/><path d="M294 194Q284 266 310 320Q334 262 294 194Z" fill="' + Y + '"/><path d="M294 194Q338 228 352 288Q360 220 294 194Z" fill="' + (t === '#E8452C' ? '#5C9BD6' : W) + '"/>';
    },
    mouse: function (t) {
      return '<path d="M288 236Q356 236 346 170" fill="none" stroke="' + N + '" stroke-width="9" stroke-linecap="round"/><path d="M70 252Q120 150 220 156Q306 164 304 252Z" fill="' + t + '"/>' +
        '<circle cx="164" cy="160" r="30" fill="' + t + '"/><circle cx="164" cy="160" r="17" fill="#FFD2C6"/><circle cx="118" cy="218" r="8" fill="' + N + '"/><circle cx="72" cy="248" r="11" fill="#E8452C"/>';
    },
    track: function (t) {
      return '<ellipse cx="200" cy="286" rx="130" ry="42" fill="' + N + '"/><ellipse cx="200" cy="270" rx="130" ry="42" fill="' + W + '"/><ellipse cx="200" cy="222" rx="100" ry="34" fill="' + N + '"/><ellipse cx="200" cy="208" rx="100" ry="34" fill="' + Y + '"/>' +
        '<ellipse cx="200" cy="162" rx="70" ry="25" fill="' + N + '"/><ellipse cx="200" cy="150" rx="70" ry="25" fill="' + W + '"/><circle cx="200" cy="128" r="20" fill="' + t + '"/><circle cx="124" cy="222" r="17" fill="' + t + '"/><circle cx="276" cy="288" r="18" fill="#5C9BD6"/>';
    },
    tunnel: function (t) {
      return '<path d="M120 130H290Q350 130 350 205T290 280H120Z" fill="' + t + '"/><path d="M180 130Q220 205 180 280M240 130Q280 205 240 280" fill="none" stroke="' + W + '" stroke-width="8"/><ellipse cx="120" cy="205" rx="55" ry="75" fill="' + N + '"/>' +
        '<ellipse cx="104" cy="200" rx="11" ry="14" fill="' + Y + '"/><ellipse cx="138" cy="200" rx="11" ry="14" fill="' + Y + '"/>';
    },
    balls: function (t) { return ball(145, 230, 58, t) + ball(262, 245, 48, Y) + ball(205, 140, 46, '#5C9BD6'); },
    box: function (t) {
      return '<path d="M84 190Q84 100 200 100T316 190V310H84Z" fill="' + t + '"/><path d="M84 246H316V322H84Z" fill="' + W + '"/><ellipse cx="200" cy="206" rx="58" ry="62" fill="' + N + '"/><path d="M130 246H270V268H130Z" fill="' + W + '"/><path d="M168 100Q168 78 200 78T232 100" fill="none" stroke="' + N + '" stroke-width="10"/>';
    },
    scoop: function (t) {
      return '<g transform="rotate(35 200 200)"><rect x="184" y="60" width="32" height="140" rx="16" fill="#E8452C"/><path d="M136 190H264V290Q264 326 200 326T136 290Z" fill="' + t + '"/><path d="M166 222V292M189 222V302M212 222V302M235 222V292" stroke="#CFE3F7" stroke-width="10" stroke-linecap="round"/></g>';
    },
    spray: function (t) {
      return '<path d="M150 160H250Q276 180 276 220V326H124V220Q124 180 150 160Z" fill="' + t + '"/><path d="M174 124H226V162H174Z" fill="' + W + '"/><path d="M146 84H248V124H172Q172 140 156 150L146 144Z" fill="' + N + '"/><rect x="146" y="222" width="108" height="66" rx="8" fill="' + W + '"/><path d="M176 256H224" stroke="' + N + '" stroke-width="9" stroke-linecap="round"/>' +
        '<g fill="' + W + '"><circle cx="118" cy="98" r="6"/><circle cx="96" cy="84" r="6"/><circle cx="94" cy="110" r="6"/></g>';
    },
    board: function () {
      return '<path d="M60 210Q124 290 200 250Q280 206 344 162V226Q286 270 210 306Q116 330 60 270Z" fill="' + K + '"/><path d="M60 210Q124 290 200 250Q280 206 344 162L304 134Q248 180 176 210Q120 230 94 180Z" fill="' + L + '"/><path d="M152 230L134 202M186 226L168 198M220 210L202 184M254 192L236 166" stroke="#8A5F2E" stroke-width="7" stroke-linecap="round"/>';
    },
    bed: function (t) { return '<ellipse cx="200" cy="236" rx="142" ry="70" fill="' + t + '"/><ellipse cx="200" cy="214" rx="110" ry="42" fill="' + W + '"/><ellipse cx="200" cy="222" rx="88" ry="29" fill="' + Y + '"/>'; },
    tower: function (t) {
      return '<path d="M150 90V330M256 130V330" stroke="' + t + '" stroke-width="24"/><path d="M150 180V206M150 270V296M256 200V226" stroke="' + K + '" stroke-width="24"/>' +
        '<g fill="' + N + '"><rect x="90" y="322" width="226" height="20" rx="6"/><rect x="110" y="250" width="110" height="16" rx="6"/><rect x="200" y="196" width="112" height="16" rx="6"/><rect x="96" y="156" width="104" height="16" rx="6"/><rect x="206" y="122" width="100" height="16" rx="6"/><rect x="98" y="76" width="104" height="16" rx="6"/></g>' +
        '<path d="M122 78V40L138 52H156L172 40V78Z" fill="#E08A1E"/>';
    },
    jar: function (t) {
      return '<path d="M118 130H282V300Q282 326 256 326H144Q118 326 118 300Z" fill="' + W + '"/><rect x="108" y="86" width="184" height="50" rx="10" fill="' + N + '"/><rect x="118" y="176" width="164" height="96" fill="' + t + '"/><g fill="' + W + '"><circle cx="164" cy="212" r="13"/><circle cx="200" cy="240" r="13"/><circle cx="236" cy="212" r="13"/></g>';
    },
    fish: function (t) {
      return '<path d="M66 200Q150 100 262 184L338 126V274L262 216Q150 300 66 200Z" fill="' + t + '"/><path d="M186 146Q214 200 186 254" fill="none" stroke="' + W + '" stroke-width="9"/><path d="M226 162Q246 200 226 238" fill="none" stroke="' + W + '" stroke-width="9"/><circle cx="122" cy="190" r="11" fill="' + N + '"/><path d="M88 316Q144 292 200 316T312 316" fill="none" stroke="' + N + '" stroke-width="8" stroke-linecap="round"/>';
    },
    kicker: function (t) {
      return '<g transform="rotate(-28 200 200)"><rect x="66" y="146" width="268" height="108" rx="46" fill="' + t + '"/><path d="M116 146V254M284 146V254" stroke="' + N + '" stroke-width="10"/><path d="M200 168Q236 186 200 234Q164 186 200 168Z" fill="' + W + '"/></g>';
    },
    house: function () {
      return '<path d="M200 74L336 172H64Z" fill="' + K + '"/><path d="M88 172H312V326H88Z" fill="' + L + '"/><path d="M150 326V250Q150 204 200 204T250 250V326Z" fill="' + N + '"/><ellipse cx="184" cy="262" rx="9" ry="12" fill="' + Y + '"/><ellipse cx="216" cy="262" rx="9" ry="12" fill="' + Y + '"/>';
    },
    mat: function (t) {
      return '<path d="M96 126H304L346 290H54Z" fill="' + t + '"/><path d="M108 144H292L326 274H74Z" fill="none" stroke="' + W + '" stroke-width="7"/><g fill="' + N + '"><circle cx="156" cy="184" r="9"/><circle cx="200" cy="184" r="9"/><circle cx="244" cy="184" r="9"/><circle cx="146" cy="224" r="10"/><circle cx="200" cy="224" r="10"/><circle cx="254" cy="224" r="10"/></g>';
    },
    wipes: function (t) {
      return '<path d="M160 134Q176 74 206 98Q240 70 244 134Z" fill="' + W + '"/><rect x="82" y="130" width="236" height="156" rx="16" fill="' + t + '"/><rect x="142" y="122" width="116" height="38" rx="12" fill="' + N + '"/><g fill="' + W + '"><circle cx="172" cy="206" r="10"/><circle cx="200" cy="196" r="10"/><circle cx="228" cy="206" r="10"/><ellipse cx="200" cy="238" rx="25" ry="18"/></g>';
    },
    post: function (t) {
      return '<rect x="164" y="86" width="72" height="220" fill="' + L + '"/><path d="M164 116H236M164 146H236M164 176H236M164 206H236M164 236H236M164 266H236" stroke="' + K + '" stroke-width="8"/><rect x="138" y="66" width="124" height="28" rx="10" fill="' + t + '"/><rect x="94" y="302" width="212" height="28" rx="10" fill="' + t + '"/>';
    },
    tent: function (t) {
      return '<path d="M186 60L214 96M214 60L186 96" stroke="' + K + '" stroke-width="10" stroke-linecap="round"/><path d="M200 84L332 326H68Z" fill="' + t + '"/><path d="M200 156L262 326H138Z" fill="' + N + '"/><ellipse cx="184" cy="282" rx="9" ry="12" fill="' + Y + '"/><ellipse cx="216" cy="282" rx="9" ry="12" fill="' + Y + '"/>';
    },
    cushion: function (t) {
      return '<path d="M74 226Q200 196 326 226V272Q200 322 74 272Z" fill="' + N + '"/><path d="M74 214Q200 150 326 214Q340 236 326 250Q200 300 74 250Q60 236 74 214Z" fill="' + t + '"/><path d="M130 224Q200 198 270 224" fill="none" stroke="' + W + '" stroke-width="8" stroke-linecap="round"/>';
    },
    hammock: function (t) {
      return '<rect x="74" y="62" width="252" height="184" rx="8" fill="' + W + '"/><path d="M200 62V246M74 150H326" stroke="#8FB7DC" stroke-width="7"/><circle cx="268" cy="106" r="22" fill="' + Y + '"/>' +
        '<path d="M96 196L84 262M304 196L316 262" stroke="' + N + '" stroke-width="7"/><path d="M72 258Q200 366 328 258Q200 300 72 258Z" fill="' + t + '"/>';
    },
    blanket: function (t) {
      return '<path d="M80 120H320V300H80Z" fill="' + t + '"/><path d="M80 164H320M80 256H320" stroke="' + W + '" stroke-width="12"/><path d="M130 120V300M200 120V300M270 120V300" stroke="' + N + '" stroke-width="9"/><path d="M80 300V318M110 300V318M140 300V318M170 300V318M200 300V318M230 300V318M260 300V318M290 300V318M320 300V318" stroke="' + N + '" stroke-width="6"/>';
    }
  };
})();

window.Catalog = {
  getProduct: function (id) { return PRODUCTS.find(function (p) { return p.id === id; }); },
  getCategory: function (id) { return CATEGORIES.find(function (c) { return c.id === id; }); },
  byCategory: function (id) { return PRODUCTS.filter(function (p) { return p.category === id; }); },
  newest: function () { return ['CN006', 'TY008', 'LT006', 'BD007'].map(Catalog.getProduct); }, // 首頁「剛拆箱的新品」
  featured: function () { return PRODUCTS.filter(function (p) { return p.featured; }); },
  search: function (q) {
    q = (q || '').trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(function (p) {
      var c = Catalog.getCategory(p.category);
      return (p.name + ' ' + p.brand + ' ' + p.desc + ' ' + c.name).toLowerCase().indexOf(q) !== -1;
    });
  },
  /* 商品圖：本地產生的 SVG，不依賴外部圖片。給 variant 就用該規格的顏色 */
  image: function (p, variant) {
    var tint = (p.tints && p.tints[p.variants.indexOf(variant)]) || p.tint;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">' +
      '<rect width="400" height="400" fill="' + TILE_COLOR + '"/>' + ART[p.art](tint) + '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
};
