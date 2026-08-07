import React, { useState } from 'react';

// Data
import { adminDashboardData } from '../../data/adminDashboardData';
import { useMessages, messagesStore } from '../../data/messagesStore';

// Shared Layout
import { AdminSidebar } from '../../components/AdminSidebar/AdminSidebar';
import { AdminHeader } from '../../components/AdminHeader/AdminHeader';

import { Search, Mail, MailOpen, Trash2, CheckCheck } from 'lucide-react';
import styles from './AdminMessagesPage.module.css';

export const AdminMessagesPage = () => {
  const messages = useMessages();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredMessages = messages.filter((m) => {
    const matchesSearch =
      m.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || m.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const unreadCount = messages.filter((m) => m.status === 'Unread').length;

  const handleToggleRead = (id) => {
    messagesStore.setMessages((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, status: m.status === 'Unread' ? 'Read' : 'Unread' }
          : m
      )
    );
  };

  const handleDeleteMessage = (id) => {
    messagesStore.setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  const handleMarkAllRead = () => {
    messagesStore.setMessages((prev) =>
      prev.map((m) => ({ ...m, status: 'Read' }))
    );
  };

  return (
    <div className={styles.pageLayout}>
      <AdminSidebar
        adminInfo={adminDashboardData.adminInfo}
        navItems={adminDashboardData.sidebarNav}
        activePath="/admin/messages"
      />

      <div className={styles.mainWrapper}>
        <AdminHeader adminInfo={adminDashboardData.adminInfo} />

        <main className={styles.content}>
          <div className={styles.headerRow}>
            <div>
              <h2>Contact Messages</h2>
              <p>Messages sent through the public contact page form.</p>
            </div>

            {unreadCount > 0 && (
              <button className={styles.markAllBtn} onClick={handleMarkAllRead}>
                <CheckCheck size={15} /> Mark all as read
              </button>
            )}
          </div>

          {/* Filters */}
          <div className={styles.filtersBar}>
            <div className={styles.searchBox}>
              <Search size={14} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search messages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Messages</option>
              <option value="Unread">Unread ({unreadCount})</option>
              <option value="Read">Read</option>
            </select>
          </div>

          {/* Message List */}
          <div className={styles.messageList}>
            {filteredMessages.length > 0 ? (
              filteredMessages.map((m) => (
                <article
                  key={m.id}
                  className={`${styles.messageCard} ${m.status === 'Unread' ? styles.unread : ''}`}
                >
                  <div className={styles.messageHeader}>
                    <div className={styles.senderInfo}>
                      <span className={styles.statusDot} title={m.status} />
                      <div>
                        <span className={styles.senderName}>{m.fullName}</span>
                        <span className={styles.senderEmail}>{m.email}</span>
                      </div>
                    </div>
                    <div className={styles.messageActions}>
                      <span className={styles.messageDate}>{m.date}</span>
                      <button
                        className={styles.iconBtn}
                        title={m.status === 'Unread' ? 'Mark as read' : 'Mark as unread'}
                        onClick={() => handleToggleRead(m.id)}
                      >
                        {m.status === 'Unread' ? <Mail size={15} /> : <MailOpen size={15} />}
                      </button>
                      <button
                        className={styles.iconBtn}
                        title="Delete"
                        onClick={() => handleDeleteMessage(m.id)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  <div className={styles.messageBody}>
                    <h3 className={styles.messageSubject}>{m.subject}</h3>
                    {m.phone && <p className={styles.messagePhone}>Phone: {m.phone}</p>}
                    <p className={styles.messageText}>{m.message}</p>
                  </div>
                </article>
              ))
            ) : (
              <div className={styles.emptyState}>
                {searchQuery || statusFilter !== 'All'
                  ? 'No messages match your search criteria.'
                  : 'No messages yet. Messages sent from the contact page will appear here.'}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
