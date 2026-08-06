import { apiClient } from '../config/axios';
import { initialNoticeboardData } from '../features/admin/data/adminNoticeboardData';

const mapNoticeToActivity = (notice) => ({
  id: `act-${notice.id}`,
  user: notice.author || 'Administrator',
  action: `Published announcement: '${notice.title}'`,
  timestamp: notice.date,
  type: 'announcement',
});

const buildActivitiesFromNotices = (notices) =>
  [...notices]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)
    .map(mapNoticeToActivity);

export const getRecentActivities = async () => {
  try {
    const notices = await apiClient.get('/notices');
    return buildActivitiesFromNotices(notices);
  } catch {
    return buildActivitiesFromNotices(initialNoticeboardData);
  }
};
