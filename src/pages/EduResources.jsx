
// ---------------- Videos Section Component ----------------
const videos = [
  {
    title: "Meditation",
    thumbnail: "https://img.youtube.com/vi/4pLUleLdwY4/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=4pLUleLdwY4",
  },
  {
    title: "Stress relief",
    thumbnail: "https://img.youtube.com/vi/Uiu4y9P-ypU/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=Uiu4y9P-ypU",
  },
  {
    title: "Calming activities",
    thumbnail: "https://img.youtube.com/vi/JAyZbZIBp_4/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=JAyZbZIBp_4",
  },
];

const EduResources = () => {
  return (
    <section className="w-full px-4 py-12 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-semibold mb-6">Wellness Videos</h2>
      <p className="text-slate-600 mb-8">
        Explore easy-to-follow videos to build resilience and manage stress
        at your own pace.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {videos.map((video, index) => (
          <a
            key={index}
            href={video.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block border rounded-lg shadow-lg hover:shadow-xl transition p-4 bg-white"
          >
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-medium text-indigo-600">{video.title}</h3>
          </a>
        ))}
      </div>
    </section>
  );
};

export default EduResources;