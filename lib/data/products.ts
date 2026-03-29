/**
 * US商品管理のダミーデータ
 *
 * アメリカの倉庫に到着・保管されている商品の一覧データです。
 */

export type ProductStatus =
  | "return_in_progress"  // 返品進行中
  | "in_storage"          // 保管中
  | "shipping_in_progress" // 発送進行中
  | "completed"           // 完了
  | "cancelled"           // キャンセル済み
  | "inquiry";            // 問い合わせ

export interface Product {
  id: string;
  /** BayPack管理番号 */
  baypackId: string;
  /** 商品画像URL */
  imageUrl: string;
  /** 商品名 */
  productName: string;
  /** セラーSKU */
  sellerSku: string;
  /** eBayアカウント名 */
  ebayAccount: string;
  /** 返送依頼日 */
  requestDate: string;
  /** 到着日 */
  arrivedDate: string;
  /** 保管開始日（保管期間の計算に使用） */
  storageStartDate: string;
  /** 現在の保管日数 */
  storageDays: number;
  /** 状態 */
  status: ProductStatus;
  /** 申告価格（USD） */
  declaredValue: number;
  /** コンディション */
  condition: string;
  /** 重量（kg） */
  weightKg: number;
  /** サイズ（cm） */
  sizesCm: { length: number; width: number; height: number };
}

export const products: Product[] = [
  {
    id: "p001",
    baypackId: "2026MAR-R0146",
    imageUrl: "/placeholder-product.png",
    productName: "Sony WH-1000XM5 ワイヤレスノイズキャンセリングヘッドホン",
    sellerSku: "SONY-WH1000XM5-BLK",
    ebayAccount: "jp_seller_yamada",
    requestDate: "2026-03-20",
    arrivedDate: "2026-03-25",
    storageStartDate: "2026-03-25",
    storageDays: 4,
    status: "in_storage",
    declaredValue: 285,
    condition: "良好",
    weightKg: 0.85,
    sizesCm: { length: 28, width: 20, height: 10 },
  },
  {
    id: "p002",
    baypackId: "2026MAR-R0141",
    imageUrl: "/placeholder-product.png",
    productName: "Nintendo Switch 本体 HAD-S-KAAAA (バッテリー強化版)",
    sellerSku: "NINTENDO-SWITCH-HAD",
    ebayAccount: "jp_seller_tanaka",
    requestDate: "2026-03-15",
    arrivedDate: "2026-03-20",
    storageStartDate: "2026-03-20",
    storageDays: 9,
    status: "in_storage",
    declaredValue: 220,
    condition: "使用感あり",
    weightKg: 1.2,
    sizesCm: { length: 25, width: 15, height: 8 },
  },
  {
    id: "p003",
    baypackId: "2026MAR-R0138",
    imageUrl: "/placeholder-product.png",
    productName: "Canon EOS R50 ミラーレスカメラ ボディのみ",
    sellerSku: "CANON-EOSR50-BLK",
    ebayAccount: "jp_seller_yamada",
    requestDate: "2026-03-12",
    arrivedDate: "2026-03-18",
    storageStartDate: "2026-03-18",
    storageDays: 11,
    status: "return_in_progress",
    declaredValue: 650,
    condition: "良好",
    weightKg: 1.5,
    sizesCm: { length: 20, width: 15, height: 12 },
  },
  {
    id: "p004",
    baypackId: "2026MAR-R0132",
    imageUrl: "/placeholder-product.png",
    productName: "Dyson V15 Detect コードレス掃除機",
    sellerSku: "DYSON-V15-DETECT",
    ebayAccount: "jp_seller_suzuki",
    requestDate: "2026-03-08",
    arrivedDate: "2026-03-15",
    storageStartDate: "2026-03-15",
    storageDays: 14,
    status: "shipping_in_progress",
    declaredValue: 580,
    condition: "傷あり",
    weightKg: 3.1,
    sizesCm: { length: 55, width: 25, height: 20 },
  },
  {
    id: "p005",
    baypackId: "2026FEB-R0119",
    imageUrl: "/placeholder-product.png",
    productName: "Apple MacBook Air M2 13インチ スペースグレイ",
    sellerSku: "APPLE-MBA-M2-SG-256",
    ebayAccount: "jp_seller_tanaka",
    requestDate: "2026-02-28",
    arrivedDate: "2026-03-06",
    storageStartDate: "2026-03-06",
    storageDays: 23,
    status: "in_storage",
    declaredValue: 1100,
    condition: "良好",
    weightKg: 1.8,
    sizesCm: { length: 32, width: 22, height: 5 },
  },
  {
    id: "p006",
    baypackId: "2026FEB-R0108",
    imageUrl: "/placeholder-product.png",
    productName: "Levi's 501 デニムジャケット Mサイズ",
    sellerSku: "LEVIS-501-JACKET-M",
    ebayAccount: "jp_seller_yamada",
    requestDate: "2026-02-20",
    arrivedDate: "2026-02-27",
    storageStartDate: "2026-02-27",
    storageDays: 30,
    status: "completed",
    declaredValue: 95,
    condition: "未使用に近い",
    weightKg: 0.6,
    sizesCm: { length: 35, width: 28, height: 4 },
  },
  {
    id: "p007",
    baypackId: "2026MAR-R0155",
    imageUrl: "/placeholder-product.png",
    productName: "Bose QuietComfort 45 ワイヤレスヘッドホン",
    sellerSku: "BOSE-QC45-WHT",
    ebayAccount: "jp_seller_suzuki",
    requestDate: "2026-03-28",
    arrivedDate: "2026-03-29",
    storageStartDate: "2026-03-29",
    storageDays: 0,
    status: "return_in_progress",
    declaredValue: 265,
    condition: "良好",
    weightKg: 0.7,
    sizesCm: { length: 22, width: 18, height: 9 },
  },
];

// ステータスの表示名マッピング
export const productStatusLabels: Record<ProductStatus, string> = {
  return_in_progress: "返品進行中",
  in_storage: "保管中",
  shipping_in_progress: "発送進行中",
  completed: "完了",
  cancelled: "キャンセル済み",
  inquiry: "問い合わせ",
};

// ステータスの色マッピング
export const productStatusColors: Record<ProductStatus, string> = {
  return_in_progress: "bg-yellow-100 text-yellow-800",
  in_storage: "bg-blue-100 text-blue-800",
  shipping_in_progress: "bg-purple-100 text-purple-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-slate-100 text-slate-600",
  inquiry: "bg-orange-100 text-orange-800",
};
