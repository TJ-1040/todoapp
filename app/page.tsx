"use client";

import { useState, useRef, useEffect } from "react";

type Task = {
  id: string;
  text: string;
  done: boolean;
  createdAt: Date;
};

type Filter = "all" | "active" | "done";

function CheckIcon({ done }: { done: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={2.5}
      stroke="currentColor"
      className={`w-4 h-4 transition-all duration-200 ${
        done ? "opacity-100" : "opacity-0"
      }`}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 12.75l6 6 9-13.5"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={1.8}
      stroke="currentColor"
      className="w-4 h-4"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
      />
    </svg>
  );
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [removingIds, setRemovingIds] = useState<Set<string>>(new Set());
  const inputRef = useRef<HTMLInputElement>(null);

  // LocalStorageから読み込み
  useEffect(() => {
    const saved = localStorage.getItem("todo-tasks");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setTasks(
          parsed.map((t: Task & { createdAt: string }) => ({
            ...t,
            createdAt: new Date(t.createdAt),
          }))
        );
      } catch {}
    }
  }, []);

  // LocalStorageに保存
  useEffect(() => {
    localStorage.setItem("todo-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    const text = inputValue.trim();
    if (!text) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      done: false,
      createdAt: new Date(),
    };
    setTasks((prev) => [newTask, ...prev]);
    setInputValue("");
    inputRef.current?.focus();
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const removeTask = (id: string) => {
    setRemovingIds((prev) => new Set(prev).add(id));
    setTimeout(() => {
      setTasks((prev) => prev.filter((t) => t.id !== id));
      setRemovingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 200);
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  const activeCount = tasks.filter((t) => !t.done).length;
  const doneCount = tasks.filter((t) => t.done).length;

  const filterLabels: { key: Filter; label: string }[] = [
    { key: "all", label: "すべて" },
    { key: "active", label: "未完了" },
    { key: "done", label: "完了済み" },
  ];

  return (
    <main className="min-h-screen flex items-start justify-center pt-16 pb-16 px-4">
      <div className="w-full max-w-lg">
        {/* ヘッダー */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-500 mb-4 shadow-lg">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth={2}
              stroke="white"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
            やること
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            {activeCount > 0
              ? `残り ${activeCount} 件`
              : tasks.length > 0
              ? "全部完了！お疲れさまでした 🎉"
              : "タスクを追加してみましょう"}
          </p>
        </div>

        {/* 入力フォーム */}
        <div className="flex gap-2 mb-6">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
            placeholder="新しいタスクを入力..."
            className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 placeholder-gray-300 shadow-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all duration-200"
          />
          <button
            onClick={addTask}
            disabled={!inputValue.trim()}
            className="rounded-xl bg-indigo-500 px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-indigo-600 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
          >
            追加
          </button>
        </div>

        {/* フィルター */}
        {tasks.length > 0 && (
          <div className="flex gap-1 mb-4 bg-white rounded-xl p-1 shadow-sm border border-gray-100">
            {filterLabels.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                  filter === key
                    ? "bg-indigo-500 text-white shadow-sm"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {label}
                {key === "active" && activeCount > 0 && (
                  <span className="ml-1 opacity-70">({activeCount})</span>
                )}
                {key === "done" && doneCount > 0 && (
                  <span className="ml-1 opacity-70">({doneCount})</span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* タスクリスト */}
        <div className="space-y-2">
          {filteredTasks.length === 0 && tasks.length > 0 ? (
            <div className="text-center py-12 text-gray-300 text-sm">
              {filter === "active" ? "未完了のタスクはありません" : "完了済みのタスクはありません"}
            </div>
          ) : null}

          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`group flex items-center gap-3 rounded-xl bg-white px-4 py-3.5 shadow-sm border transition-all duration-200 ${
                task.done
                  ? "border-gray-100 opacity-60"
                  : "border-gray-100 hover:border-indigo-100 hover:shadow-md"
              } ${removingIds.has(task.id) ? "task-exit" : "task-enter"}`}
            >
              {/* チェックボタン */}
              <button
                onClick={() => toggleTask(task.id)}
                aria-label={task.done ? "未完了に戻す" : "完了にする"}
                className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  task.done
                    ? "border-indigo-400 bg-indigo-500 text-white"
                    : "border-gray-200 hover:border-indigo-300 text-transparent hover:text-indigo-300"
                }`}
              >
                <CheckIcon done={task.done} />
              </button>

              {/* タスクテキスト */}
              <span
                className={`flex-1 text-sm leading-relaxed transition-all duration-200 ${
                  task.done
                    ? "line-through text-gray-400"
                    : "text-gray-700"
                }`}
              >
                {task.text}
              </span>

              {/* 削除ボタン */}
              <button
                onClick={() => removeTask(task.id)}
                aria-label="削除"
                className="flex-shrink-0 text-gray-200 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all duration-200 p-1 rounded-lg hover:bg-red-50"
              >
                <TrashIcon />
              </button>
            </div>
          ))}
        </div>

        {/* 完了済みをまとめて削除 */}
        {doneCount > 0 && (
          <div className="mt-4 text-center">
            <button
              onClick={() => {
                const doneIds = tasks.filter((t) => t.done).map((t) => t.id);
                doneIds.forEach((id) =>
                  setRemovingIds((prev) => new Set(prev).add(id))
                );
                setTimeout(() => {
                  setTasks((prev) => prev.filter((t) => !t.done));
                  setRemovingIds(new Set());
                }, 200);
              }}
              className="text-xs text-gray-300 hover:text-red-400 transition-colors duration-200"
            >
              完了済みを削除 ({doneCount}件)
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
