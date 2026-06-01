import React from 'react';
import { ShoppingCart, BadgeCheck, Tag, ShieldCheck } from 'lucide-react';

function Highlights() {
  const items = [
    {
      icon: <ShoppingCart size={24} />,
      title: 'Free Delivery',
      description: 'Enjoy fast and free shipping on all your orders with no extra cost.'
    },
    {
      icon: <BadgeCheck size={24} />,
      title: 'Quality Guarantee',
      description: 'We ensure premium print quality and authenticated titles for every book.'
    },
    {
      icon: <Tag size={24} />,
      title: 'Daily Offers',
      description: 'Discover massive deals and special discounts every single day on top genres.'
    },
    {
      icon: <ShieldCheck size={24} />,
      title: '100% Secure Payment',
      description: 'Your transactions are fully protected with bank-grade SSL secure checkout.'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 mb-16">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="flex items-start gap-4 p-6 bg-white dark:bg-gray-800/20 border border-gray-100 dark:border-gray-800/40 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
        >
          {/* Custom Rounded Icon Wrapper with micro-animation */}
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl shrink-0 group-hover:scale-105 transition-transform duration-300">
            {item.icon}
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-1.5 text-base tracking-tight">
              {item.title}
            </h4>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Highlights;