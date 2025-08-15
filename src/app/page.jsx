'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingCart, Package, Users, BarChart3, Settings, CreditCard } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();

  // Auto-redirect to POS after a short delay
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/pos');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  const features = [
    {
      icon: ShoppingCart,
      title: 'Point of Sale',
      description: 'Fast checkout with barcode scanning and offline support',
    },
    {
      icon: Package,
      title: 'Inventory Management',
      description: 'Track stock levels, manage products, and handle transfers',
    },
    {
      icon: Users,
      title: 'Customer Management',
      description: 'Loyalty programs, customer database, and gift cards',
    },
    {
      icon: BarChart3,
      title: 'Reports & Analytics',
      description: 'Sales reports, inventory analysis, and business insights',
    },
    {
      icon: CreditCard,
      title: 'Payment Processing',
      description: 'Multiple payment methods with split payment support',
    },
    {
      icon: Settings,
      title: 'Administration',
      description: 'User management, settings, and multi-store support',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            SoulSport POS
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Complete Point of Sale System for Modern Retail
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => router.push('/pos')}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Open POS System
            </button>
            <button
              onClick={() => router.push('/inventory')}
              className="bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
            >
              Manage Inventory
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                <feature.icon className="h-8 w-8 text-blue-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>
              </div>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            System Overview
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">12+</div>
              <div className="text-gray-600">Sample Products</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">2</div>
              <div className="text-gray-600">User Accounts</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">15%</div>
              <div className="text-gray-600">Default VAT Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">LKR</div>
              <div className="text-gray-600">Currency</div>
            </div>
          </div>
        </div>

        {/* Login Information */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">
            Demo Login Credentials
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Admin User</h4>
              <p className="text-sm text-gray-600">
                Email: <code className="bg-gray-100 px-2 py-1 rounded">admin@soulsport.com</code>
              </p>
              <p className="text-sm text-gray-600">
                Password: <code className="bg-gray-100 px-2 py-1 rounded">admin123</code>
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Cashier User</h4>
              <p className="text-sm text-gray-600">
                Email: <code className="bg-gray-100 px-2 py-1 rounded">cashier@soulsport.com</code>
              </p>
              <p className="text-sm text-gray-600">
                Password: <code className="bg-gray-100 px-2 py-1 rounded">admin123</code>
              </p>
            </div>
          </div>
        </div>

        {/* Auto-redirect notice */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            Automatically redirecting to POS system in a few seconds...
          </p>
        </div>
      </div>
    </div>
  );
}
