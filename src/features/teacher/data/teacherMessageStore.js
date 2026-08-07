import { useSyncExternalStore } from "react";
import { initialThreads } from "../components/Messages/MessagesData";
import { formatDateUTC } from "../../../utils/dateTime";

let threads = initialThreads.map((t) => ({
  ...t,
  isUnread: Boolean(t.isUnread),
  messages: t.messages.map((m) => ({ ...m })),
}));

const listeners = new Set();

let pendingThreadId = null;

function emit() {
  for (const listener of listeners) listener();
}

export const teacherMessageStore = {
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return threads;
  },
  getUnreadCount() {
    return threads.filter((t) => t.isUnread).length;
  },
  getPendingThreadId() {
    return pendingThreadId;
  },
  clearPendingThread() {
    pendingThreadId = null;
  },
  openThreadWithStudent(student) {
    let existing = threads.find((t) => t.senderName === student.name);
    if (!existing) {
      const newThread = {
        id: `tm-${Date.now()}`,
        senderName: student.name,
        senderRole: student.className || "Student",
        avatar: student.avatar,
        category: "Teacher Message",
        subject: `Conversation with ${student.name}`,
        timestamp: "Just now",
        date: formatDateUTC(),
        isUnread: false,
        replyAllowed: true,
        disabledReplyReason: "",
        messages: [
          {
            id: `m-${Date.now()}-1`,
            sender: student.name,
            time: "Just now",
            text: `Hi! I'm ${student.name} from ${student.className}.`,
          },
        ],
      };
      threads = [...threads, newThread];
      existing = newThread;
    }
    threads = threads.map((t) =>
      t.id === existing.id ? { ...t, isUnread: false } : t,
    );
    pendingThreadId = existing.id;
    emit();
  },
  markThreadRead(id) {
    threads = threads.map((t) =>
      t.id === id ? { ...t, isUnread: false } : t,
    );
    emit();
  },
  markAllThreadsRead() {
    if (!threads.some((t) => t.isUnread)) return;
    threads = threads.map((t) =>
      t.isUnread ? { ...t, isUnread: false } : t,
    );
    emit();
  },
  sendReply(id, message) {
    threads = threads.map((t) =>
      t.id === id ? { ...t, messages: [...t.messages, message] } : t,
    );
    emit();
  },
};

export const useTeacherThreads = () =>
  useSyncExternalStore(teacherMessageStore.subscribe, teacherMessageStore.getSnapshot);
