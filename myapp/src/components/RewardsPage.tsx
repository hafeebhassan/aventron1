import { ArrowLeft, Gift, ShoppingBag, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { User, Coupon } from '../App';

type Props = {
  user: User;
  onNavigate: (page: 'home' | 'profile' | 'rewards' | 'map') => void;
  onRedeemCoupon: (coupon: Coupon) => void;
};

const availableCoupons: Coupon[] = [
  {
    id: '1',
    store: 'Amazon',
    value: 10,
    pointsCost: 500,
    logo: 'https://images.unsplash.com/photo-1704204656144-3dd12c110dd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWF6b24lMjBsb2dvfGVufDF8fHx8MTc2NDk0NTc0MXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: '$10 Amazon Gift Card'
  },
  {
    id: '2',
    store: 'Starbucks',
    value: 5,
    pointsCost: 250,
    logo: 'https://images.unsplash.com/photo-1589476993333-f55b84301219?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFyYnVja3MlMjBjb2ZmZWV8ZW58MXx8fHwxNzY0OTQ1NzQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: '$5 Starbucks Coupon'
  },
  {
    id: '3',
    store: 'Walmart',
    value: 15,
    pointsCost: 750,
    logo: 'https://images.unsplash.com/photo-1708484061139-6a6a8daacccc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YWxtYXJ0JTIwc3RvcmV8ZW58MXx8fHwxNzY0OTE2MjEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: '$15 Walmart Voucher'
  },
  {
    id: '4',
    store: 'Target',
    value: 20,
    pointsCost: 1000,
    logo: 'https://images.unsplash.com/photo-1642052289104-1d4f7dbc3121?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXJnZXQlMjByZXRhaWx8ZW58MXx8fHwxNzY0OTIwNzg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: '$20 Target Gift Card'
  },
  {
    id: '5',
    store: 'Amazon',
    value: 25,
    pointsCost: 1250,
    logo: 'https://images.unsplash.com/photo-1704204656144-3dd12c110dd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWF6b24lMjBsb2dvfGVufDF8fHx8MTc2NDk0NTc0MXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: '$25 Amazon Gift Card'
  },
  {
    id: '6',
    store: 'Starbucks',
    value: 10,
    pointsCost: 500,
    logo: 'https://images.unsplash.com/photo-1589476993333-f55b84301219?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFyYnVja3MlMjBjb2ZmZWV8ZW58MXx8fHwxNzY0OTQ1NzQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: '$10 Starbucks Coupon'
  }
];

export function RewardsPage({ user, onNavigate, onRedeemCoupon }: Props) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-6 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-white/90 hover:text-white mb-6"
          >
            <ArrowLeft className="size-5" />
            Back to Home
          </button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="mb-2">Rewards Store</h1>
              <p className="text-yellow-100">Exchange your points for amazing rewards</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <Award className="size-5" />
                <p className="text-sm">Your Points</p>
              </div>
              <p className="text-2xl">{user.points}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Gift className="size-6 text-gray-700" />
            <h2>Available Coupons</h2>
          </div>
          <p className="text-gray-600">Redeem your points for exclusive deals and discounts</p>
        </div>

        {/* Coupons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {availableCoupons.map((coupon) => {
            const canAfford = user.points >= coupon.pointsCost;
            
            return (
              <div
                key={coupon.id}
                className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all ${
                  canAfford ? 'hover:shadow-xl' : 'opacity-60'
                }`}
              >
                <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden">
                  <ImageWithFallback
                    src={coupon.logo}
                    alt={coupon.store}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-gray-800 mb-1">{coupon.store}</h3>
                      <p className="text-gray-600 text-sm">{coupon.description}</p>
                    </div>
                    <div className="bg-green-100 px-3 py-1 rounded-full">
                      <p className="text-green-700">${coupon.value}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="size-4 text-gray-500" />
                      <p className="text-gray-700">{coupon.pointsCost} points</p>
                    </div>
                    
                    <button
                      onClick={() => canAfford && onRedeemCoupon(coupon)}
                      disabled={!canAfford}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        canAfford
                          ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {canAfford ? 'Redeem' : 'Not enough points'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Gift className="size-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-blue-900 mb-1">How to earn more points?</h3>
              <p className="text-blue-700 text-sm">
                Dispose waste using SmartBins to earn 10 points per kilogram. The more you recycle, the more rewards you unlock!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
