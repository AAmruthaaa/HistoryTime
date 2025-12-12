import React from "react";
import events from "../data/events";
import EventCard from "./EventCard";
import "./styles.css";

export default function Timeline() {
  return (
    <div className="timeline-container">
      {events.map(category => (
        <div key={category.category}>
          <h1 className="category-title">{category.category}</h1>

          <div className="events-grid">
            {category.items.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
