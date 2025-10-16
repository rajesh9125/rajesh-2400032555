import React, { useState } from 'react';
import './CalendarEvents.css'; // For styling

// Sample event data
const events = [
  { date: '2025-10-16', title: 'Meeting', description: 'Team meeting at 10 AM' },
  { date: '2025-10-18', title: 'Birthday', description: 'John\'s Birthday Party' },
  { date: '2025-10-18', title: 'Webinar', description: 'React Webinar' },
  { date: '2025-10-22', title: 'Deadline', description: 'Project deadline' },
];

function CalendarEvents() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // 0-indexed
  const [selectedDate, setSelectedDate] = useState(null);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay(); // Sunday = 0

  const handleDateClick = (day) => {
    const formattedDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setSelectedDate(formattedDate);
  };

  const renderCalendar = () => {
    const calendarDays = [];

    // Fill empty days before first day
    for (let i = 0; i < firstDay; i++) {
      calendarDays.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Fill actual days
    for (let day = 1; day <= daysInMonth; day++) {
      const formatted = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isSelected = selectedDate === formatted;
      calendarDays.push(
        <div
          key={day}
          className={`calendar-day ${isSelected ? 'selected' : ''}`}
          onClick={() => handleDateClick(day)}
        >
          {day}
        </div>
      );
    }

    return calendarDays;
  };

  const filteredEvents = events.filter(event => event.date === selectedDate);

  return (
    <div className="calendar-container">
      <h2>{today.toLocaleString('default', { month: 'long' })} {year}</h2>
      <div className="calendar-grid">
        {renderCalendar()}
      </div>

      {selectedDate && (
        <div className="events-section">
          <h3>Events on {selectedDate}:</h3>
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event, index) => (
              <div key={index} className="event-card">
                <strong>{event.title}</strong>
                <p>{event.description}</p>
              </div>
            ))
          ) : (
            <p>No events for this date.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default CalendarEvents;
