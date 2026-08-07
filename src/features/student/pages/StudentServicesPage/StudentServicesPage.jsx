import React, { useState } from 'react';
import {
  CreditCard, CalendarDays, Bus, Headphones, CheckCircle2, ChevronDown, ChevronUp,
  Search, LifeBuoy, Clock, MapPin, BadgeDollarSign,
} from 'lucide-react';

import { studentDashboardData } from '../../data/studentDashboardData';
import { formatDateUTC } from '../../../../utils/dateTime';

import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

import styles from './StudentServicesPage.module.css';

const feeItems = [
  { id: 'f-1', label: 'Tuition Fee (Term 1)', amount: 2400, due: 'Sep 15, 2026', status: 'paid' },
  { id: 'f-2', label: 'Activity Fee', amount: 250, due: 'Oct 1, 2026', status: 'pending' },
  { id: 'f-3', label: 'Transport Fee', amount: 350, due: 'Oct 1, 2026', status: 'pending' },
];

const exams = [
  { id: 'e-1', subject: 'Mathematics', date: 'Oct 12, 2026', time: '9:00 AM - 11:00 AM', room: 'Hall A' },
  { id: 'e-2', subject: 'English', date: 'Oct 14, 2026', time: '9:00 AM - 11:00 AM', room: 'Hall B' },
  { id: 'e-3', subject: 'Physics', date: 'Oct 16, 2026', time: '1:00 PM - 3:00 PM', room: 'Lab 1' },
  { id: 'e-4', subject: 'Chemistry', date: 'Oct 18, 2026', time: '9:00 AM - 11:00 AM', room: 'Lab 2' },
];

const routes = [
  { id: 'r-1', name: 'Route 1 - North Campus', bus: 'Bus 12', stops: 'Downtown, Market, School', status: 'On time' },
  { id: 'r-2', name: 'Route 2 - South Suburb', bus: 'Bus 7', stops: 'Mall, Stadium, School', status: 'On time' },
  { id: 'r-3', name: 'Route 3 - East Side', bus: 'Bus 19', stops: 'Airport Rd, Park, School', status: 'Running late' },
];

const faqs = [
  { id: 'q-1', q: 'How do I reset my password?', a: 'Open Settings, go to Change Password, enter your current password and set a new one.' },
  { id: 'q-2', q: 'Where can I find my grades?', a: 'Navigate to Academic Records from the sidebar to view your grades and report cards.' },
  { id: 'q-3', q: 'How do I borrow a book from the library?', a: 'Open the Library page, pick a book, and click the Borrow button. Return it within 14 days.' },
];

const serviceMeta = {
  'fee-payment': { title: 'Fee Payment', icon: CreditCard, desc: 'View your outstanding fees and make payments.' },
  'exam-schedule': { title: 'Exam Schedule', icon: CalendarDays, desc: 'Upcoming examinations, dates, and rooms.' },
  transport: { title: 'Transport', icon: Bus, desc: 'Bus routes, stops, and live status.' },
  'help-desk': { title: 'Help Desk', icon: Headphones, desc: 'Find answers or submit a support ticket.' },
};

const FeePayment = () => {
  const [fees, setFees] = useState(feeItems);
  const payFee = (id) =>
    setFees((prev) => prev.map((f) => (f.id === id ? { ...f, status: 'paid' } : f)));
  const total = fees.filter((f) => f.status === 'pending').reduce((s, f) => s + f.amount, 0);
  return (
    <div>
      <div className={styles.summaryCard}>
        <BadgeDollarSign size={20} className={styles.summaryIcon} />
        <div>
          <span className={styles.summaryValue}>${total.toLocaleString()}</span>
          <span className={styles.summaryLabel}>Outstanding Balance</span>
        </div>
      </div>
      <div className={styles.list}>
        {fees.map((fee) => (
          <div key={fee.id} className={styles.row}>
            <div className={styles.rowInfo}>
              <span className={styles.rowTitle}>{fee.label}</span>
              <span className={styles.rowSub}>Due {fee.due}</span>
            </div>
            <span className={styles.amount}>${fee.amount.toLocaleString()}</span>
            {fee.status === 'paid' ? (
              <span className={styles.paidBadge}><CheckCircle2 size={13} /> Paid</span>
            ) : (
              <button className={styles.actionBtn} onClick={() => payFee(fee.id)}>Pay Now</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const ExamSchedule = () => (
  <div className={styles.list}>
    {exams.map((exam) => (
      <div key={exam.id} className={styles.row}>
        <div className={styles.rowInfo}>
          <span className={styles.rowTitle}>{exam.subject}</span>
          <span className={styles.rowSub}><Clock size={12} /> {exam.time}</span>
        </div>
        <span className={styles.dateBadge}>{exam.date}</span>
        <span className={styles.roomBadge}><MapPin size={12} /> {exam.room}</span>
      </div>
    ))}
  </div>
);

const Transport = () => {
  const [routeStatus, setRouteStatus] = useState(routes);
  const trackBus = (id) =>
    setRouteStatus((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: r.status === 'On time' ? 'Arriving in 5 min' : 'On time' } : r,
      ),
    );
  return (
    <div className={styles.list}>
      {routeStatus.map((route) => (
        <div key={route.id} className={styles.row}>
          <div className={styles.rowInfo}>
            <span className={styles.rowTitle}>{route.name} • {route.bus}</span>
            <span className={styles.rowSub}>Stops: {route.stops}</span>
          </div>
          <span className={route.status === 'On time' ? styles.onTimeBadge : styles.lateBadge}>{route.status}</span>
          <button className={styles.actionBtn} onClick={() => trackBus(route.id)}>Track Bus</button>
        </div>
      ))}
    </div>
  );
};

const HelpDesk = () => {
  const [open, setOpen] = useState(null);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [tickets, setTickets] = useState([]);

  const submitTicket = (e) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    setTickets((prev) => [
      ...prev,
      { id: Date.now(), subject: subject.trim(), message: message.trim(), date: formatDateUTC() },
    ]);
    setSubject('');
    setMessage('');
  };

  return (
    <div>
      <div className={styles.list}>
        {faqs.map((faq) => (
          <div key={faq.id} className={styles.faqRow}>
            <button className={styles.faqQuestion} onClick={() => setOpen(open === faq.id ? null : faq.id)}>
              <span>{faq.q}</span>
              {open === faq.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            {open === faq.id && <p className={styles.faqAnswer}>{faq.a}</p>}
          </div>
        ))}
      </div>

      {tickets.length > 0 && (
        <div className={styles.ticketBox}>
          <h4>My Support Tickets</h4>
          {tickets.map((t) => (
            <div key={t.id} className={styles.ticketRow}>
              <div>
                <strong>{t.subject}</strong>
                <span>{t.message}</span>
              </div>
              <span className={styles.ticketDate}>{t.date}</span>
            </div>
          ))}
        </div>
      )}

      <form className={styles.ticketForm} onSubmit={submitTicket}>
        <h4>Submit a Support Ticket</h4>
        <input
          className={styles.input}
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
        <textarea
          className={styles.textarea}
          placeholder="Describe your issue..."
          rows="3"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit" className={styles.actionBtn}><LifeBuoy size={14} /> Submit Ticket</button>
      </form>
    </div>
  );
};

const serviceViews = {
  'fee-payment': FeePayment,
  'exam-schedule': ExamSchedule,
  transport: Transport,
  'help-desk': HelpDesk,
};

export const StudentServicesPage = ({ service }) => {
  const meta = serviceMeta[service] || serviceMeta['help-desk'];
  const Icon = meta.icon;
  const View = serviceViews[service] || HelpDesk;

  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          <div className={styles.headerTitle}>
            <div className={styles.titleRow}>
              <div className={styles.titleIcon}><Icon size={22} /></div>
              <div>
                <h2>{meta.title}</h2>
                <p>{meta.desc}</p>
              </div>
            </div>
          </div>
          <View />
        </main>
      </div>
    </div>
  );
};

export default StudentServicesPage;
