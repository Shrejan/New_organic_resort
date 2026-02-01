import './Amenities.css';

export default function Amenities() {
  const amenities = [
    
    {
      id: 1,
      icon: '🧖',
      name: 'Spa',
      description: 'Rejuvenating wellness treatments and massages'
    },
    {
      id: 2,
      icon: '📶',
      name: 'Wi-Fi',
      description: 'High-speed internet throughout the resort'
    },
    {
      id: 3,
      icon: '🍽️',
      name: 'Restaurant',
      description: 'Organic farm-to-table dining experience'
    },
    {
      id: 4,
      icon: '🔥',
      name: 'Campfire',
      description: 'Evening gathering space under the stars'
    },
    {
      id: 5,
      icon: '🧘',
      name: 'Yoga Studio',
      description: 'Daily yoga and meditation sessions'
    }
  ];

  return (
    <section className="amenities-section">
      <div className="section-container">
        <h2 className="section-title">Our Amenities</h2>
        <p className="section-subtitle">Everything you need for a perfect stay</p>
        
        <div className="amenities-grid">
          {amenities.map((amenity) => (
            <div key={amenity.id} className="amenity-card">
              <div className="amenity-icon">{amenity.icon}</div>
              <h3>{amenity.name}</h3>
              <p>{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
