import { ActivityCard } from '../components/ActivityCard';
import { Briefcase, Music, Sparkles, Users, Calendar, Award } from 'lucide-react';

export function Activities() {
  const activities = [
    {
      title: 'Corporate Events',
      description:
        'Transform your corporate gatherings into memorable experiences with our professional event planning services. From team building to product launches, we bring energy and creativity to every occasion.',
      icon: <Briefcase size={40} />,
      image:
        'https://images.unsplash.com/flagged/photo-1568187113326-974ff6d0c6b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB0ZWFtJTIwZXZlbnR8ZW58MXx8fHwxNzY2MDQwNzEwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Music & Bands',
      description:
        'Experience live performances from talented emerging artists or book our curated bands for your events. We also offer music workshops and artist development programs.',
      icon: <Music size={40} />,
      image:
        'https://images.unsplash.com/photo-1561264819-1ccc1c6e0ae9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGJhbmQlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NjYwMjY0MjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Future Fest',
      description:
        'Our flagship annual festival celebrating youth creativity with live performances, art installations, workshops, and networking opportunities. A must-attend event for young creatives.',
      icon: <Sparkles size={40} />,
      image:
        'https://images.unsplash.com/photo-1559060680-36abfac01944?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMGNvbmNlcnQlMjBmZXN0aXZhbHxlbnwxfHx8fDE3NjYwNjI5NDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Youth Workshops',
      description:
        'Hands-on learning experiences covering music production, performance skills, event management, and creative entrepreneurship. Build skills that last a lifetime.',
      icon: <Users size={40} />,
      image:
        'https://images.unsplash.com/photo-1548661710-8c51cd849410?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGNvbG9yZnVsJTIwZW5lcmd5fGVufDF8fHx8MTc2NjA2Mjk1MHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Community Events',
      description:
        'Regular gatherings that bring together local youth, artists, and community members to celebrate creativity, share ideas, and build lasting connections.',
      icon: <Calendar size={40} />,
      image:
        'https://images.unsplash.com/photo-1559060680-36abfac01944?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3V0aCUyMGNvbmNlcnQlMjBmZXN0aXZhbHxlbnwxfHx8fDE3NjYwNjI5NDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Mentorship Programs',
      description:
        'Connect with experienced professionals in the entertainment industry who provide guidance, support, and practical insights to help you achieve your goals.',
      icon: <Award size={40} />,
      image:
        'https://images.unsplash.com/flagged/photo-1568187113326-974ff6d0c6b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB0ZWFtJTIwZXZlbnR8ZW58MXx8fHwxNzY2MDQwNzEwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 to-orange-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Our Activities</h1>
          <p className="text-xl text-gray-200">
            Explore the diverse range of programs and events designed to inspire, educate, and empower
          </p>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity, index) => (
              <ActivityCard
                key={index}
                title={activity.title}
                description={activity.description}
                icon={activity.icon}
                image={activity.image}
                buttonText="Learn More"
                onButtonClick={() => (window.location.href = '/contact')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join Us?</h2>
          <p className="text-xl mb-8">
            Get in touch to learn more about our programs or to bring Logic Spark Entertainment to your next event
          </p>
          <button
            onClick={() => (window.location.href = '/contact')}
            className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Contact Us Today
          </button>
        </div>
      </section>
    </div>
  );
}
