import React from "react";
import "./styles.css";

export default function EventCard({ event }) {
  return (
    <div className="event-card">
      <h2>{event.title}</h2>
      <p className="date">{event.date}</p>
      <p className="description">{event.description}</p>
    </div>
  );
}
