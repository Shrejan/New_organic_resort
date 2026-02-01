import HeroSlider from '../sections/HeroSlider';
import Rooms from '../sections/Rooms';
import Events from '../sections/Events';
import Amenities from '../sections/Amenities';

export default function Home() {
  return (
    <main>
      <HeroSlider />
      <Rooms />
      <Events />
      <Amenities />
    </main>
  );
}
