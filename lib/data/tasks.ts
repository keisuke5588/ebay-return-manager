/**
 * タスク管理のダミーデータ
 *
 * 倉庫スタッフからセラーへのアクション要求の一覧データです。
 */

export type TaskStatus =
  | "pending"     // 未対応（ピンク警告）
  | "in_progress" // 対応中
  | "completed";  // 完了

export type TaskProductCondition =
  | "good"       // 良好
  | "fair"       // 使用感あり
  | "poor"       // 傷・破損あり
  | "unknown";   // 不明

export interface Task {
  id: string;
  /** タスク内容 */
  content: string;
  /** BayPack管理番号 */
  baypackId: string;
  /** 商品状態 */
  productCondition: TaskProductCondition;
  /** ステータス */
  status: TaskStatus;
  /** 最終更新日時 */
  updatedAt: string;
  /** 担当スタッフ名 */
  staffName: string;
}

export const tasks: Task[] = [
  {
    id: "t001",
    content: "商品のネジが1本欠品しています。このまま保管してよいでしょうか？",
    baypackId: "2026MAR-R0146",
    productCondition: "fair",
    status: "pending",
    updatedAt: "2026-03-29 10:30",
    staffName: "Mike Johnson",
  },
  {
    id: "t002",
    content: "外箱に大きな凹みがあります。写真を撮影しました。発送前に確認をお願いします。",
    baypackId: "2026MAR-R0141",
    productCondition: "poor",
    status: "pending",
    updatedAt: "2026-03-29 09:15",
    staffName: "Sarah Williams",
  },
  {
    id: "t003",
    content: "付属品（充電ケーブル）がありません。別途調達が必要か確認をお願いします。",
    baypackId: "2026MAR-R0138",
    productCondition: "good",
    status: "pending",
    updatedAt: "2026-03-28 15:45",
    staffName: "Mike Johnson",
  },
  {
    id: "t004",
    content: "バイヤーからの返品物に別の商品（AirPodsケース）が混入していました。対応をご指示ください。",
    baypackId: "2026MAR-R0132",
    productCondition: "unknown",
    status: "in_progress",
    updatedAt: "2026-03-27 14:20",
    staffName: "David Brown",
  },
  {
    id: "t005",
    content: "商品のシリアルナンバーを確認したところ、申告と異なるものが届いています。確認をお願いします。",
    baypackId: "2026FEB-R0119",
    productCondition: "good",
    status: "in_progress",
    updatedAt: "2026-03-26 11:00",
    staffName: "Sarah Williams",
  },
  {
    id: "t006",
    content: "液漏れの跡が確認されました。写真と動画を記録しています。",
    baypackId: "2026FEB-R0108",
    productCondition: "poor",
    status: "completed",
    updatedAt: "2026-03-25 09:30",
    staffName: "Mike Johnson",
  },
  {
    id: "t007",
    content: "検品の結果、動作確認OKです。保管作業に進んでよいでしょうか？",
    baypackId: "2026MAR-R0155",
    productCondition: "good",
    status: "pending",
    updatedAt: "2026-03-29 14:00",
    staffName: "David Brown",
  },
];

// ステータスの表示名
export const taskStatusLabels: Record<TaskStatus, string> = {
  pending: "未対応",
  in_progress: "対応中",
  completed: "完了",
};

// 商品状態の表示名
export const taskConditionLabels: Record<TaskProductCondition, string> = {
  good: "良好",
  fair: "使用感あり",
  poor: "傷・破損あり",
  unknown: "不明",
};

// 商品状態の色
export const taskConditionColors: Record<TaskProductCondition, string> = {
  good: "bg-green-100 text-green-800",
  fair: "bg-yellow-100 text-yellow-800",
  poor: "bg-red-100 text-red-800",
  unknown: "bg-slate-100 text-slate-600",
};
