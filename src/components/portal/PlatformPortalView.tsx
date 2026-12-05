import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { PortalAuthModal } from './PortalAuthModal';
import { 
  Building2, 
  Store, 
  UtensilsCrossed, 
  Shield, 
  LogOut, 
  QrCode, 
  ShoppingBag, 
  Settings, 
  Users, 
  ChefHat, 
  TrendingUp, 
  Plus, 
  CheckCircle2, 
  Globe 
} from 'lucide-react';

interface PlatformPortalViewProps {
  language: 'en' | 'ar';
  setLanguage: (lang: 'en' | 'ar') => void;
  onReturnToMarketing: () => void;
}

export const PlatformPortalView: React.FC<PlatformPortalViewProps> = ({
  language,
  setLanguage,
  onReturnToMarketing,
}) => {
  const { user, profile, memberships, currentRestaurant, setCurrentRestaurant, isSuperAdmin, signOut } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'owner' | 'staff' | 'customer' | 'admin'>('owner');
  const [cart, setCart] = useState<{ id: string; name: string; price: number; qty: number }[]>([]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const isAr = language === 'ar';

  // Sample menu items for demonstration / customer QR ordering in SAR
  const sampleMenu = [
    { id: '1', name: isAr ? 'كبسة لحم ضأن سعودية' : 'Traditional Saudi Lamb Kabsa', price: 65, category: 'Main' },
    { id: '2', name: isAr ? 'مكبوس دجاج فاخر' : 'Luxury Chicken Makbous', price: 48, category: 'Main' },
    { id: '3', name: isAr ? 'سلطة جرجير بالرمان' : 'Rocca & Pomegranate Salad', price: 28, category: 'Appetizer' },
    { id: '4', name: isAr ? 'قهوة سعودية مع تمر' : 'Saudi Coffee with Dates', price: 22, category: 'Beverage' },
    { id: '5', name: isAr ? 'حلى الحنيني التقليدي' : 'Traditional Haneeni Dessert', price: 32, category: 'Dessert' },
  ];

  const addToCart = (item: typeof sampleMenu[0]) => {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      setCart(cart.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setOrderPlaced(true);
    setTimeout(() => {
      setCart([]);
      setOrderPlaced(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#101722] text-gray-100 flex flex-col">
      
      {/* Portal Header */}
      <header className="bg-[#161F2E] border-b border-[#252D38] px-4 sm:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onReturnToMarketing}
            className="text-xs px-3 py-1.5 rounded-md bg-[#252D38] text-gray-300 hover:text-white"
          >
            ← {isAr ? 'العودة للموقع الرئيسي' : 'Back to Marketing Site'}
          </button>
          <div className="h-6 w-[1px] bg-[#252D38]" />
          <div>
            <h1 className="text-lg font-bold text-white flex items-center gap-2">
              <Store className="w-5 h-5 text-[#D6B36A]" />
              <span>Growvex Restaurant Systems</span>
            </h1>
            <span className="text-[10px] text-[#D6B36A] uppercase tracking-widest font-semibold">
              {isAr ? 'منصة إدارة المطاعم والمقاهي • السعودية' : 'SaaS Multi-Tenant Platform • Saudi Arabia'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#252D38] text-xs text-gray-200"
          >
            <Globe className="w-3.5 h-3.5 text-[#D6B36A]" />
            <span>{language === 'en' ? 'العربية' : 'EN'}</span>
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-xs font-bold text-white">{profile?.full_name || user.email}</div>
                <div className="text-[10px] text-gray-400">{isSuperAdmin ? (isAr ? 'مدير النظام العام' : 'Super Admin') : (isAr ? 'مالك المطعم' : 'Restaurant Owner')}</div>
              </div>
              <button
                onClick={() => signOut()}
                className="p-2 rounded-md bg-red-500/10 text-red-400 hover:bg-red-500/20"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="px-4 py-2 rounded-md bg-[#D6B36A] text-[#101722] font-semibold text-sm hover:brightness-105"
            >
              {isAr ? 'تسجيل الدخول / التسجيل' : 'Portal Login / Register'}
            </button>
          )}
        </div>
      </header>

      {/* Main Portal Workspace */}
      <div className="flex-grow max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        
        {/* Navigation Tabs for Demonstration / Multi-Role Views */}
        <div className="flex flex-wrap items-center gap-2 bg-[#161F2E] p-2 rounded-xl border border-[#252D38]">
          <button
            onClick={() => setActiveTab('owner')}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors ${
              activeTab === 'owner' ? 'bg-[#D6B36A] text-[#101722]' : 'text-gray-300 hover:bg-[#252D38]'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>{isAr ? 'لوحة تحكم مالك المطعم' : 'Restaurant Owner'}</span>
          </button>

          <button
            onClick={() => setActiveTab('staff')}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors ${
              activeTab === 'staff' ? 'bg-[#D6B36A] text-[#101722]' : 'text-gray-300 hover:bg-[#252D38]'
            }`}
          >
            <ChefHat className="w-4 h-4" />
            <span>{isAr ? 'شاشات المطبخ والطلبات (KDS)' : 'Kitchen & Staff (KDS)'}</span>
          </button>

          <button
            onClick={() => setActiveTab('customer')}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors ${
              activeTab === 'customer' ? 'bg-[#D6B36A] text-[#101722]' : 'text-gray-300 hover:bg-[#252D38]'
            }`}
          >
            <QrCode className="w-4 h-4" />
            <span>{isAr ? 'طلب العملاء (QR & Takeaway)' : 'Customer QR / Takeaway'}</span>
          </button>

          {isSuperAdmin && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors ${
                activeTab === 'admin' ? 'bg-[#D6B36A] text-[#101722]' : 'text-gray-300 hover:bg-[#252D38]'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>{isAr ? 'إدارة المنصة العامة (Super Admin)' : 'Growvex Super Admin'}</span>
            </button>
          )}
        </div>

        {/* Tab 1: Restaurant Owner Dashboard */}
        {activeTab === 'owner' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-6 space-y-2">
                <div className="text-xs text-gray-400 uppercase font-semibold">{isAr ? 'إجمالي المبيعات اليوم (SAR)' : "Today's Revenue (SAR)"}</div>
                <div className="text-3xl font-bold text-[#D6B36A]">12,840.00 ر.س</div>
                <div className="text-xs text-emerald-400">+14% vs yesterday</div>
              </div>
              <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-6 space-y-2">
                <div className="text-xs text-gray-400 uppercase font-semibold">{isAr ? 'الطلبات النشطة' : 'Active Orders'}</div>
                <div className="text-3xl font-bold text-white">24</div>
                <div className="text-xs text-[#D6B36A]">18 Dine-In QR • 6 Takeaway</div>
              </div>
              <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-6 space-y-2">
                <div className="text-xs text-gray-400 uppercase font-semibold">{isAr ? 'الفروع النشطة' : 'Active Branches'}</div>
                <div className="text-3xl font-bold text-white">3 / 3</div>
                <div className="text-xs text-gray-400">Riyadh • Jeddah • Dammam</div>
              </div>
            </div>

            <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#252D38] pb-4">
                <h3 className="text-xl font-bold text-white">
                  {isAr ? 'إعدادات المطعم والعملة' : 'Restaurant Settings & Configuration'}
                </h3>
                <span className="px-3 py-1 rounded-md bg-[#252D38] text-xs text-[#D6B36A] font-semibold">
                  SAR • VAT 15% Active
                </span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="space-y-2">
                  <label className="text-xs text-gray-400">{isAr ? 'اسم المطعم' : 'Restaurant Name'}</label>
                  <input type="text" readOnly value="Najd Traditional Restaurant" className="w-full bg-[#101722] border border-[#252D38] rounded-md px-4 py-2.5 text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-400">{isAr ? 'العملة الافتراضية' : 'Default Currency'}</label>
                  <input type="text" readOnly value="SAR (Saudi Riyal)" className="w-full bg-[#101722] border border-[#252D38] rounded-md px-4 py-2.5 text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-400">{isAr ? 'طلب QR الطاولة' : 'Dine-In QR Ordering'}</label>
                  <div className="flex items-center gap-3 py-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-white font-medium">{isAr ? 'مفعل ومتاح للعملاء' : 'Enabled & Active'}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-400">{isAr ? 'طلبات السفري' : 'Takeaway Ordering'}</label>
                  <div className="flex items-center gap-3 py-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-white font-medium">{isAr ? 'مفعل' : 'Enabled'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Kitchen & Staff Dashboard (KDS) */}
        {activeTab === 'staff' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <ChefHat className="w-6 h-6 text-[#D6B36A]" />
                <span>{isAr ? 'شاشة المطبخ الحي (Kitchen Display System)' : 'Live Kitchen Display System (KDS)'}</span>
              </h3>
              <span className="px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                {isAr ? 'متصل عبر Supabase Realtime' : 'Supabase Realtime Connected'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Order Card 1 */}
              <div className="bg-[#161F2E] border border-amber-500/40 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#252D38] pb-3">
                  <span className="font-bold text-white">Order #104</span>
                  <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-400 text-xs font-semibold">Table 4 (Dine-In)</span>
                </div>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>2x Traditional Saudi Lamb Kabsa</li>
                  <li>1x Rocca & Pomegranate Salad</li>
                  <li>2x Saudi Coffee with Dates</li>
                </ul>
                <div className="pt-2 flex justify-between items-center text-xs text-gray-400 border-t border-[#252D38]">
                  <span>12 mins ago</span>
                  <button className="px-3 py-1.5 rounded bg-[#D6B36A] text-[#101722] font-bold">
                    {isAr ? 'وضع إعداد الطلب' : 'Mark Ready'}
                  </button>
                </div>
              </div>

              {/* Order Card 2 */}
              <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#252D38] pb-3">
                  <span className="font-bold text-white">Order #105</span>
                  <span className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-400 text-xs font-semibold">Takeaway</span>
                </div>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>1x Luxury Chicken Makbous</li>
                  <li>1x Traditional Haneeni Dessert</li>
                </ul>
                <div className="pt-2 flex justify-between items-center text-xs text-gray-400 border-t border-[#252D38]">
                  <span>5 mins ago</span>
                  <button className="px-3 py-1.5 rounded bg-blue-500 text-white font-bold">
                    {isAr ? 'جاري التحضير' : 'In Kitchen'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Customer QR / Takeaway Ordering */}
        {activeTab === 'customer' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">Najd Traditional Restaurant</h3>
                    <p className="text-xs text-[#D6B36A]">Table #12 • Riyadh Branch</p>
                  </div>
                  <span className="px-3 py-1 rounded-md bg-[#252D38] text-xs text-gray-300">
                    {isAr ? 'طلب مباشر عبر QR' : 'Dine-In QR Session'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {sampleMenu.map((item) => (
                    <div key={item.id} className="bg-[#101722] border border-[#252D38] rounded-xl p-4 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="font-bold text-white">{item.name}</div>
                        <div className="text-xs text-gray-400">{item.category}</div>
                      </div>
                      <div className="pt-4 flex items-center justify-between">
                        <span className="font-bold text-[#D6B36A]">{item.price} SAR</span>
                        <button
                          onClick={() => addToCart(item)}
                          className="px-3.5 py-1.5 rounded-md bg-[#D6B36A] text-[#101722] font-semibold text-xs hover:brightness-105"
                        >
                          {isAr ? '+ إضافة' : '+ Add'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Cart Sidebar */}
            <div className="bg-[#161F2E] border border-[#252D38] rounded-2xl p-6 space-y-6 h-fit">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-[#252D38] pb-3">
                <ShoppingBag className="w-5 h-5 text-[#D6B36A]" />
                <span>{isAr ? 'سلة الطلبات' : 'Your Order'}</span>
              </h3>

              {orderPlaced ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <div className="font-bold text-white">{isAr ? 'تم إرسال طلبك بنجاح!' : 'Order Placed Successfully!'}</div>
                  <p className="text-xs text-gray-400">
                    {isAr ? 'تم إرسال طلبك إلى المطبخ فوراً عبر النظام.' : 'Sent directly to the kitchen via Growvex KDS.'}
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-8 text-center text-xs text-gray-400">
                  {isAr ? 'السلة فارغة. اختر أصنافاً من القائمة.' : 'Your cart is empty. Select items from the menu.'}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between text-xs border-b border-[#252D38] pb-2">
                        <div>
                          <div className="font-semibold text-white">{item.name}</div>
                          <div className="text-gray-400">{item.qty} × {item.price} SAR</div>
                        </div>
                        <div className="font-bold text-[#D6B36A]">{item.qty * item.price} SAR</div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[#252D38] space-y-2 text-xs">
                    <div className="flex justify-between text-gray-400">
                      <span>{isAr ? 'الضريبة (15%)' : 'VAT (15%)'}</span>
                      <span>{(cartTotal * 0.15).toFixed(2)} SAR</span>
                    </div>
                    <div className="flex justify-between font-bold text-white text-sm">
                      <span>{isAr ? 'المجموع الكلي' : 'Total'}</span>
                      <span className="text-[#D6B36A]">{(cartTotal * 1.15).toFixed(2)} SAR</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full py-3 rounded-md bg-[#D6B36A] text-[#101722] font-semibold text-sm hover:brightness-105"
                  >
                    {isAr ? 'تأكيد وإرسال الطلب' : 'Confirm & Send Order'}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Growvex Super Admin */}
        {activeTab === 'admin' && isSuperAdmin && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-[#161F2E] border border-[#D6B36A]/40 rounded-2xl p-8 space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Shield className="w-6 h-6 text-[#D6B36A]" />
                <span>{isAr ? 'لوحة تحكم المشرف العام (Growvex Super Admin)' : 'Growvex Platform Super Admin'}</span>
              </h3>
              <p className="text-xs text-gray-400">
                {isAr ? 'إدارة كافة المطاعم المسجلة، اشتراكات الباقات، ومقرات الفروع في المملكة وخارجها.' : 'Manage all tenant restaurants, subscription tiers, and regional operations.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
                <div className="bg-[#101722] border border-[#252D38] rounded-xl p-5">
                  <div className="text-xs text-gray-400">Total Restaurants</div>
                  <div className="text-2xl font-bold text-white mt-1">42 Tenants</div>
                </div>
                <div className="bg-[#101722] border border-[#252D38] rounded-xl p-5">
                  <div className="text-xs text-gray-400">Active Subscriptions</div>
                  <div className="text-2xl font-bold text-[#D6B36A] mt-1">39 Active</div>
                </div>
                <div className="bg-[#101722] border border-[#252D38] rounded-xl p-5">
                  <div className="text-xs text-gray-400">Platform MRR</div>
                  <div className="text-2xl font-bold text-white mt-1">117,000 SAR</div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      <PortalAuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        language={language}
      />

    </div>
  );
};
