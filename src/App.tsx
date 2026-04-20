import { useState, useEffect } from 'react';
import { 
  Laptop, 
  ShoppingCart, 
  User, 
  LogOut, 
  Settings, 
  Plus, 
  Trash2, 
  Edit, 
  Search, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Cpu,
  Monitor,
  Truck,
  CreditCard,
  MapPin,
  Package,
  Clock,
  CheckCircle2,
  Filter,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, CartItem, User as UserType, Order, ShippingInfo } from './types';

// Components
const Navbar = ({ cartCount, user, onLogout, onNavigate }: any) => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-gaming-dark/80 backdrop-blur-lg border-b border-white/10 px-6 py-4">
    <div className="max-w-7xl mx-auto flex items-center justify-between">
      <div 
        className="text-2xl font-display font-bold text-white cursor-pointer group flex items-center gap-2"
        onClick={() => onNavigate('home')}
      >
        <div className="w-10 h-10 bg-gaming-primary rounded flex items-center justify-center glow-primary italic">3</div>
        <span className="tracking-tighter">AE<span className="text-gaming-primary">SHOP</span></span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider text-gray-400">
        <button onClick={() => onNavigate('home')} className="hover:text-gaming-primary transition-colors">Trang chủ</button>
        <button onClick={() => onNavigate('products')} className="hover:text-gaming-primary transition-colors">Sản phẩm</button>
        {user?.role === 'admin' && (
          <button onClick={() => onNavigate('admin')} className="text-gaming-secondary hover:underline flex items-center gap-1">
            <Settings size={14} /> Admin
          </button>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative cursor-pointer hover:text-gaming-primary transition-colors" onClick={() => onNavigate('cart')}>
          <ShoppingCart size={24} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-gaming-primary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </div>
        {user ? (
          <div className="flex items-center gap-2 bg-white/5 pl-2 pr-4 py-1.5 rounded-full border border-white/10">
            <div className="w-8 h-8 rounded-full bg-gaming-secondary flex items-center justify-center text-gaming-dark font-bold">
              {user.name.charAt(0)}
            </div>
            <span className="text-xs font-bold hidden sm:block">{user.name}</span>
            <button onClick={onLogout} className="text-gray-400 hover:text-gaming-primary pl-2 border-l border-white/20">
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button 
            onClick={() => onNavigate('login')}
            className="flex items-center gap-2 bg-gaming-primary hover:bg-gaming-primary/80 px-5 py-2 rounded font-bold text-sm transition-all glow-primary"
          >
            <User size={18} /> Đăng nhập
          </button>
        )}
      </div>
    </div>
  </nav>
);

const Hero = ({ onExplore }: { onExplore: () => void }) => (
  <section className="relative min-h-[95vh] flex items-center pt-24 overflow-hidden">
    {/* Dynamic Background */}
    <div className="absolute inset-0 -z-10">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(0,255,136,0.15),transparent_50%)]" />
      <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,rgba(0,212,255,0.1),transparent_50%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
    </div>

    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
           <span className="flex h-2 w-2">
             <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-gaming-primary opacity-75"></span>
             <span className="relative inline-flex rounded-full h-2 w-2 bg-gaming-primary"></span>
           </span>
           <span className="text-[10px] font-display font-black text-white/80 uppercase tracking-[0.3em] italic">3AESHOP PREMIUM RELEASE</span>
        </div>
        
        <h1 className="text-7xl md:text-8xl lg:text-[7vw] font-display font-black leading-[0.85] tracking-tighter mb-8 italic uppercase">
          DOMINATE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gaming-primary to-gaming-secondary">THE GAME</span>
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl font-medium italic max-w-lg mb-12 leading-relaxed border-l-2 border-gaming-primary/50 pl-6">
          NƠI HỘI TỤ NHỮNG SIÊU PHẨM LAPTOP GAMING MẠNH NHẤT HÀNH TINH. CÔNG NGHỆ DẪN ĐẦU, TRẢI NGHIỆM KHÔNG GIỚI HẠN.
        </p>
        
        <div className="flex flex-wrap gap-6 items-center">
          <button 
            onClick={onExplore}
            className="group relative bg-gaming-primary text-gaming-dark px-12 py-5 rounded font-display font-black text-xl italic hover:scale-105 transition-all glow-primary overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3 tracking-wider">MUA NGAY <ChevronRight size={24} /></span>
            <div className="absolute inset-0 bg-white/30 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
          </button>
          
          <div className="flex flex-col gap-1">
             <div className="flex -space-x-3">
               {[1,2,3,4].map(i => (
                 <img key={i} src={`https://picsum.photos/seed/${i+100}/100/100`} className="w-10 h-10 rounded-full border-2 border-gaming-dark shadow-2xl" referrerPolicy="no-referrer" />
               ))}
             </div>
             <p className="text-[10px] font-black italic uppercase tracking-widest text-gaming-secondary">5.000+ KHÁCH HÀNG TIN DÙNG</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative perspective-1000 hidden lg:block"
      >
        <div className="absolute -inset-10 bg-gaming-primary/10 blur-[120px] rounded-full animate-pulse" />
        <img 
          src="https://images.unsplash.com/photo-1625842268584-8f3bf9ff967e?auto=format&fit=crop&q=80&w=1200"
          alt="Gaming Laptop"
          className="relative rounded-[2rem] shadow-[0_0_80px_rgba(0,255,136,0.15)] border border-white/10 rotate-y-12 hover:rotate-y-0 transition-transform duration-1000 ease-out cursor-crosshair"
          referrerPolicy="no-referrer"
        />
        
        {/* Floating Stat Card */}
        <motion.div 
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-8 -left-8 bg-gaming-card/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl"
        >
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gaming-primary/20 flex items-center justify-center text-gaming-primary">
                 <Zap fill="currentColor" size={24} />
              </div>
              <div>
                 <p className="text-[10px] uppercase font-black text-gray-500 tracking-widest">NVIDIA GEFORCE</p>
                 <p className="font-display font-black text-lg italic text-white uppercase">RTX 4090 SERIES</p>
              </div>
           </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const ProductCard = ({ product, onAddToCart }: { product: Product, onAddToCart: (p: Product) => void, key?: any }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -10 }}
    className="bg-gaming-card/40 backdrop-blur-md rounded-2xl overflow-hidden border border-white/5 hover:border-gaming-primary/30 group transition-all duration-500 shadow-2xl"
  >
    <div className="relative aspect-[4/3] overflow-hidden">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-gaming-dark via-transparent to-transparent opacity-60" />
      <div className="absolute top-4 left-4 flex gap-2">
        <span className="bg-gaming-primary/90 text-gaming-dark text-[8px] font-display font-black px-2 py-1 rounded-sm uppercase tracking-widest italic">
          {product.brand}
        </span>
        {product.isFeatured && (
          <span className="bg-gaming-secondary/90 text-gaming-dark text-[8px] font-display font-black px-2 py-1 rounded-sm uppercase tracking-widest italic">
            FEATURED
          </span>
        )}
      </div>
    </div>
    <div className="p-6 relative">
      <h3 className="text-lg font-display font-black uppercase italic tracking-tight mb-3 group-hover:text-gaming-primary transition-colors truncate">{product.name}</h3>
      
      <div className="grid grid-cols-2 gap-2 mb-6">
        <div className="flex items-center gap-2 text-[9px] font-bold text-gray-500 uppercase tracking-wider italic">
          <Cpu size={12} className="text-gaming-primary" /> {product.cpu.split(' ')[0]}
        </div>
        <div className="flex items-center gap-2 text-[9px] font-bold text-gray-500 uppercase tracking-wider italic">
          <Zap size={12} className="text-gaming-secondary" /> {product.gpu.split(' ')[1]}
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
        <div>
          <p className="text-[9px] text-gray-600 uppercase font-black tracking-[0.2em] italic mb-1">UNIT PRICE</p>
          <p className="text-xl font-display font-black text-white italic">
            {product.price.toLocaleString('vi-VN')} <span className="text-[10px] text-gaming-primary">VNĐ</span>
          </p>
        </div>
        <button 
          onClick={() => onAddToCart(product)}
          className="bg-white/5 hover:bg-gaming-primary text-white hover:text-gaming-dark p-3 rounded-xl border border-white/10 hover:border-gaming-primary transition-all duration-300 group/btn active:scale-90 shadow-xl"
        >
          <ShoppingCart size={18} className="group-hover/btn:scale-110 transition-transform" />
        </button>
      </div>
    </div>
  </motion.div>
);

const Cart = ({ items, onUpdate, onRemove, onCheckout, user }: any) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    name: user?.name || '',
    phone: '',
    address: '',
    email: user?.email || ''
  });

  const total = items.reduce((acc: number, item: CartItem) => acc + (item.price * item.quantity), 0);
  
  const handlePlaceOrder = (e: any) => {
    e.preventDefault();
    onCheckout(shippingInfo);
  };

  return (
    <div className="pt-24 min-h-screen max-w-6xl mx-auto px-6 pb-20">
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1">
          <h2 className="text-4xl font-display font-bold mb-10 italic uppercase border-l-4 border-gaming-primary pl-4">
            {isCheckingOut ? 'THÔNG TIN GIAO HÀNG' : 'GIỎ HÀNG CỦA BẠN'}
          </h2>
          
          {items.length === 0 ? (
            <div className="text-center py-20 bg-gaming-card rounded-xl border border-white/5">
              <ShoppingCart className="mx-auto mb-4 text-gray-600" size={64} />
              <p className="text-gray-400 font-bold mb-6 italic uppercase">Giỏ hàng đang trống!</p>
              <button className="bg-gaming-primary px-8 py-3 rounded font-bold" onClick={() => window.location.href = '#products'}>Tiếp tục mua hàng</button>
            </div>
          ) : (
            <>
              {isCheckingOut ? (
                <form onSubmit={handlePlaceOrder} className="bg-gaming-card p-8 rounded-xl border border-white/5 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2">Họ và tên người nhận</label>
                      <input 
                        required 
                        className="w-full bg-white/5 border border-white/10 p-4 rounded outline-none focus:border-gaming-primary" 
                        value={shippingInfo.name}
                        onChange={e => setShippingInfo({...shippingInfo, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2">Số điện thoại</label>
                      <input 
                        required 
                        className="w-full bg-white/5 border border-white/10 p-4 rounded outline-none focus:border-gaming-primary" 
                        value={shippingInfo.phone}
                        onChange={e => setShippingInfo({...shippingInfo, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2">Email nhận thông báo</label>
                    <input 
                      required 
                      className="w-full bg-white/5 border border-white/10 p-4 rounded outline-none focus:border-gaming-primary" 
                      type="email"
                      value={shippingInfo.email}
                      onChange={e => setShippingInfo({...shippingInfo, email: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2">Địa chỉ nhận hàng (Số nhà, Tên đường, Phường/Xã...)</label>
                    <textarea 
                      required 
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 p-4 rounded outline-none focus:border-gaming-primary" 
                      value={shippingInfo.address}
                      onChange={e => setShippingInfo({...shippingInfo, address: e.target.value})}
                    />
                  </div>
                  <div className="flex gap-4">
                    <button 
                      type="button"
                      onClick={() => setIsCheckingOut(false)}
                      className="flex-1 bg-white/5 py-4 rounded font-bold hover:bg-white/10 transition-all italic"
                    >
                      QUAY LẠI GIỎ HÀNG
                    </button>
                    <button 
                      type="submit"
                      className="flex-[2] bg-gaming-primary py-4 rounded font-display font-extrabold text-xl glow-primary italic"
                    >
                      XÁC NHẬN ĐẶT HÀNG
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  {items.map((item: CartItem) => (
                    <div key={item.id} className="bg-gaming-card p-4 rounded-xl flex items-center gap-6 border border-white/5 group">
                      <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded shadow-lg group-hover:scale-105 transition-transform" />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg group-hover:text-gaming-primary transition-colors">{item.name}</h3>
                        <p className="text-gaming-secondary font-display font-bold">{item.price.toLocaleString('vi-VN')} đ</p>
                        <p className="text-[10px] text-gray-500 mt-1 uppercase font-bold">{item.cpu} | {item.gpu}</p>
                      </div>
                      <div className="flex items-center gap-3 bg-white/5 p-1 rounded-lg border border-white/10">
                        <button 
                          onClick={() => onUpdate(item.id, Math.max(1, item.quantity - 1))}
                          className="w-8 h-8 rounded border border-white/10 flex items-center justify-center hover:bg-gaming-primary/20 hover:border-gaming-primary transition-colors"
                        >-</button>
                        <span className="font-bold w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdate(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded border border-white/10 flex items-center justify-center hover:bg-gaming-primary/20 hover:border-gaming-primary transition-colors"
                        >+</button>
                      </div>
                      <button 
                        onClick={() => onRemove(item.id)}
                        className="text-gray-500 hover:text-red-500 transition-colors bg-white/5 p-2 rounded"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="w-full lg:w-96">
            <div className="bg-gaming-card p-8 rounded-xl border-t-4 border-gaming-primary sticky top-24">
              <h3 className="text-xl font-display font-bold mb-6 italic uppercase tracking-wider">TÓM TẮT ĐƠN HÀNG</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-400 font-bold text-sm italic">
                  <span>TẠM TÍNH</span>
                  <span>{total.toLocaleString('vi-VN')} đ</span>
                </div>
                <div className="flex justify-between text-gray-400 font-bold text-sm italic">
                  <span>PHÍ VẬN CHUYỂN</span>
                  <span className="text-gaming-secondary">MIỄN PHÍ</span>
                </div>
                <div className="h-px bg-white/10 my-4" />
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold uppercase tracking-widest italic">TỔNG CỘNG</span>
                  <span className="text-3xl font-display font-bold text-gaming-primary shadow-glow">{total.toLocaleString('vi-VN')} đ</span>
                </div>
              </div>
              
              {!isCheckingOut && (
                <button 
                  className="w-full bg-gaming-primary py-4 rounded font-display font-extrabold text-xl glow-primary hover:scale-[1.02] transition-all italic flex items-center justify-center gap-3"
                  onClick={() => setIsCheckingOut(true)}
                >
                  <CreditCard size={20} /> TIẾP TỤC ĐẶT HÀNG
                </button>
              )}
              
              <div className="mt-6 space-y-3">
                 <div className="flex items-center gap-3 text-xs text-gray-500 font-bold italic">
                    <Truck size={14} className="text-gaming-secondary" />
                    <span>Giao hàng toàn quốc từ 2-4 ngày</span>
                 </div>
                 <div className="flex items-center gap-3 text-xs text-gray-500 font-bold italic">
                    <ShieldCheck size={14} className="text-gaming-secondary" />
                    <span>Kiểm tra hàng trước khi thanh toán</span>
                 </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const AdminPanel = ({ products, orders, onAdd, onEdit, onDelete, onUpdateOrderStatus }: any) => {
  const [tab, setTab] = useState('products');
  const [showAdd, setShowAdd] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [formData, setFormData] = useState<any>({
    name: '', brand: 'ASUS', price: 0, cpu: '', gpu: '', ram: '', storage: '', display: '', image: 'https://picsum.photos/seed/new/800/600', description: ''
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (editingProduct) {
      onEdit(editingProduct.id, formData);
      setEditingProduct(null);
    } else {
      onAdd(formData);
    }
    setShowAdd(false);
    setFormData({ name: '', brand: 'ASUS', price: 0, cpu: '', gpu: '', ram: '', storage: '', display: '', image: 'https://picsum.photos/seed/new/800/600', description: '' });
  };

  const handleEditClick = (p: Product) => {
    setEditingProduct(p);
    setFormData(p);
    setShowAdd(true);
  };

  const statusColors = {
    pending: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20',
    processing: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    shipped: 'text-purple-500 bg-purple-500/10 border-purple-500/20',
    delivered: 'text-green-500 bg-green-500/10 border-green-500/20'
  };

  return (
    <div className="pt-24 px-6 max-w-7xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h2 className="text-4xl font-display font-bold italic uppercase border-l-4 border-gaming-secondary pl-4 mb-2">QUẢN TRỊ VIÊN</h2>
          <div className="flex gap-4">
            <button 
              onClick={() => setTab('products')}
              className={`text-sm font-bold uppercase tracking-widest italic transition-all ${tab === 'products' ? 'text-white border-b-2 border-gaming-secondary' : 'text-gray-500 hover:text-white'}`}
            >
              Sản phẩm
            </button>
            <button 
              onClick={() => setTab('orders')}
              className={`text-sm font-bold uppercase tracking-widest italic transition-all ${tab === 'orders' ? 'text-white border-b-2 border-gaming-secondary' : 'text-gray-500 hover:text-white'}`}
            >
              Đơn hàng {orders.length > 0 && <span className="bg-gaming-primary text-[10px] px-1.5 py-0.5 rounded-full ml-1">{orders.length}</span>}
            </button>
          </div>
        </div>
        
        {tab === 'products' && (
          <button 
            onClick={() => { setShowAdd(true); setEditingProduct(null); }}
            className="bg-gaming-secondary text-gaming-dark font-bold px-6 py-3 rounded flex items-center gap-2 hover:glow-secondary transition-all"
          >
            <Plus size={20} /> THÊM SẢN PHẨM
          </button>
        )}
      </div>

      {tab === 'products' ? (
        <>
          <AnimatePresence>
            {showAdd && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-gaming-card p-8 rounded-xl border border-gaming-secondary/30 mb-10 shadow-2xl relative"
              >
                <button onClick={() => setShowAdd(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white">✕</button>
                <h3 className="text-xl font-bold mb-6 font-display italic">{editingProduct ? 'SỬA SẢN PHẨM' : 'THÊM SẢN PHẨM MỚI'}</h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Tên sản phẩm</label>
                    <input required className="w-full bg-white/5 border border-white/10 p-3 rounded outline-none focus:border-gaming-secondary" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Hãng</label>
                    <select className="w-full bg-white/5 border border-white/10 p-3 rounded outline-none" value={formData.brand} onChange={e => setFormData({...formData, brand: e.target.value})}>
                      <option value="ASUS">ASUS</option>
                      <option value="MSI">MSI</option>
                      <option value="Acer">Acer</option>
                      <option value="Dell">Dell</option>
                      <option value="HP">HP</option>
                      <option value="Lenovo">Lenovo</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Giá (vnđ)</label>
                    <input type="number" required className="w-full bg-white/5 border border-white/10 p-3 rounded outline-none" value={formData.price} onChange={e => setFormData({...formData, price: parseInt(e.target.value)})} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">CPU</label>
                    <input required className="w-full bg-white/5 border border-white/10 p-3 rounded outline-none" value={formData.cpu} onChange={e => setFormData({...formData, cpu: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">GPU</label>
                    <input required className="w-full bg-white/5 border border-white/10 p-3 rounded outline-none" value={formData.gpu} onChange={e => setFormData({...formData, gpu: e.target.value})} />
                  </div>
                  <div className="md:col-span-2 lg:col-span-3">
                     <button type="submit" className="w-full bg-gaming-secondary text-gaming-dark p-4 rounded font-bold uppercase tracking-widest hover:scale-[1.01] transition-all glow-secondary">
                      {editingProduct ? 'CẬP NHẬT THÔNG TIN' : 'XÁC NHẬN THÊM MỚI'}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="bg-gaming-card rounded-xl border border-white/5 overflow-hidden shadow-xl">
            <table className="w-full text-left">
              <thead className="bg-white/5 font-display text-[10px] tracking-widest uppercase text-gray-400">
                <tr>
                  <th className="p-4">Laptop</th>
                  <th className="p-4">Hãng</th>
                  <th className="p-4 text-right">Giá</th>
                  <th className="p-4 text-center">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {products.map((p: Product) => (
                  <tr key={p.id} className="hover:bg-white/5 transition-colors group">
                    <td className="p-4 flex items-center gap-4">
                      <img src={p.image} className="w-12 h-12 object-cover rounded" />
                      <span className="font-bold">{p.name}</span>
                    </td>
                    <td className="p-4">{p.brand}</td>
                    <td className="p-4 text-right font-display font-bold text-gaming-secondary">
                      {p.price.toLocaleString()} đ
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleEditClick(p)} className="p-2 hover:bg-gaming-secondary/20 hover:text-gaming-secondary rounded"><Edit size={16} /></button>
                        <button onClick={() => onDelete(p.id)} className="p-2 hover:bg-red-500/20 hover:text-red-500 rounded"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="text-center py-20 bg-gaming-card rounded-xl border border-white/5 italic font-bold text-gray-500">
              CHƯA CÓ ĐƠN HÀNG NÀO
            </div>
          ) : (
            orders.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((order: Order) => (
              <div key={order.id} className="bg-gaming-card rounded-xl border border-white/5 overflow-hidden">
                <div className="bg-white/5 p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5">
                  <div className="flex items-center gap-4">
                    <Package className="text-gaming-primary" size={24} />
                    <div>
                      <h4 className="font-display font-bold text-sm tracking-wider uppercase text-white">{order.id}</h4>
                      <p className="text-[10px] font-mono text-gray-500 uppercase">{new Date(order.createdAt).toLocaleString('vi-VN')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                     <select 
                      className={`text-[10px] font-bold border rounded px-3 py-1 bg-transparent outline-none ${statusColors[order.status]}`}
                      value={order.status}
                      onChange={(e) => onUpdateOrderStatus(order.id, e.target.value)}
                    >
                      <option value="pending" className="bg-gaming-dark text-white">CHỜ XỬ LÝ</option>
                      <option value="processing" className="bg-gaming-dark text-white">ĐANG XỬ LÝ</option>
                      <option value="shipped" className="bg-gaming-dark text-white">ĐANG GIAO</option>
                      <option value="delivered" className="bg-gaming-dark text-white">ĐÃ GIAO</option>
                    </select>
                    <span className="text-xl font-display font-bold text-gaming-primary">{order.total.toLocaleString()} đ</span>
                  </div>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h5 className="text-[10px] font-bold text-gaming-secondary uppercase tracking-[0.2em] mb-4 italic">KHÁCH HÀNG</h5>
                    <div className="space-y-2 text-sm italic">
                      <p className="flex items-center gap-2"><User size={14} className="text-gray-500" /> <span className="font-bold">{order.shippingInfo.name}</span></p>
                      <p className="flex items-center gap-2"><Phone size={14} className="text-gray-500" /> {order.shippingInfo.phone}</p>
                      <p className="flex items-center gap-2"><MapPin size={14} className="text-gray-500" /> {order.shippingInfo.address}</p>
                    </div>
                  </div>
                  <div>
                    <h5 className="text-[10px] font-bold text-gaming-secondary uppercase tracking-[0.2em] mb-4 italic">SẢN PHẨM</h5>
                    <div className="space-y-3">
                      {order.items.map(item => (
                        <div key={item.id} className="flex items-center justify-between text-xs italic">
                           <span className="text-gray-300 truncate max-w-[200px]">{item.name}</span>
                           <span className="text-gray-500 font-bold whitespace-nowrap">x{item.quantity} | {item.price.toLocaleString()} đ</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

const LoginPage = ({ onLogin, onNavigate }: any) => {
  const [email, setEmail] = useState('admin@3aeshop.com');
  const [password, setPassword] = useState('admin123');
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-6 bg-[radial-gradient(circle_at_50%_50%,_#1a1a20_0%,_#0a0a0c_100%)]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-gaming-card p-10 rounded-2xl border-2 border-white/5 shadow-2xl"
      >
        <h2 className="text-3xl font-display font-extrabold mb-8 italic text-center uppercase tracking-tighter">
          {isRegister ? 'ĐĂNG KÝ' : 'ĐĂNG NHẬP'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {isRegister && (
             <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2">Họ và tên</label>
                <input className="w-full bg-white/5 border border-white/10 p-4 rounded outline-none focus:border-gaming-primary" placeholder="Gamer XYZ" />
             </div>
          )}
          <div>
            <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2">Email</label>
            <input 
              className="w-full bg-white/5 border border-white/10 p-4 rounded outline-none focus:border-gaming-primary" 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="gamer@3aeshop.com" 
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-gray-500 uppercase mb-2">Mật khẩu</label>
            <input 
              className="w-full bg-white/5 border border-white/10 p-4 rounded outline-none focus:border-gaming-primary" 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••" 
            />
          </div>
          <button className="w-full bg-gaming-primary py-4 rounded font-display font-extrabold text-lg glow-primary uppercase transition-transform active:scale-95 italic">
            XÁC NHẬN
          </button>
        </form>
        <div className="mt-8 text-center text-gray-500 text-sm">
          {isRegister ? 'Đã có tài khoản?' : 'Chưa có tài khoản?'} {' '}
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="text-gaming-secondary hover:underline font-bold"
          >
            {isRegister ? 'Đăng nhập ngay' : 'Tham gia ngay'}
          </button>
        </div>
        <div className="mt-6 p-4 bg-white/5 rounded-lg border border-dashed border-white/10 text-[10px] font-mono text-gray-400">
           💡 TEST ADMIN: admin@3aeshop.com / admin123
        </div>
      </motion.div>
    </div>
  );
};

const QRCodePayment = ({ order, onFinish }: { order: Order, onFinish: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className="pt-24 min-h-screen max-w-2xl mx-auto px-6 pb-20 flex flex-col items-center"
  >
    <div className="bg-gaming-card p-10 rounded-3xl border border-white/10 shadow-2xl w-full text-center">
      <div className="mb-8">
        <h2 className="text-3xl font-display font-black italic uppercase text-gaming-primary mb-2">QUÉT MÃ THANH TOÁN</h2>
        <p className="text-gray-400 text-sm font-bold italic uppercase tracking-widest">Đơn hàng: {order.id}</p>
      </div>

      <div className="bg-white p-6 rounded-2xl mb-8 flex justify-center shadow-[0_0_50px_rgba(255,255,255,0.1)]">
        {/* Using the user provided image representation or a placeholder that looks like the real one */}
        <div className="relative group">
          <img 
            src="https://raw.githubusercontent.com/ais-studio/assets/main/vietinbank-qr.png" 
            alt="VietinBank QR" 
            className="w-64 h-auto"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=vietinbank-pay-ha-quang-dung-103881088631';
            }}
          />
          <div className="absolute inset-0 border-4 border-gaming-primary/20 rounded-lg pointer-events-none group-hover:border-gaming-primary/50 transition-all"></div>
        </div>
      </div>

      <div className="space-y-4 mb-10 text-left bg-white/5 p-6 rounded-xl border border-white/5">
        <div className="flex justify-between border-b border-white/5 pb-2">
          <span className="text-gray-500 text-xs font-bold uppercase italic tracking-widest">Chủ tài khoản</span>
          <span className="text-white font-display font-black italic uppercase">HA QUANG DUNG</span>
        </div>
        <div className="flex justify-between border-b border-white/5 pb-2">
          <span className="text-gray-500 text-xs font-bold uppercase italic tracking-widest">Số tài khoản</span>
          <span className="text-white font-mono font-bold tracking-widest">103881088631</span>
        </div>
        <div className="flex justify-between border-b border-white/5 pb-2">
          <span className="text-gray-500 text-xs font-bold uppercase italic tracking-widest">Ngân hàng</span>
          <span className="text-white font-bold italic uppercase">VietinBank</span>
        </div>
        <div className="flex justify-between pt-2">
          <span className="text-gray-500 text-xs font-bold uppercase italic tracking-widest">Số tiền</span>
          <span className="text-2xl font-display font-black text-gaming-primary italic">{order.total.toLocaleString()} đ</span>
        </div>
      </div>

      <div className="bg-gaming-primary/10 p-4 rounded-xl border border-gaming-primary/20 mb-10">
        <p className="text-[10px] text-gaming-primary font-black uppercase italic tracking-tighter leading-tight">
          Nội dung chuyển khoản: <span className="text-white bg-gaming-primary/20 px-2 py-1 rounded ml-1">3AESHOP {order.id.split('-')[1]}</span>
        </p>
      </div>

      <button 
        onClick={onFinish}
        className="w-full bg-gaming-primary text-gaming-dark py-4 rounded-xl font-display font-black text-xl italic hover:scale-105 transition-all glow-primary"
      >
        HOÀN TẤT THANH TOÁN
      </button>
    </div>
    
    <p className="mt-8 text-gray-500 text-xs font-bold italic text-center max-w-md">
      Sau khi chuyển khoản thành công, hệ thống sẽ tự động xác nhận đơn hàng của bạn trong vòng 5-10 phút.
    </p>
  </motion.div>
);

export default function App() {
  const [page, setPage] = useState('home');
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<UserType | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
      
    fetch('/api/orders')
      .then(res => res.json())
      .then(data => setOrders(data));

    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
    
    const savedCart = localStorage.getItem('cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const handleLogin = async (email, password) => {
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
        setPage('home');
      } else {
        alert("Thông tin đăng nhập không chính xác!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setPage('home');
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    alert(`Đã thêm ${product.name} vào giỏ hàng!`);
  };

  const updateCartQuantity = (id: string, q: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: q } : item));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const placeOrder = async (shippingInfo: ShippingInfo) => {
    const total = cart.reduce((a, b) => a + (b.price * b.quantity), 0);
    const orderData = {
      userId: user?.id || null,
      items: cart,
      total,
      shippingInfo
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      if (res.ok) {
        const newOrder = await res.json();
        setOrders([...orders, newOrder]);
        setCurrentOrder(newOrder);
        setCart([]);
        setPage('payment');
      }
    } catch (err) {
      console.error(err);
      alert("Đã xảy ra lỗi khi đặt hàng. Vui lòng thử lại!");
    }
  };

  // Admin Actions
  const addProduct = async (p) => {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(p)
    });
    const newP = await res.json();
    setProducts([...products, newP]);
  };

  const editProduct = async (id, p) => {
    const res = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(p)
    });
    const updatedP = await res.json();
    setProducts(products.map(old => old.id === id ? updatedP : old));
  };

  const deleteProduct = async (id) => {
    await fetch(`/api/products/${id}`, { method: 'DELETE' });
    setProducts(products.filter(p => p.id !== id));
  };

  const updateOrderStatus = async (id, status) => {
    const res = await fetch(`/api/orders/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    const updatedO = await res.json();
    setOrders(orders.map(old => old.id === id ? updatedO : old));
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <Navbar 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
        user={user} 
        onLogout={logout} 
        onNavigate={setPage}
      />

      <main>
        {page === 'home' && (
          <>
            <Hero onExplore={() => setPage('products')} />
            
            {/* Brands Showcase */}
            <section className="bg-gaming-dark py-12 border-y border-white/5 bg-white/2">
               <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center gap-8 opacity-40 grayscale group hover:grayscale-0 transition-all">
                  {['ASUS', 'ROG', 'MSI', 'ACER', 'HP', 'DELL', 'LENOVO'].map(brand => (
                    <span key={brand} className="text-3xl font-display font-black tracking-tighter hover:text-gaming-primary cursor-default">{brand}</span>
                  ))}
               </div>
            </section>

            <section className="bg-gaming-dark py-20 px-6">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                  <div>
                    <span className="text-gaming-primary font-display font-black uppercase tracking-widest text-[10px] mb-2 block italic">Sản phẩm nổi bật</span>
                    <h2 className="text-4xl md:text-5xl font-display font-extrabold italic uppercase tracking-tighter leading-none">THỐNG TRỊ <br /> TRÒ CHƠI</h2>
                  </div>
                  <div className="flex items-center gap-4 text-gray-400 text-sm font-bold uppercase">
                     <span>Best Sellers</span>
                     <div className="w-2 h-2 bg-gaming-primary glow-primary rounded-full animate-pulse" />
                     <span>High Refresh Rate</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products.slice(0, 3).map(p => (
                    <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
                  ))}
                </div>
                <div className="mt-16 text-center">
                  <button 
                    onClick={() => setPage('products')}
                    className="border border-white/20 hover:border-gaming-primary px-10 py-4 rounded font-display font-extrabold uppercase tracking-widest hover:bg-gaming-primary/10 transition-all italic shadow-2xl"
                  >
                    Xem tất cả sản phẩm
                  </button>
                </div>
              </div>
            </section>
            
            {/* Promotion Section */}
            <section className="py-20 px-6">
               <div className="max-w-7xl mx-auto bg-gradient-to-r from-gaming-primary to-gaming-primary/50 p-12 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden group shadow-2xl">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                  <div className="z-10">
                    <h2 className="text-5xl font-display font-extrabold italic uppercase mb-4 leading-none">GIẢM ĐẾN 30%</h2>
                    <p className="text-white/80 font-bold mb-8 italic">Dành cho bộ sưu tập RTX 40 Series mới nhất</p>
                    <button onClick={() => setPage('products')} className="bg-white text-gaming-primary px-8 py-4 rounded font-display font-extrabold italic uppercase hover:scale-105 transition-all shadow-xl">Nhận ưu đãi ngay</button>
                  </div>
                  <div className="z-10 bg-gaming-dark/30 backdrop-blur p-4 rounded-2xl transform rotate-3 group-hover:rotate-0 transition-transform shadow-2xl border border-white/10">
                     <Laptop size={120} className="text-white" />
                  </div>
               </div>
            </section>

            {/* Features Section */}
            <section className="bg-gaming-card py-20 border-y border-white/5">
               <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                  <div className="flex flex-col items-center text-center">
                     <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-gaming-primary mb-6 shadow-glow border border-white/5">
                        <ShieldCheck size={32} />
                     </div>
                     <h4 className="font-display font-bold mb-2 uppercase italic tracking-widest">BẢO HÀNH CHÍNH HÃNG</h4>
                     <p className="text-xs text-gray-500 leading-relaxed font-bold italic">Cam kết 100% hàng chính hãng, bảo hành lên đến 24 tháng.</p>
                  </div>
                  <div className="flex flex-col items-center text-center">
                     <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-gaming-secondary mb-6 shadow-glow border border-white/5">
                        <Zap size={32} />
                     </div>
                     <h4 className="font-display font-bold mb-2 uppercase italic tracking-widest">SIÊU TỐC ĐỘ</h4>
                     <p className="text-xs text-gray-500 leading-relaxed font-bold italic">Hỗ trợ cài đặt phần mềm và vệ sinh laptop định kỳ trọn đời máy.</p>
                  </div>
                   <div className="flex flex-col items-center text-center">
                     <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-orange-500 mb-6 shadow-glow border border-white/5">
                        <Monitor size={32} />
                     </div>
                     <h4 className="font-display font-bold mb-2 uppercase italic tracking-widest">MÀN HÌNH CHUẨN MÀU</h4>
                     <p className="text-xs text-gray-500 leading-relaxed font-bold italic">Trải nghiệm hình ảnh tuyệt đỉnh với tần số quét 240Hz+.</p>
                  </div>
                   <div className="flex flex-col items-center text-center">
                     <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-green-500 mb-6 shadow-glow border border-white/5">
                        <User size={32} />
                     </div>
                     <h4 className="font-display font-bold mb-2 uppercase italic tracking-widest">HỖ TRỢ 24/7</h4>
                     <p className="text-xs text-gray-500 leading-relaxed font-bold italic">Đội ngũ kỹ thuật chuyên nghiệp hỗ trợ giải đáp mọi thắc mắc.</p>
                  </div>
               </div>
            </section>
          </>
        )}

        {page === 'products' && (
          <div className="pt-24 px-6 max-w-7xl mx-auto pb-20">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 bg-gaming-card p-6 rounded-xl border border-white/5 shadow-2xl">
               <h2 className="text-3xl font-display font-extrabold italic uppercase border-l-4 border-gaming-primary pl-4 shrink-0">SẢN PHẨM</h2>
               <div className="relative w-full max-w-xl">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                 <input 
                   className="w-full bg-white/5 border border-white/10 pl-12 pr-4 py-3 rounded-full outline-none focus:border-gaming-primary focus:bg-white/10 transition-all font-semibold italic"
                   placeholder="Tìm kiếm laptop, cpu, gpu..."
                   value={search}
                   onChange={e => setSearch(e.target.value)}
                 />
               </div>
               <div className="flex gap-2 min-w-max">
                  {['Tất cả', 'ASUS', 'MSI', 'Acer'].map(brand => (
                    <button 
                      key={brand}
                      onClick={() => setSearch(brand === 'Tất cả' ? '' : brand)}
                      className={`px-5 py-2.5 rounded-full text-[10px] font-display font-bold transition-all border uppercase tracking-widest ${search === (brand === 'Tất cả' ? '' : brand) ? 'bg-gaming-primary border-gaming-primary text-white glow-primary' : 'border-white/10 hover:border-white/30 text-gray-500'}`}
                    >
                      {brand}
                    </button>
                  ))}
               </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(p => (
                <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
              ))}
            </div>
          </div>
        )}

        {page === 'cart' && <Cart items={cart} onUpdate={updateCartQuantity} onRemove={removeFromCart} onCheckout={placeOrder} user={user} />}
        
        {page === 'payment' && currentOrder && <QRCodePayment order={currentOrder} onFinish={() => setPage('home')} />}

        {page === 'admin' && user?.role === 'admin' && (
          <AdminPanel 
            products={products} 
            orders={orders}
            onAdd={addProduct} 
            onEdit={editProduct} 
            onDelete={deleteProduct} 
            onUpdateOrderStatus={updateOrderStatus}
          />
        )}

        {page === 'login' && <LoginPage onLogin={handleLogin} onNavigate={setPage} />}
      </main>

      <footer className="bg-gaming-dark border-t border-white/5 pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
             <div className="text-3xl font-display font-bold text-white mb-6 flex items-center gap-2">
                <div className="w-12 h-12 bg-gaming-primary rounded flex items-center justify-center glow-primary italic">3</div>
                <span className="tracking-tighter uppercase italic">AE<span className="text-gaming-primary underline underline-offset-4">SHOP</span></span>
             </div>
             <p className="text-gray-500 max-w-sm mb-8 leading-relaxed">
               Hệ thống bán lẻ Laptop Gaming số 1 Việt Nam. Đưa trải nghiệm gaming của bạn lên một tầm cao mới với những thiết bị mạnh mẽ nhất.
             </p>
             <div className="flex gap-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gaming-primary hover:text-white transition-all cursor-pointer">
                    <Zap size={18} />
                  </div>
                ))}
             </div>
          </div>
          <div>
            <h4 className="font-display font-bold mb-6 text-gaming-secondary uppercase tracking-widest text-sm italic">DANH MỤC</h4>
            <ul className="space-y-4 text-gray-400 text-sm font-semibold">
              <li className="hover:text-gaming-primary cursor-pointer transition-colors">Laptop ASUS</li>
              <li className="hover:text-gaming-primary cursor-pointer transition-colors">Laptop MSI</li>
              <li className="hover:text-gaming-primary cursor-pointer transition-colors">Laptop Acer</li>
              <li className="hover:text-gaming-primary cursor-pointer transition-colors">Linh kiện & Phụ kiện</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold mb-6 text-gaming-secondary uppercase tracking-widest text-sm italic">LIÊN HỆ</h4>
            <p className="text-gray-400 text-sm font-semibold mb-4 italic">
               📍 Phan Đăng Lưu, An Dương, Hải Phòng 
            </p>
            <p className="text-gray-400 text-sm font-semibold mb-4 italic">
               📞 Hotline: 0382493069
            </p>
            <p className="text-gray-400 text-sm font-semibold italic">
               📧 Email: lengmanh2332@gmail.com
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 text-center text-gray-600 text-[10px] font-mono uppercase tracking-[0.2em]">
          &copy; 2026 3AESHOP - DESIGNED FOR GAMERS BY GAMERS
        </div>
      </footer>
    </div>
  );
}
