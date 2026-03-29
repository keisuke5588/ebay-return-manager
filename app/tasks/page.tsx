"use client";

/**
 * タスク管理画面
 *
 * 倉庫スタッフからセラーへのアクション要求を管理する画面です。
 * 未対応タスクはピンク背景で強調表示されます。
 */

import { useState } from "react";
import {
  tasks as initialTasks,
  taskStatusLabels,
  taskConditionLabels,
  taskConditionColors,
  Task,
} from "@/lib/data/tasks";

export default function TasksPage() {
  // タスクの状態をローカルで管理（「確認済み」ボタンで更新可能）
  const [taskList, setTaskList] = useState<Task[]>(initialTasks);
  // キーワード検索
  const [keyword, setKeyword] = useState("");
  // 「対応中以外も表示」チェックボックス
  const [showAll, setShowAll] = useState(false);

  // 「確認済みにする」処理
  const markAsInProgress = (taskId: string) => {
    setTaskList((prev) =>
      prev.map((t) =>
        t.id === taskId && t.status === "pending"
          ? { ...t, status: "in_progress" }
          : t
      )
    );
  };

  // フィルタリング処理
  const filteredTasks = taskList.filter((task) => {
    // 「対応中以外も表示」がOFFの場合は pending と in_progress のみ表示
    if (!showAll && task.status === "completed") return false;

    // キーワード検索（BayPack管理番号）
    if (keyword && !task.baypackId.toLowerCase().includes(keyword.toLowerCase())) {
      return false;
    }

    return true;
  });

  // ステータス別件数
  const pendingCount = taskList.filter((t) => t.status === "pending").length;
  const inProgressCount = taskList.filter((t) => t.status === "in_progress").length;
  const completedCount = taskList.filter((t) => t.status === "completed").length;

  return (
    <div className="space-y-5">

      {/* ページタイトル */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">タスク管理</h1>
        <p className="text-sm text-slate-500 mt-1">倉庫スタッフからのアクション要求一覧</p>
      </div>

      {/* サマリーバッジ */}
      <div className="flex gap-3">
        <div className="flex items-center gap-2 bg-pink-50 border border-pink-200 px-4 py-2 rounded-lg">
          <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
          <span className="text-sm text-pink-700 font-medium">未対応 {pendingCount}件</span>
        </div>
        <div className="flex items-center gap-2 bg-yellow-50 border border-yellow-200 px-4 py-2 rounded-lg">
          <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
          <span className="text-sm text-yellow-700 font-medium">対応中 {inProgressCount}件</span>
        </div>
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 px-4 py-2 rounded-lg">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span className="text-sm text-green-700 font-medium">完了 {completedCount}件</span>
        </div>
      </div>

      {/* フィルターエリア */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <div className="flex flex-wrap gap-3 items-center">

          {/* BayPack管理番号で検索 */}
          <div className="relative flex-1 min-w-48">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="BayPack管理番号で検索（例：2026MAR-R0146）"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* 「対応中以外も表示」チェックボックス */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showAll}
              onChange={(e) => setShowAll(e.target.checked)}
              className="w-4 h-4 accent-indigo-600"
            />
            <span className="text-sm text-slate-600">完了済みも表示</span>
          </label>

          <span className="ml-auto text-sm text-slate-500">{filteredTasks.length} 件表示</span>
        </div>
      </div>

      {/* タスク一覧 */}
      <div className="space-y-3">
        {filteredTasks.map((task) => {
          const isPending = task.status === "pending";
          const isCompleted = task.status === "completed";

          return (
            <div
              key={task.id}
              className={`
                bg-white rounded-xl border shadow-sm p-5 transition-colors
                ${isPending ? "border-pink-200 bg-pink-50/30" : "border-slate-200"}
                ${isCompleted ? "opacity-60" : ""}
              `}
            >
              <div className="flex items-start gap-4">
                {/* 左：状態インジケーター */}
                <div className={`mt-0.5 w-3 h-3 rounded-full flex-shrink-0 ${
                  isPending ? "bg-pink-500" :
                  task.status === "in_progress" ? "bg-yellow-500" :
                  "bg-green-500"
                }`} />

                {/* 中央：タスク内容 */}
                <div className="flex-1 min-w-0">
                  {/* タスク内容テキスト */}
                  <p className={`text-sm font-medium leading-relaxed ${isPending ? "text-slate-800" : "text-slate-600"}`}>
                    {task.content}
                  </p>

                  {/* メタ情報 */}
                  <div className="flex flex-wrap items-center gap-3 mt-2.5">
                    {/* 管理番号 */}
                    <span className="text-xs font-mono text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                      {task.baypackId}
                    </span>

                    {/* 商品状態 */}
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${taskConditionColors[task.productCondition]}`}>
                      {taskConditionLabels[task.productCondition]}
                    </span>

                    {/* 担当スタッフ */}
                    <span className="text-xs text-slate-400">
                      担当：{task.staffName}
                    </span>

                    {/* 最終更新日時 */}
                    <span className="text-xs text-slate-400">{task.updatedAt}</span>
                  </div>
                </div>

                {/* 右：ステータスとアクション */}
                <div className="flex-shrink-0 flex flex-col items-end gap-2">
                  {/* ステータスバッジ */}
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    isPending ? "bg-pink-100 text-pink-700" :
                    task.status === "in_progress" ? "bg-yellow-100 text-yellow-700" :
                    "bg-green-100 text-green-700"
                  }`}>
                    {taskStatusLabels[task.status]}
                  </span>

                  {/* 確認済みにするリンク（pendingのタスクのみ表示） */}
                  {isPending && (
                    <button
                      onClick={() => markAsInProgress(task.id)}
                      className="text-xs text-indigo-600 hover:underline"
                    >
                      確認済みにする →
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {filteredTasks.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <svg className="w-12 h-12 mx-auto mb-3 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            <p className="text-sm">タスクが見つかりません</p>
          </div>
        )}
      </div>
    </div>
  );
}
