import { useEffect, useRef, useState } from "react";
import { Bell, Mail } from "lucide-react";
import { Header } from "../../../../components/common/Header/Header";
import { useSidebar } from "../../../../context/SidebarContext";
import styles from "./TeacherHeader.module.css";
import { HeaderSearchDropdown } from "./HeaderSearchDropdown";
import { searchIndex } from "./TeacherHeaderSearchData";
import { searchItems, searchFields } from "../../../../utils/search";
import { HeaderNotificationsPanel } from "./HeaderNotifications";
import { HeaderMessagesPanel } from "./HeaderMessages";
import { useRoleAnnouncements, noticesStore } from "../../../admin/data/noticesStore";
import { useTeacherThreads, teacherMessageStore } from "../../data/teacherMessageStore";

export const TeacherHeader = ({ profile, setActiveTab, activeTab }) => {
  const containerRef = useRef(null);
  const { mobileOpen, toggleMobile } = useSidebar();
  const [openMenu, setOpenMenu] = useState(null);
  const [toast, setToast] = useState(null);

  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);

  const conversations = useTeacherThreads();
  const { announcements, unreadCount } = useRoleAnnouncements("teacher");
  const unreadMessageCount = conversations.filter((c) => c.isUnread).length;

  const showToast = (text) => {
    setToast(text);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = (menu) => {
    setOpenMenu((prev) => {
      const next = prev === menu ? null : menu;
      if (next === "notifications") {
        noticesStore.markAllAnnouncementsRead("teacher");
      }
      if (next === "messages") {
        teacherMessageStore.markAllThreadsRead();
      }
      return next;
    });
  };

  const closeMenu = () => setOpenMenu(null);

  const results = searchItems(
    searchIndex,
    query,
    (item) => searchFields(item.title, item.subtitle, item.category),
  );

  const selectResult = (item) => {
    setQuery("");
    closeMenu();
    if (item.student) {
      teacherMessageStore.openThreadWithStudent(item.student);
      setActiveTab("messages");
      showToast(`Opened conversation with ${item.student.name}`);
      return;
    }
    setActiveTab(item.tab);
    showToast(`Navigated to ${item.tab.replace(/^\w/, (c) => c.toUpperCase())}`);
  };

  const handleSearchKeyDown = (e) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlighted((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlighted((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      selectResult(results[highlighted]);
    } else if (e.key === "Escape") {
      setQuery("");
    }
  };

  const handleOpenChat = (id) => {
    teacherMessageStore.markThreadRead(id);
    closeMenu();
    setActiveTab("messages");
  };

  const search =
    activeTab === "dashboard"
      ? {
          placeholder: "Search students, classes, assignments...",
          value: query,
          onChange: (e) => {
            setQuery(e.target.value);
            setHighlighted(0);
            setOpenMenu("search");
          },
          onFocus: () => setOpenMenu("search"),
          onKeyDown: handleSearchKeyDown,
          onClear: () => setQuery(""),
          showDropdown: query.trim() !== "",
          dropdown: (
            <HeaderSearchDropdown
              query={query}
              results={results}
              highlighted={highlighted}
              onHighlight={setHighlighted}
              onSelect={selectResult}
            />
          ),
        }
      : null;

  const actions = [
    {
      key: "notifications",
      icon: <Bell size={18} />,
      label: "Notifications",
      count: unreadCount,
      open: openMenu === "notifications",
      onToggle: () => toggleMenu("notifications"),
      panel: (
        <HeaderNotificationsPanel
          announcements={announcements}
          unreadCount={unreadCount}
          onClose={closeMenu}
          onSelectTab={setActiveTab}
          onShowToast={showToast}
        />
      ),
    },
    {
      key: "messages",
      icon: <Mail size={18} />,
      label: "Messages",
      count: unreadMessageCount,
      open: openMenu === "messages",
      onToggle: () => toggleMenu("messages"),
      panel: (
        <HeaderMessagesPanel
          conversations={conversations}
          unreadMessageCount={unreadMessageCount}
          onOpenChat={handleOpenChat}
          onClose={closeMenu}
          onSelectTab={setActiveTab}
        />
      ),
    },
  ];

  return (
    <>
      <Header
        containerRef={containerRef}
        search={search}
        actions={actions}
        menuToggle={{ open: mobileOpen, onToggle: toggleMobile }}
        profile={{
          name: profile.name,
          role: profile.role,
          avatar: profile.avatar,
          onClick: () => {
            setOpenMenu(null);
            setActiveTab("profile");
          },
        }}
      />
      {toast && <div className={styles.toast}>{toast}</div>}
    </>
  );
};

export default TeacherHeader;
