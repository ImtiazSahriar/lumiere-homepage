import React, { useState } from 'react';
import {
  ChevronRight,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';

export default function App() {
  const [email, setEmail] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const categories = [
    {
      title: 'Salads',
      products: 24,
      image:
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop',
    },
    {
      title: 'Smoothies',
      products: 18,
      image:
        'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=600&h=400&fit=crop',
    },
    {
      title: 'Meal Boxes',
      products: 32,
      image:
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
    },
    {
      title: 'Bowls',
      products: 28,
      image:
        'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&h=400&fit=crop',
    },
  ];

  const featuredProducts = [
    {
      name: 'Organic Quinoa Bowl',
      category: 'Bowls',
      price: 12.99,
      originalPrice: 15.99,
      discount: '-19%',
      image:
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop',
      isNew: false,
    },
    {
      name: 'Green Detox Smoothie',
      category: 'Smoothies',
      price: 8.99,
      image:
        'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&h=400&fit=crop',
      isNew: true,
    },
    {
      name: 'Grilled Chicken Salad',
      category: 'Salads',
      price: 14.99,
      image:
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop',
      isNew: false,
    },
    {
      name: 'Keto Protein Box',
      category: 'Meal Boxes',
      price: 18.99,
      image:
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop',
      isNew: true,
    },
  ];

  const newArrivals = [
    {
      name: 'Green Detox Smoothie',
      category: 'Smoothies',
      price: 8.99,
      image:
        'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400&h=400&fit=crop',
    },
    {
      name: 'Keto Protein Box',
      category: 'Meal Boxes',
      price: 18.99,
      image:
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop',
    },
    {
      name: 'Fresh Fruit Parfait',
      category: 'Desserts',
      price: 7.99,
      image:
        'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop',
    },
  ];

  const handleSubscribe = () => {
    if (email && email.includes('@')) {
      alert(`Subscribed with: ${email}`);
      setEmail('');
    } else {
      alert('Please enter a valid email address');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="flex h-10 w-10 items-center justify-center rounded transition-colors hover:bg-gray-100 md:hidden"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>

              <div className="text-3xl font-serif">Lumière</div>
            </div>

            <nav className="hidden space-x-8 md:flex">
              <a href="#home" className="font-medium text-gray-900 transition-colors hover:text-gray-600">
                Home
              </a>
              <a href="#shop" className="text-gray-600 transition-colors hover:text-gray-900">
                Shop
              </a>
              <a href="#categories" className="text-gray-600 transition-colors hover:text-gray-900">
                Categories
              </a>
              <a href="#about" className="text-gray-600 transition-colors hover:text-gray-900">
                About
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              <button className="text-gray-600 transition-colors hover:text-gray-900" aria-label="Search">
                <Search size={20} />
              </button>
              <button className="text-gray-600 transition-colors hover:text-gray-900" aria-label="Account">
                <User size={20} />
              </button>
              <button className="relative text-gray-600 transition-colors hover:text-gray-900" aria-label="Cart">
                <ShoppingCart size={20} />
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs text-white">
                  3
                </span>
              </button>
            </div>
          </div>

          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
              isMobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <nav className="flex flex-col space-y-4 border-t border-gray-200 py-4">
              {['Home', 'Shop', 'Categories', 'About'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="rounded px-2 py-2 text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900 first:font-medium first:text-gray-900"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="bg-gray-100 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="mb-6 inline-block rounded-full bg-yellow-100 px-4 py-2 text-sm">
                New Collection 2024
              </div>
              <h1 className="mb-6 text-5xl font-serif md:text-6xl">
                Discover Timeless
                <br />
                Elegance
              </h1>
              <p className="mb-8 max-w-xl text-lg text-gray-600">
                Curated pieces that blend contemporary design with enduring style.
                Each item tells a story of craftsmanship and sophistication.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <button className="flex items-center justify-center rounded bg-black px-6 py-3 text-white hover:bg-gray-800">
                  Shop Collection
                  <ChevronRight size={16} className="ml-2" />
                </button>
                <button className="rounded border border-gray-900 px-6 py-3 text-gray-900 hover:bg-gray-50">
                  Our Story
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="categories" className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-center justify-between gap-6">
              <div>
                <h2 className="mb-2 text-3xl font-serif">Shop by Category</h2>
                <p className="text-gray-600">Find exactly what you're looking for</p>
              </div>
              <a href="#categories" className="flex items-center text-gray-900 hover:underline">
                View All
                <ChevronRight size={16} className="ml-1" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => (
                <div key={category.title} className="group cursor-pointer">
                  <div className="relative mb-4 overflow-hidden rounded-lg">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex flex-col justify-end bg-black bg-opacity-40 p-6 text-white">
                      <h3 className="mb-1 text-2xl font-serif">{category.title}</h3>
                      <p className="mb-3 text-sm">{category.products} Products</p>
                      <button className="flex items-center text-left text-sm hover:underline">
                        Shop Now
                        <ChevronRight size={14} className="ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" className="bg-gray-50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-center justify-between gap-6">
              <div>
                <h2 className="mb-2 text-3xl font-serif">Featured Products</h2>
                <p className="text-gray-600">Handpicked favorites from our collection</p>
              </div>
              <a href="#shop" className="flex items-center text-gray-900 hover:underline">
                View All Products
                <ChevronRight size={16} className="ml-1" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <div key={product.name} className="group cursor-pointer overflow-hidden rounded-lg bg-white">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {product.discount && (
                      <span className="absolute left-3 top-3 rounded-full bg-yellow-500 px-3 py-1 text-sm text-white">
                        {product.discount}
                      </span>
                    )}
                    {product.isNew && (
                      <span className="absolute left-3 top-3 rounded-full bg-gray-900 px-3 py-1 text-sm text-white">
                        New
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="mb-1 text-sm text-gray-500">{product.category}</p>
                    <h3 className="mb-2 text-lg font-serif">{product.name}</h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-semibold">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-center justify-between gap-6">
              <div>
                <h2 className="mb-2 text-3xl font-serif">New Arrivals</h2>
                <p className="text-gray-600">Fresh additions to our collection</p>
              </div>
              <a href="#shop" className="flex items-center text-gray-900 hover:underline">
                View All New
                <ChevronRight size={16} className="ml-1" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {newArrivals.map((product) => (
                <div key={product.name} className="group cursor-pointer overflow-hidden rounded-lg bg-white">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-80 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-gray-900 px-3 py-1 text-sm text-white">
                      New
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="mb-1 text-sm text-gray-500">{product.category}</p>
                    <h3 className="mb-2 text-lg font-serif">{product.name}</h3>
                    <span className="text-lg font-semibold">${product.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-16">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-serif">Stay Updated</h2>
            <p className="mb-8 text-gray-600">
              Subscribe to our newsletter for exclusive offers, new arrivals, and style inspiration.
            </p>
            <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="flex-1 rounded border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
              <button
                onClick={handleSubscribe}
                className="rounded bg-gray-900 px-8 py-3 text-white transition-colors hover:bg-gray-800"
              >
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer id="about" className="border-t border-gray-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 text-2xl font-serif">Lumière</h3>
              <p className="text-sm text-gray-600">
                Curated collections of timeless elegance. Discover pieces that tell your story.
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">Shop</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#shop" className="hover:text-gray-900">All Products</a></li>
                <li><a href="#shop" className="hover:text-gray-900">New Arrivals</a></li>
                <li><a href="#shop" className="hover:text-gray-900">Best Sellers</a></li>
                <li><a href="#shop" className="hover:text-gray-900">Sale</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#about" className="hover:text-gray-900">Contact Us</a></li>
                <li><a href="#about" className="hover:text-gray-900">FAQs</a></li>
                <li><a href="#about" className="hover:text-gray-900">Shipping</a></li>
                <li><a href="#about" className="hover:text-gray-900">Returns</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#about" className="hover:text-gray-900">About Us</a></li>
                <li><a href="#about" className="hover:text-gray-900">Careers</a></li>
                <li><a href="#about" className="hover:text-gray-900">Press</a></li>
                <li><a href="#about" className="hover:text-gray-900">Sustainability</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between border-t border-gray-200 pt-8 text-sm text-gray-600 sm:flex-row">
            <p>© 2024 Lumière. All rights reserved.</p>
            <div className="mt-4 flex space-x-6 sm:mt-0">
              <a href="#about" className="hover:text-gray-900">Privacy Policy</a>
              <a href="#about" className="hover:text-gray-900">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
