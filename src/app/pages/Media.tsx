import { Play, Podcast, Video } from 'lucide-react';

export function Media() {
  const podcasts = [
    {
      title: 'Youth Voices: Episode 1',
      description: 'Exploring the creative journey with emerging artists',
      duration: '45 min',
    },
    {
      title: 'Behind the Scenes: Future Fest',
      description: 'An inside look at our flagship festival',
      duration: '32 min',
    },
    {
      title: 'Creative Careers: A Guide',
      description: 'Industry experts share insights on building creative careers',
      duration: '50 min',
    },
  ];

  const videos = [
    {
      title: 'Future Fest 2024 Highlights',
      description: 'Relive the best moments from this year\'s festival',
      views: '12K',
    },
    {
      title: 'Workshop Series: Music Production',
      description: 'Learn the basics of modern music production',
      views: '8.5K',
    },
    {
      title: 'Artist Spotlight: Local Talent',
      description: 'Featuring rising stars from our community',
      views: '15K',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 to-orange-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Video className="mx-auto mb-6" size={64} />
          <h1 className="text-5xl font-bold mb-6">Media</h1>
          <p className="text-xl text-gray-200">
            Watch, listen, and stay connected with our content
          </p>
        </div>
      </section>

      {/* Podcasts Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center mb-12">
            <Podcast className="text-purple-600 mr-4" size={40} />
            <h2 className="text-4xl font-bold text-gray-900">Podcast Episodes</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {podcasts.map((podcast, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div
                  className="h-48 bg-gradient-to-br from-purple-500 to-orange-500 flex items-center justify-center"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1709846485906-30b28e7ed651?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwbWljcm9waG9uZSUyMHN0dWRpb3xlbnwxfHx8fDE3NjYwNDAxOTV8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer">
                    <Play className="text-purple-600 ml-1" size={32} fill="currentColor" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{podcast.title}</h3>
                  <p className="text-gray-600 mb-4">{podcast.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{podcast.duration}</span>
                    <button className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                      Listen Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center mb-12">
            <Video className="text-orange-600 mr-4" size={40} />
            <h2 className="text-4xl font-bold text-gray-900">Video Content</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div
                  className="h-48 bg-gradient-to-br from-orange-500 to-purple-500 flex items-center justify-center relative group"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1559060680-36abfac01944?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMGNvbmNlcnQlMjBmZXN0aXZhbHxlbnwxfHx8fDE3NjYwNjI5NDl8MA&ixlib=rb-4.1.0&q=80&w=1080')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <div className="absolute inset-0 bg-black opacity-30 group-hover:opacity-50 transition-opacity"></div>
                  <div className="relative w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer">
                    <Play className="text-orange-600 ml-1" size={32} fill="currentColor" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{video.title}</h3>
                  <p className="text-gray-600 mb-4">{video.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{video.views} views</span>
                    <button className="text-orange-600 font-semibold hover:text-orange-700 transition-colors">
                      Watch Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
