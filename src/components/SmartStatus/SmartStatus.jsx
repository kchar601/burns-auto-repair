import { useState } from "react";
import { ChevronDownIcon } from "../Icons/Icons";
import styles from "./SmartStatus.module.css";

const parseTime = (timeStr) => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + minutes;
};

const isWithinRange = (now, start, end) => {
  return now >= start && now <= end;
};

const HOURS = {
  mechanics: {
    weekday: { open: "8:00", close: "17:00" },
    saturday: { open: "7:00", close: "12:00" },
    sunday: null,
  },
  gas: {
    weekday: { open: "7:00", close: "20:00" },
    saturday: { open: "7:00", close: "17:00" },
    sunday: { open: "8:00", close: "16:00" },
  },
};

const FULL_HOURS = [
  { days: "Mon – Fri", repair: "8:00am – 5:00pm", gas: "7:00am – 8:00pm" },
  { days: "Saturday", repair: "7:00am – 12:00pm", gas: "7:00am – 5:00pm" },
  { days: "Sunday", repair: "Closed", gas: "8:00am – 4:00pm" },
];

const formatTo12Hour = (timeStr) => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  const period = hours >= 12 ? "pm" : "am";
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, "0")}${period}`;
};

const getDayType = (day) => {
  if (day >= 1 && day <= 5) return "weekday";
  if (day === 6) return "saturday";
  return "sunday";
};

const getStatus = (schedule) => {
  const now = new Date();
  const minutesNow = now.getHours() * 60 + now.getMinutes();
  const dayType = getDayType(now.getDay());

  const today = schedule[dayType];
  if (!today) {
    return { open: false, message: "Closed today" };
  }

  const openTime = parseTime(today.open);
  const closeTime = parseTime(today.close);

  const open = isWithinRange(minutesNow, openTime, closeTime);

  if (dayType === "saturday" && !open) {
    return { open: false, message: "Closed until Monday" };
  }

  return {
    open,
    message: open
      ? `Open (closes ${formatTo12Hour(today.close)})`
      : `Closed (opens ${formatTo12Hour(today.open)})`,
  };
};

function StatusRow({ label, status }) {
  return (
    <div className={styles.row}>
      <span
        className={`${styles.dot} ${status.open ? styles.dotOpen : styles.dotClosed}`}
        aria-hidden="true"
      />
      <span className={styles.label}>{label}</span>
      <span className={styles.statusMessage}>{status.message}</span>
    </div>
  );
}

// `card` renders the larger boxed version used on the contact page, with the
// full hours always visible.
export default function SmartStatus({ card }) {
  const [showHours, setShowHours] = useState(false);

  const gasStatus = getStatus(HOURS.gas);
  const mechStatus = getStatus(HOURS.mechanics);
  const hoursVisible = card || showHours;

  return (
    <div className={`${styles.container} ${card ? styles.card : ""}`}>
      <StatusRow label="Auto Repair" status={mechStatus} />
      <StatusRow label="Gas & Pickup" status={gasStatus} />

      {!card && (
        <button
          type="button"
          onClick={() => setShowHours(!showHours)}
          className={`${styles.toggle} ${showHours ? styles.toggleOpen : ""}`}
          aria-expanded={showHours}
        >
          View Full Hours <ChevronDownIcon />
        </button>
      )}

      {hoursVisible && (
        <table className={styles.hours}>
          <thead>
            <tr>
              <th scope="col">
                <span className={styles.srOnly}>Day</span>
              </th>
              <th scope="col">Auto Repair</th>
              <th scope="col">Gas</th>
            </tr>
          </thead>
          <tbody>
            {FULL_HOURS.map((row) => (
              <tr key={row.days}>
                <th scope="row">{row.days}</th>
                <td>{row.repair}</td>
                <td>{row.gas}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
