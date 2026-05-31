import pizza1 from "../assets/pizza1.jpg";
import burger2 from "../assets/burger2.jpg";
import pasta3 from "../assets/pasta3.jpg";
import steak from "../assets/steak.jpg";
import salad1 from "../assets/salad1.jpg";
import dessert from "../assets/dessert.jpg";

function Gallery() {
  const images = [
  pizza1,
  burger2,
  pasta3,
  steak,
  salad1,
  dessert,
];

  return (
    <section id="gallery" className="px-8 py-20">
      <h2 className="text-4xl font-bold text-center mb-12">
        Food Gallery
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {images.map((image, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-zinc-800"
          >
            <img
              src={image}
              alt="Food"
              className="w-full h-64 object-cover hover:scale-110 transition duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;