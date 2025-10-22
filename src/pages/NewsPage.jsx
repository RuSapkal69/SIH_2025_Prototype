import React from "react";

const newsItems = [
  {
    id: 1,
    title: "World Mental Health Day",
    description:
      "Join our awareness campaign with webinars and interactive workshops. Together, let’s break the stigma.",
    date: "Oct 10, 2025",
    img: "data:image/jpeg;base64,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",
  },
  {
    id: 2,
    title: "New Mobile App Launch",
    description:
      "Our app is now live! Track mood, access resources, and connect with peers instantly.",
    date: "Sept 2, 2025",
    img: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Community Meetups",
    description:
      "Weekly offline support group sessions now available in select cities. Safe spaces for real conversations.",
    date: "Aug 15, 2025",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function NewsPage() {
  return (
    <section className="py-16 px-6 bg-white">
      {/* Header */}
      <div className="relative max-w-5xl mx-auto mb-12 text-center">
        <div className="absolute inset-x-[-12px] top-[-34px] h-40 bg-orange-100 rounded-3xl -skew-y-3 z-0" />
        <h2 className="relative z-10 text-4xl font-extrabold text-slate-900 mb-3">
          News & Updates
        </h2>
        <p className="relative z-10 max-w-3xl mx-auto text-slate-600 text-base">
          Stay up to date with events, workshops, and resources.
        </p>
      </div>

      {/* Grid */}
      <div className="grid gap-7 max-w-5xl mx-auto sm:grid-cols-2 lg:grid-cols-3">
        {newsItems.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100 flex flex-col"
          >
            <div className="p-4 pb-0">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-56 object-cover rounded-xl"
              />
            </div>

            <div className="p-5 text-center flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm mb-4 flex-1">
                {item.description}
              </p>
              <span className="text-xs font-medium text-slate-500">
                {item.date}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
