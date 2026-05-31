import pizza from "../assets/pizza.jpg";
import burger from "../assets/burger.jpg";
import pasta from "../assets/pasta.jpg";
import salad from "../assets/salad.jpg";

function Menu() {
  const items = [
    {
      name: "Margherita Pizza",
      price: "$12",
      image: pizza,
    },
    {
      name: "Cheese Burger",
      price: "$10",
      image: burger,
    },
    {
      name: "Pasta Alfredo",
      price: "$14",
      image: pasta,
    },
    {
      name: "Fresh Salad",
      price: "$8",
      image: salad,
    },
  ];

  return (
    <section id="menu" className="px-8 py-20">
      <h2 className="text-4xl font-bold text-center mb-12">
        Our Menu
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((item, index) => (
          <div
            key={index}
           className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:scale-105 hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] transition duration-300"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-56 object-cover"
            />

            <div className="p-5">
              <h3 className="text-xl font-semibold mb-3">
                {item.name}
              </h3>

              <p className="text-orange-500 font-bold text-lg">
                {item.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;