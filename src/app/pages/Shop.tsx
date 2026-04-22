import { ShoppingBag, Bell } from 'lucide-react';
import { useState } from 'react';

export function Shop() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 to-orange-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <ShoppingBag className="mx-auto mb-6" size={64} />
          <h1 className="text-5xl font-bold mb-6">Shop</h1>
          <p className="text-xl text-gray-200">
            Exclusive Logic Spark Entertainment merchandise
          </p>
        </div>
      </section>

      {/* Coming Soon */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-orange-500 to-purple-600 rounded-full mb-6">
                <Bell className="text-white" size={48} />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Merchandise Coming Soon</h2>
              <p className="text-lg text-gray-600 mb-8">
                We're working on an exciting collection of branded merchandise including apparel, accessories, and more. 
                Be the first to know when our shop launches!
              </p>
            </div>

            {/* Notify Me Form */}
            <div className="max-w-md mx-auto">
              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <p className="text-green-800 font-semibold">Thank you! We'll notify you when the shop opens.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full px-6 py-4 rounded-full border-2 border-gray-300 focus:border-purple-600 focus:outline-none text-gray-900"
                  />
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-orange-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold hover:from-orange-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Notify Me
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Product Placeholders */}
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden opacity-50">
                <div className="h-64 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <ShoppingBag className="text-gray-400" size={64} />
                </div>
                <div className="p-6">
                  <div className="h-6 bg-gray-200 rounded mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
