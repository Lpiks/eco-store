import React from 'react';
import { Leaf, Recycle, Truck, ShieldCheck } from 'lucide-react';
import { features } from '../constants';

const iconMap = {
  Leaf: Leaf,
  Recycle: Recycle,
  Truck: Truck,
  ShieldCheck: ShieldCheck,
};

const Features = () => {
  return (
    <section className="py-16 bg-white border-y border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((feature) => {
            const IconComponent = iconMap[feature.icon];

            return (
              <div key={feature.id} className="flex flex-col items-center text-center group cursor-default">
                <div className="mb-4 p-4 bg-green-50 rounded-full text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                  <IconComponent size={32} />
                </div>
                <h3 className="text-lg font-bold text-stone-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default Features;