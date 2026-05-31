function Testimonials() {
  const reviews = [
    {
      name: "John Smith",
      review:
        "Amazing food and excellent service. The atmosphere was wonderful and every dish was perfectly prepared.",
    },
    {
      name: "Sarah Johnson",
      review:
        "Beautiful restaurant with delicious meals. Highly recommended for family dinners and special occasions.",
    },
    {
      name: "Michael Brown",
      review:
        "One of the best dining experiences I've ever had. Great staff, fast service and outstanding food.",
    },
  ];

  return (
    <section className="px-8 py-20">
      <h2 className="text-4xl font-bold text-center mb-12">
        What Our Customers Say
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 hover:border-orange-500 hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] transition duration-300"
          >
            <div className="text-yellow-400 text-xl mb-3">
              ⭐⭐⭐⭐⭐
            </div>

            <h3 className="text-xl font-semibold mb-4">
              {review.name}
            </h3>

            <p className="text-gray-400 leading-7">
              {review.review}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;