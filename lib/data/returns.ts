/**
 * 返送依頼のダミーデータ
 *
 * eBayで発生した返品リクエストの一覧データです。
 * 実際の業務データに近いリアルな内容を用意しています。
 */

export type ReturnStatus =
  | "pending"       // 対応待ち
  | "label_issued"  // ラベル発行済み
  | "us_requested"  // US返送依頼済み
  | "in_transit"    // 輸送中
  | "arrived"       // 到着済み
  | "expired";      // 期限切れ

export interface ReturnItem {
  id: string;
  /** BayPack内部管理番号 */
  baypackId: string;
  /** 商品画像URL（プレースホルダー） */
  imageUrl: string;
  /** 商品名 */
  productName: string;
  /** eBayアカウント名 */
  ebayAccount: string;
  /** バイヤーの国（ISO 3166-1 alpha-2コード） */
  buyerCountry: string;
  /** バイヤー国の国旗絵文字 */
  buyerCountryFlag: string;
  /** バイヤー名（eBay ID） */
  buyerName: string;
  /** eBay Order番号 */
  orderNo: string;
  /** eBayリターンID */
  returnId: string;
  /** リクエスト日 */
  requestDate: string;
  /** 対応期限 */
  deadline: string;
  /** 状態 */
  status: ReturnStatus;
  /** USバイヤーかどうか */
  isUsBuyer: boolean;
  /** 同梱返品かどうか */
  isBundled: boolean;
  /** eBay以外の商品かどうか */
  isNonEbay: boolean;
}

export const returnItems: ReturnItem[] = [
  {
    id: "r001",
    baypackId: "2026MAR-R0146",
    imageUrl: "/placeholder-product.png",
    productName: "Sony WH-1000XM5 ワイヤレスノイズキャンセリングヘッドホン",
    ebayAccount: "jp_seller_yamada",
    buyerCountry: "US",
    buyerCountryFlag: "🇺🇸",
    buyerName: "john_smith_99",
    orderNo: "12-09876-54321",
    returnId: "RT-5523891",
    requestDate: "2026-03-20",
    deadline: "2026-03-28",
    status: "expired",
    isUsBuyer: true,
    isBundled: false,
    isNonEbay: false,
  },
  {
    id: "r002",
    baypackId: "2026MAR-R0147",
    imageUrl: "/placeholder-product.png",
    productName: "Nintendo Switch Joy-Con コントローラー（ネオンブルー/ネオンレッド）",
    ebayAccount: "jp_seller_tanaka",
    buyerCountry: "CA",
    buyerCountryFlag: "🇨🇦",
    buyerName: "maple_buyer_2024",
    orderNo: "12-11223-44556",
    returnId: "RT-5524102",
    requestDate: "2026-03-22",
    deadline: "2026-03-31",
    status: "pending",
    isUsBuyer: false,
    isBundled: false,
    isNonEbay: false,
  },
  {
    id: "r003",
    baypackId: "2026MAR-R0148",
    imageUrl: "/placeholder-product.png",
    productName: "Canon EF 50mm f/1.8 STM 単焦点レンズ",
    ebayAccount: "jp_seller_yamada",
    buyerCountry: "GB",
    buyerCountryFlag: "🇬🇧",
    buyerName: "london_photo_fan",
    orderNo: "12-33445-66778",
    returnId: "RT-5524398",
    requestDate: "2026-03-24",
    deadline: "2026-04-02",
    status: "label_issued",
    isUsBuyer: false,
    isBundled: false,
    isNonEbay: false,
  },
  {
    id: "r004",
    baypackId: "2026MAR-R0149",
    imageUrl: "/placeholder-product.png",
    productName: "Apple AirPods Pro（第2世代）MagSafe充電ケース付き",
    ebayAccount: "jp_seller_suzuki",
    buyerCountry: "US",
    buyerCountryFlag: "🇺🇸",
    buyerName: "apple_fan_bob",
    orderNo: "12-55667-88990",
    returnId: "RT-5524601",
    requestDate: "2026-03-25",
    deadline: "2026-04-02",
    status: "us_requested",
    isUsBuyer: true,
    isBundled: true,
    isNonEbay: false,
  },
  {
    id: "r005",
    baypackId: "2026MAR-R0150",
    imageUrl: "/placeholder-product.png",
    productName: "Panasonic LUMIX G100 ミラーレス一眼カメラ",
    ebayAccount: "jp_seller_tanaka",
    buyerCountry: "AU",
    buyerCountryFlag: "🇦🇺",
    buyerName: "aussie_camera_lover",
    orderNo: "12-77889-00112",
    returnId: "RT-5524812",
    requestDate: "2026-03-26",
    deadline: "2026-04-03",
    status: "pending",
    isUsBuyer: false,
    isBundled: false,
    isNonEbay: false,
  },
  {
    id: "r006",
    baypackId: "2026MAR-R0151",
    imageUrl: "/placeholder-product.png",
    productName: "Seiko SARB033 メカニカル腕時計 自動巻き",
    ebayAccount: "jp_seller_yamada",
    buyerCountry: "DE",
    buyerCountryFlag: "🇩🇪",
    buyerName: "berlin_watch_collector",
    orderNo: "12-99001-22334",
    returnId: "RT-5525011",
    requestDate: "2026-03-27",
    deadline: "2026-04-04",
    status: "pending",
    isUsBuyer: false,
    isBundled: false,
    isNonEbay: true,
  },
  {
    id: "r007",
    baypackId: "2026MAR-R0152",
    imageUrl: "/placeholder-product.png",
    productName: "Shure SM7B ダイナミックマイク",
    ebayAccount: "jp_seller_suzuki",
    buyerCountry: "US",
    buyerCountryFlag: "🇺🇸",
    buyerName: "podcaster_mike_us",
    orderNo: "12-11334-55678",
    returnId: "RT-5525203",
    requestDate: "2026-03-28",
    deadline: "2026-04-05",
    status: "pending",
    isUsBuyer: true,
    isBundled: false,
    isNonEbay: false,
  },
  {
    id: "r008",
    baypackId: "2026MAR-R0153",
    imageUrl: "/placeholder-product.png",
    productName: "Levi's 501 オリジナルジーンズ W32 L30",
    ebayAccount: "jp_seller_tanaka",
    buyerCountry: "FR",
    buyerCountryFlag: "🇫🇷",
    buyerName: "paris_fashion_style",
    orderNo: "12-22445-66789",
    returnId: "RT-5525401",
    requestDate: "2026-03-29",
    deadline: "2026-04-06",
    status: "in_transit",
    isUsBuyer: false,
    isBundled: true,
    isNonEbay: false,
  },
];

// ステータスの表示名マッピング
export const returnStatusLabels: Record<ReturnStatus, string> = {
  pending: "対応待ち",
  label_issued: "ラベル発行済み",
  us_requested: "US返送依頼済み",
  in_transit: "輸送中",
  arrived: "到着済み",
  expired: "期限切れ",
};

// ステータスの色マッピング（Tailwind CSSクラス）
export const returnStatusColors: Record<ReturnStatus, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  label_issued: "bg-blue-100 text-blue-800",
  us_requested: "bg-indigo-100 text-indigo-800",
  in_transit: "bg-purple-100 text-purple-800",
  arrived: "bg-green-100 text-green-800",
  expired: "bg-red-100 text-red-800",
};
