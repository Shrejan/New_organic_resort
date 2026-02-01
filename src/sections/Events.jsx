import './Events.css';

export default function Events() {
  const events = [
    {
      id: 1,
      title: 'Weddings',
      description: 'Celebrate your special day surrounded by nature. We offer customizable packages for your dream wedding.',
      bgColor: '#d4a8c8'
    },
    {
      id: 2,
      title: 'Corporate Events',
      description: 'Host your business gatherings in our state-of-the-art facilities amidst a serene environment.',
      bgColor: '#c8b8d4'
    },
    {
      id: 3,
      title: 'Private Parties',
      description: 'Create unforgettable memories with family and friends in our exclusive event spaces.',
      bgColor: '#d4b8c8'
    }
  ];

  return (
    <section className="events-section">
      <div className="section-container">
        <h2 className="section-title">Special Events</h2>
        <p className="section-subtitle">Make your moments memorable</p>
        
        <div className="events-grid">
          {events.map((event) => (
            <div
              key={event.id}
              className="event-card"
              style={{ backgroundColor: event.bgColor }}
            >
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <button className="event-btn">Learn More</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
