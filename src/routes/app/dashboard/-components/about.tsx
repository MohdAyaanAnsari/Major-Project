

  import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";

export const About = () => {
   const cards = [
    {
      id: 1,
      img: "/family-image.jpg",
      title: "I saved daily and bought 24K gold",
      time: "12 days ago",
    },
    {
      id: 2,
      img: "/car.webp",
      title: "Invested every month now I own a car!",
      time: "1 month ago",
    },
    {
      id: 3,
      img: "/saving.webp",
      title: "Started saving ₹100 daily — small steps matter!",
      time: "3 weeks ago",
    },
    {
      id: 4,
      img: "/car.webp",
      title: "Started saving ₹100 daily — small steps matter!",
      time: "3 weeks ago",
    },
    {
      id: 5,
      img: "/car.webp",
      title: "Started saving ₹100 daily — small steps matter!",
      time: "3 weeks ago",
    },
    {
      id: 6,
      img: "/saving.webp",
      title: "Started saving ₹100 daily — small steps matter!",
      time: "3 weeks ago",
    },
  ];

  return (
    <section className="p-4 text-white">
      <h2 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4 ml-2">
        User <span className="text-[#7128BB]">Success Stories</span>
      </h2>
      <Carousel>
        <CarouselContent className="flex -ml-2">
          {cards.map((card) => (
            <CarouselItem key={card.id} className="pl-2 basis-[75%] md:basis-1/4">
              <div className="bg-[#4B3774] rounded-[2rem] overflow-hidden border border-white/5 h-full group cursor-pointer">
                <div className="relative h-40 md:h-52 overflow-hidden">
                  <img src={card.img} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3A2A5E] via-transparent to-transparent opacity-60" />
                </div>
                <div className="p-4">
                  <h4 className="text-sm font-bold leading-tight line-clamp-2 mb-2 transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-tighter">{card.time}</p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
};