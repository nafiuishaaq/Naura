import { Truck } from 'lucide-react';

export default function SplashScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center">
      <div className="text-center animate-fade-in">
        <div className="flex justify-center mb-6">
          <div className="bg-white rounded-full p-8 shadow-2xl">
            <Truck className="w-20 h-20 text-emerald-600" />
          </div>
        </div>
        <h1 className="text-white mb-3">NAURA</h1>
        <p className="text-emerald-100 text-xl">Smart Safety for Kaduna Transport</p>
        <div className="mt-8">
          <div className="inline-block">
            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
