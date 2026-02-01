import './Rooms.css';

export default function Rooms() {
  const rooms = [
    {
      id: 1,
      name: 'Deluxe Green Room',
      description: 'Spacious room with stunning garden views and modern amenities.',
      price: '$150/night',
      image: './public/r1.jpg',
    },
    {
      id: 2,
      name: 'Premium Nature Suite',
      description: 'Luxurious suite featuring a private balcony overlooking the forest.',
      price: '$250/night',
      image: './public/r2.jpg',
    },
    {
      id: 3,
      name: 'Eco Luxury Villa',
      description: 'Exclusive villa with hot tub and direct access to nature trails.',
      price: '$400/night',
      image: './public/r3.jpg',
    }
  ];

  return (
    <section className="rooms-section">
      <div className="section-container">
        <h2 className="section-title">Our Rooms</h2>
        <p className="section-subtitle">Choose your perfect accommodation</p>
        
        <div className="rooms-grid">
          {rooms.map((room) => (
            <div key={room.id} className="room-card">
              <div className="room-image" style={{ 
                   backgroundImage: `url('${room.image}')`,
                   backgroundSize: 'cover',
                   backgroundPosition: 'center' }}></div>
              <div className="room-content">
                <h3>{room.name}</h3>
                <p>{room.description}</p>
                <div className="room-footer">
                  <span className="room-price">{room.price}</span>
                  <button className="room-btn">Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
