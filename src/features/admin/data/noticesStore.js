import { useSyncExternalStore } from 'react';
import { initialNoticeboardData } from './adminNoticeboardData';
import { formatDateUTC } from '../../../utils/dateTime';

const STORAGE_KEY = 'admin-notices';

let notices = loadNotices();
const listeners = new Set();

function loadNotices() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) return initialNoticeboardData;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : initialNoticeboardData;
  } catch (e) {
    return initialNoticeboardData;
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function persist(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch (e) {
    // ignore storage write errors
  }
  emit();
}

export const noticesStore = {
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return notices;
  },
  setNotices(updater) {
    notices = typeof updater === 'function' ? updater(notices) : updater;
    persist(notices);
  },
  markAnnouncementRead(id, role) {
    notices = notices.map((n) => {
      if (n.id !== id) return n;
      const readBy = Array.isArray(n.readBy) ? n.readBy : [];
      if (readBy.includes(role)) return n;
      return { ...n, readBy: [...readBy, role] };
    });
    persist(notices);
  },
  markAllAnnouncementsRead(role) {
    notices = notices.map((n) => {
      if (role === 'admin') {
        const readBy = Array.isArray(n.readBy) ? n.readBy : [];
        if (readBy.includes(role)) return n;
        return { ...n, readBy: [...readBy, role] };
      }
      if (!isApprovedNotice(n) || !noticeTargetsRole(n, role)) return n;
      const readBy = Array.isArray(n.readBy) ? n.readBy : [];
      if (readBy.includes(role)) return n;
      return { ...n, readBy: [...readBy, role] };
    });
    persist(notices);
  }
};

export const useNotices = () =>
  useSyncExternalStore(noticesStore.subscribe, noticesStore.getSnapshot);

export const getPublicNotices = () =>
  notices.filter((n) => n.visibility === 'Public' && isApprovedNotice(n));

// An announcement only reaches students/teachers after the admin approves it.
export const isApprovedNotice = (notice) =>
  notice.status === 'Approved' || notice.status === 'Published';

export const noticeTargetsRole = (notice, role) => {
  const target = notice.targetAudience || 'Everyone';
  if (role === 'student') {
    return target === 'Everyone' || target === 'Students' || target === 'Both';
  }
  return target === 'Everyone' || target === 'Teachers' || target === 'Both';
};

function formatNoticeDate(value) {
  if (!value) return '';
  const parts = String(value).split('-');
  if (parts.length !== 3) return value;
  const date = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
  if (Number.isNaN(date.getTime())) return value;
  return formatDateUTC(date, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function inferNoticeType(notice) {
  const text = `${notice.title} ${notice.content}`.toLowerCase();
  if (/urgent|emergency|weather|alert|warning/.test(text)) return 'Emergency Notice';
  if (/exam|test|assessment|timetable|quiz|evaluation/.test(text)) return 'Exam Schedule';
  if (/class|grade|homework|project|assignment|lab|meeting|faculty/.test(text)) return 'Class Announcement';
  return 'School-wide';
}

function inferNoticePriority(notice) {
  const text = `${notice.title} ${notice.content}`.toLowerCase();
  if (/urgent|emergency/.test(text)) return 'Urgent';
  if (/mandatory|required|deadline|due|reminder|final/.test(text)) return 'High';
  return 'Normal';
}

export const toAnnouncementCardShape = (notice, read = false) => {
  const content = notice.content || '';
  return {
    id: notice.id,
    title: notice.title,
    type: inferNoticeType(notice),
    priority: inferNoticePriority(notice),
    date: formatNoticeDate(notice.date),
    time: notice.time || '12:00 PM',
    author: notice.publishedBy || notice.author || 'Administrator',
    shortSummary:
      content.length > 150 ? `${content.slice(0, 150).trimEnd()}…` : content,
    content,
    isPinned: Boolean(notice.isPinned),
    read: Boolean(read),
    attachments: Array.isArray(notice.attachments) ? notice.attachments : [],
    visibility: notice.visibility,
    targetAudience: notice.targetAudience,
    status: notice.status,
  };
};

export const useRoleAnnouncements = (role) => {
  const all = useNotices();
  const announcements = all
    .filter((n) => isApprovedNotice(n) && noticeTargetsRole(n, role))
    .map((n) => toAnnouncementCardShape(n, (n.readBy || []).includes(role)));
  const unreadCount = announcements.filter((a) => !a.read).length;
  return { announcements, unreadCount };
};

export const useAdminAnnouncements = () => {
  const all = useNotices();
  const announcements = all.map((n) => ({
    ...n,
    read: (n.readBy || []).includes('admin'),
  }));
  const unreadCount = announcements.filter((a) => !a.read).length;
  return { announcements, unreadCount };
};
