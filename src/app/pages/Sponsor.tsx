import { Star, TrendingUp, Users, Award } from 'lucide-react';

export function Sponsor() {
  const tiers = [
    {
      name: 'Bronze Sponsor',
      price: '$1,000',
      benefits: [
        'Logo on event materials',
        'Social media recognition',
        'Event newsletter feature',
        '2 event tickets',
      ],
      icon: <Award size={40} />,
      gradient: 'from-amber-700 to-amber-500',
    },
    {
      name: 'Silver Sponsor',
      price: '$5,000',
      benefits: [
        'All Bronze benefits',
        'Booth space at events',
        'Speaking opportunity',
        '5 event tickets',
        'Quarterly impact report',
      ],
      icon: <TrendingUp size={40} />,
      gradient: 'from-gray-400 to-gray-200',
    },
    {
      name: 'Gold Sponsor',
      price: '$10,000',
      benefits: [
        'All Silver benefits',
        'Premium booth location',
        'Workshop sponsorship',
        '10 event tickets',
        'Dedicated success story',
        'Executive meet & greet',
      ],
      icon: <Star size={40} />,
      gradient: 'from-yellow-500 to-yellow-300',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 to-orange-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Users className="mx-auto mb-6" size={64} />
          <h1 className="text-5xl font-bold mb-6">Become a Sponsor</h1>
          <p className="text-xl text-gray-200">
            Partner with us to empower the next generation of creative leaders
          </p>
        </div>
      </section>

      {/* Why Sponsor */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Why Sponsor Logic Spark?</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              By sponsoring KENSAL LUXE, you're investing in the future of creative industries 
              and youth development. Your support helps us provide:
            </p>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-purple-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span>Free workshops and educational programs for underserved youth</span>
              </li>
              <li className="flex items-start">
                <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-purple-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span>Mentorship opportunities connecting youth with industry professionals</span>
              </li>
              <li className="flex items-start">
                <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-purple-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span>Performance platforms and career development resources</span>
              </li>
              <li className="flex items-start">
                <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-purple-600 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span>Large-scale festivals that celebrate creativity and innovation</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">Sponsorship Tiers</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Choose a sponsorship level that aligns with your organization's values and goals
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {tiers.map((tier, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-gray-200"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${tier.gradient} rounded-xl flex items-center justify-center mb-6 text-white`}>
                  {tier.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                <p className="text-4xl font-bold text-purple-600 mb-6">{tier.price}</p>
                <ul className="space-y-3 mb-8">
                  {tier.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start text-gray-700">
                      <div className="w-5 h-5 bg-gradient-to-br from-orange-500 to-purple-600 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => (window.location.href = '/contact')}
                  className="w-full bg-gradient-to-r from-orange-500 to-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:from-orange-600 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Sponsorship */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Custom Sponsorship Options</h2>
          <p className="text-lg text-gray-700 mb-8">
            Have a specific vision or budget? We're flexible and can create a custom sponsorship package 
            tailored to your organization's needs and objectives.
          </p>
          <button
            onClick={() => (window.location.href = '/contact')}
            className="bg-gradient-to-r from-orange-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold hover:from-orange-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Partner With Us
          </button>
        </div>
      </section>

      {/* Impact */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Make an Impact</h2>
          <p className="text-xl mb-8">
            Your sponsorship directly impacts the lives of young people in our community. Together, we can 
            create opportunities, build confidence, and foster the next generation of creative leaders.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div>
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-xl">Youth Served Annually</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-xl">Events Per Year</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">95%</div>
              <div className="text-xl">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
