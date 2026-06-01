import React, { useRef, useState } from "react";
import {
  IceCream,
  Snowflake,
  Droplets,
  Box,
  ShoppingBag,
  MessageCircle,
  MapPin,
  Instagram,
  Check,
  Plus,
  Minus,
  ChevronRight,
  Shield,
  Truck,
  ArrowUpRight,
  User,
} from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import ShinyText from "./components/ShinyText";
import ContactCarousel, { ContactItem } from "./components/ContactCarousel";

// --- Types & Config ---
interface Product {
  id: string;
  name: string;
  packageInfo: string;
  price: number;
  image: string;
  tierLimitQty?: number;
  tierPrice?: number;
}

const getProductUnitPrice = (product: Product, quantity: number) => {
  if (product.tierLimitQty !== undefined && product.tierPrice !== undefined && quantity > product.tierLimitQty) {
    return product.tierPrice;
  }
  return product.price;
};

const PRODUCTS: Product[] = [
  {
    id: "cube",
    name: "Es Kristal 5 Kg",
    packageInfo: "Order > 1 kantong @ Rp 6.000",
    price: 7000,
    image: "/krilstal5kg.png",
    tierLimitQty: 1,
    tierPrice: 6000,
  },
  {
    id: "crushed",
    name: "Es Kristal 10 Kg",
    packageInfo: "Order > 8 kantong @ Rp 10.000",
    price: 12000,
    image: "/kristal10kg.jpg",
    tierLimitQty: 8,
    tierPrice: 10000,
  },
  {
    id: "sphere",
    name: "Es Serut 5 Kg",
    packageInfo: "Kemasan Serut / 5 kg",
    price: 7000,
    image: "/esserut.png",
  },
];

const PARTNERS = [
  { name: "Robokop", avatar: "/robokop.jpg" },
  { name: "Atap Langit", avatar: "/ataplangit.jpg" },
  { name: "Budiman", avatar: "/budiman.jpg" },
  { name: "Quatro Cafe", avatar: "/quatro.jpg" },
];

const VALUE_PROPS = [
  { Icon: IceCream, text: "Crystal cubes", desc: "Higienis berbentuk tabung/cube sempurna" },
  { Icon: Snowflake, text: "Slow-melt", desc: "Suhu super dingin agar es tahan lama luar ruangan" },
  { Icon: Droplets, text: "Filtered clean", desc: "Filter multi-tahap menjamin kemurnian 100%" },
  { Icon: Box, text: "Bulk packs", desc: "Tersedia kuantitas besar untuk katering & resto" },
];

const CONTACT_ITEMS: ContactItem[] = [
  {
    id: "whatsapp",
    title: "WhatsApp Direct",
    description: "Respons cepat untuk pemesanan, kustomisasi jadwal, & info pasokan katering.",
    subtitle: "+62 851-6566-0498",
    link: "https://wa.me/6285165660498?text=Halo%20Es%20Trus,%20saya%20ingin%20bertanya%20mengenai%20produk%20Anda.",
    type: "whatsapp",
    color: "#25D366",
    bgColor: "#ffffff"
  },
  {
    id: "instagram",
    title: "Official Instagram",
    description: "Ikuti kami untuk pembaruan pabrik, galeri kebersihan es batu, & review mitra.",
    subtitle: "@es_trus_",
    link: "https://www.instagram.com/es_trus_?igsh=Z2Y0cWc2bWE2dW1p",
    type: "instagram",
    color: "#E1306C",
    bgColor: "#ffffff"
  },
  {
    id: "maps",
    title: "Alamat Utama",
    description: "Jl. Gg. Mas Cilik, Jl. Kranji Gang Mas Cilik No.34, Brubahan, Purwanegara, Kec. Purwokerto Tim., Kabupaten Banyumas, Jawa Tengah 53116.",
    subtitle: "Lihat di Google Maps",
    link: "https://www.google.com/maps/search/?api=1&query=Jl.+Gg.+Mas+Cilik,+Jl.+Kranji+Gang+Mas+Cilik+No.34,+Brubahan,+Purwanegara,+Kec.+Purwokerto+Tim.,+Kabupaten+Banyumas,+Jawa+Tengah+53116",
    type: "maps",
    color: "#0ea5e9",
    bgColor: "#ffffff"
  }
];

// --- Sub-components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.nav
      layout
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        y: { duration: 0.6 },
        opacity: { duration: 0.6 },
        layout: { type: "spring", stiffness: 200, damping: 25 }
      }}
      className={`sticky z-50 mx-auto backdrop-blur-xl ${isScrolled
          ? "top-4 w-[85%] sm:w-[90%] max-w-5xl bg-white/35 border border-white/35 shadow-xs px-4 sm:px-6 py-2 sm:py-3 rounded-full"
          : "top-0 w-full bg-white/60 border-b border-slate-200/50 shadow-none px-6 sm:px-12 py-3 sm:py-4 rounded-none"
        }`}
    >
      <div className="w-full flex justify-between items-center">
        <a href="#" className="flex items-center group">
          <img
            src="/estrushitam.svg"
            alt="Es Trus Logo"
            className={`w-auto object-contain transition-all duration-500 group-hover:scale-105 ${isScrolled ? "h-7 sm:h-9" : "h-8 sm:h-10"
              }`}
          />
        </a>
        <div
          className={`flex items-center font-medium transition-all duration-500 ${isScrolled ? "gap-4 sm:gap-6 text-xs sm:text-sm" : "gap-5 sm:gap-8 text-xs sm:text-sm"
            }`}
        >
          <a href="#products" className="text-gray-600 hover:text-blue-600 transition-colors">
            Products
          </a>
          <a href="#partners" className="text-gray-600 hover:text-blue-600 transition-colors">
            Partners
          </a>
          <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors">
            Contact
          </a>
          <button
            onClick={() => {
              const el = document.getElementById("calculator");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-white bg-sky-600 hover:bg-emerald-600 transition-all duration-300 hover:scale-[1.03] rounded-full font-semibold shadow-sm hover:shadow-md hover:shadow-emerald-100/40 cursor-pointer"
          >
            <ShoppingBag size={13} />
            Pesan Cepat
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 500], [0, -50]);
  const opacityText = useTransform(scrollY, [0, 400], [1, 0]);
  const yBg = useTransform(scrollY, [0, 500], [0, 80]);

  return (
    <div className="text-center py-10 sm:py-20 px-4 relative overflow-hidden">
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 bg-radial-gradient from-sky-200/40 via-blue-50/10 to-transparent -z-10"
      />
      <motion.div
        style={{ y: yText, opacity: opacityText }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-3xl mx-auto space-y-6"
      >
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
          Crystal clear ice. <br />
          <ShinyText
            text="Minimalis. Premium. Pure."
            speed={2}
            color="#0284c7"
            shineColor="#ffffff"
            className="font-black"
          />
        </h1>
        <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto font-normal leading-relaxed">
          Diproduksi dari air bermutu tinggi melalui filtrasi steril tanpa sentuhan tangan. Menjaga kesegaran minuman bisnis Anda 100% aman dan higienis.
        </p>
        <div className="flex flex-wrap justify-center items-center gap-3 pt-4 px-4">
          <button
            onClick={() => {
              const el = document.getElementById("calculator");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-6 py-3 sm:px-8 sm:py-4 bg-sky-600 text-white hover:bg-emerald-600 text-xs sm:text-sm font-bold rounded-full shadow-lg hover:shadow-xl hover:shadow-emerald-100/40 transition-all hover:-translate-y-0.5 duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            Pesan sekarang
            <ChevronRight size={16} />
          </button>
          <button
            onClick={() => {
              const el = document.getElementById("products");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-6 py-3 sm:px-8 sm:py-4 bg-white/80 text-sky-850 hover:bg-sky-100/80 hover:text-sky-900 hover:border-sky-300 text-xs sm:text-sm font-semibold rounded-full border border-sky-150/85 shadow-xs transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 hover:shadow-sm flex items-center justify-center cursor-pointer"
          >
            Lihat Produk
          </button>
        </div>

      </motion.div>
    </div>
  );
};



const FeatureSection = ({
  title,
  description,
  reverse = false,
  imageSrc,
  tag,
  icon: Icon,
}: {
  title: string;
  description: string;
  reverse?: boolean;
  imageSrc: string;
  tag?: string;
  icon?: React.ComponentType<{ className?: string; size?: number }>;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className={`flex flex-col ${reverse ? "md:flex-row-reverse" : "md:flex-row"
        } items-center gap-6 sm:gap-12 py-4 sm:py-8`}
    >
      <div className="flex-1 space-y-4">
        {tag && (
          <span className="inline-flex items-center gap-1.5 bg-sky-50 text-sky-700 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider border border-sky-100/60 shadow-xs">
            {Icon && <Icon className="mr-1 inline text-sky-500" size={13} />}
            {tag}
          </span>
        )}
        <h2 className="text-3xl font-black tracking-tight text-slate-900">{title}</h2>
        <p className="text-slate-600 leading-relaxed text-sm sm:text-base whitespace-pre-line font-normal">
          {description}
        </p>
      </div>
      <div className="flex-1 w-full">
        <div className="w-full aspect-[4/3] bg-sky-50/50 rounded-[2.5rem] overflow-hidden relative shadow-md border border-sky-100/60 group">
          <img
            src={imageSrc}
            alt={title}
            className={`w-full h-full ${imageSrc.includes("halal.png") ? "object-contain bg-white p-6" : "object-cover"} group-hover:scale-105 transition-transform duration-700`}
            referrerPolicy="no-referrer"
          />
          {!imageSrc.includes("halal.png") && (
            <div className="absolute inset-0 bg-gradient-to-t from-sky-900/10 via-transparent to-transparent" />
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Footer = () => (
  <footer className="py-6 border-t border-sky-100 mt-4 text-center text-xs text-slate-400 space-y-2">
    <p className="font-bold text-slate-500 text-sm">Es Trus Purwokerto</p>
    <p>© {new Date().getFullYear()} Es Trus®. All rights reserved.</p>
    <p>Premium Crystalline Products • Purwokerto, Jawa Tengah</p>
  </footer>
);

const getSoftColor = (color: string) => {
  if (color === '#25D366') return 'rgba(37, 211, 102, 0.12)';
  if (color === '#E1306C') return 'rgba(225, 48, 108, 0.12)';
  if (color === '#0ea5e9') return 'rgba(14, 165, 233, 0.12)';
  return 'rgba(2, 132, 199, 0.05)';
};

const ContactCard = ({ item }: { item: typeof CONTACT_ITEMS[0]; key?: React.Key }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group rounded-[1.5rem] border border-sky-100/40 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between p-6 sm:p-8 min-h-[300px] hover:-translate-y-1 relative overflow-hidden"
      style={{ backgroundColor: item.bgColor }}
    >
      {/* 45-degree Soft Gradient Hover Overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: `linear-gradient(to top right, ${getSoftColor(item.color)} 0%, #ffffff 100%)`
        }}
      />

      <div className="relative z-10 flex flex-col h-full justify-between flex-1">
        {/* Header containing icon and link bubble */}
        <div className="flex justify-between items-start w-full">
          {item.type === 'whatsapp' ? (
            <img src="/wa.png" alt="WhatsApp" className="w-14 h-14 object-contain" />
          ) : item.type === 'instagram' ? (
            <Instagram size={38} strokeWidth={1.5} style={{ color: item.color }} />
          ) : (
            <MapPin size={38} strokeWidth={1.5} style={{ color: item.color }} />
          )}

          <div className="p-2.5 rounded-full bg-white/80 border border-sky-100/40 text-slate-700 shadow-2xs group-hover:bg-black group-hover:text-white group-hover:border-transparent transition-all duration-300">
            <ArrowUpRight size={18} strokeWidth={2.5} />
          </div>
        </div>

        {/* Text Area */}
        <div className="mt-6 flex-1 flex flex-col justify-end">
          <h3 className="text-xl font-black tracking-tight text-slate-900 leading-tight">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed mt-2 line-clamp-3">
            {item.description}
          </p>
        </div>

        {/* Accent Footer */}
        <div className="mt-6 pt-4 border-t border-slate-200/40 flex justify-between items-center w-full">
          <span className="text-xs sm:text-sm font-black text-slate-800 tracking-tight truncate max-w-[170px]">
            {item.subtitle}
          </span>
          <span
            className="text-xs font-black px-4 py-2 rounded-full border shadow-5xs transition-all duration-300 pointer-events-none backdrop-blur-md"
            style={{
              backgroundColor: isHovered ? item.color : 'rgba(255, 255, 255, 0.45)',
              color: isHovered ? '#ffffff' : item.color,
              borderColor: isHovered ? item.color : 'rgba(255, 255, 255, 0.65)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)'
            }}
          >
            {item.type === 'whatsapp' ? 'Kirim Chat' : item.type === 'instagram' ? 'Buka Instagram' : 'Lihat Rute'}
          </span>
        </div>
      </div>
    </a>
  );
};

// --- Main Page Component ---

export default function App() {
  const { scrollY } = useScroll();
  const yVideo = useTransform(scrollY, [0, 800], [-60, 60]);

  const [quantities, setQuantities] = useState<{ [key: string]: number }>({
    cube: 0,
    crushed: 0,
    sphere: 0,
  });
  const [customerName, setCustomerName] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch((err) => {
        console.warn("Autoplay failed:", err);
      });
    }
  }, []);
  const [address, setAddress] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");
  const [notes, setNotes] = useState("");
  const [showErrors, setShowErrors] = useState(false);

  // Get current date in local YYYY-MM-DD format
  const todayStr = React.useMemo(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  const [currentTimeStr, setCurrentTimeStr] = useState("");

  React.useEffect(() => {
    const updateCurrentTime = () => {
      const today = new Date();
      const hh = String(today.getHours()).padStart(2, '0');
      const mm = String(today.getMinutes()).padStart(2, '0');
      setCurrentTimeStr(`${hh}:${mm}`);
    };
    updateCurrentTime();
    const interval = setInterval(updateCurrentTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const isDateInvalid = deliveryDate ? deliveryDate < todayStr : false;
  const isTimeInvalid = deliveryDate === todayStr && deliveryTime ? deliveryTime < currentTimeStr : false;

  const updateQuantity = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, prev[id] + delta),
    }));
  };

  const calculateTotal = () => {
    return PRODUCTS.reduce((sum, item) => {
      const qty = quantities[item.id] || 0;
      const unitPrice = getProductUnitPrice(item, qty);
      return sum + unitPrice * qty;
    }, 0);
  };

  const formatIndonesianDate = (dateStr: string, timeStr: string) => {
    if (!dateStr) return "-";
    try {
      const months = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
      ];
      const [year, month, day] = dateStr.split("-");
      const monthName = months[parseInt(month, 10) - 1] || month;
      const formattedDate = `${parseInt(day, 10)} ${monthName} ${year}`;
      const formattedTime = timeStr ? ` pukul ${timeStr}` : "";
      return `${formattedDate}${formattedTime}`;
    } catch (e) {
      return `${dateStr} ${timeStr}`;
    }
  };

  const getWhatsAppLink = () => {
    const selectedItems = PRODUCTS.filter((item) => quantities[item.id] > 0);
    const total = calculateTotal();

    let itemsText = "";
    selectedItems.forEach((item) => {
      const qty = quantities[item.id] || 0;
      const unitPrice = getProductUnitPrice(item, qty);
      const isTierActive = item.tierLimitQty !== undefined && qty > item.tierLimitQty;
      itemsText += `- ${item.name} (${qty} Pack) @ Rp ${unitPrice.toLocaleString("id-ID")}${isTierActive ? " (Promo Tier)" : ""} \n`;
    });

    const isPurwokerto = address.toLowerCase().includes("purwokerto") || address.length < 5;

    const text = `Halo Es Trus, saya ingin memesan produk es kristal:

Nama Pembeli: ${customerName || "-"}
${itemsText}
Total Pembayaran: Rp ${total.toLocaleString("id-ID")}
${isPurwokerto ? "Pengiriman: Purwokerto (Gratis Ongkir!)\n" : ""}
Alamat Pengiriman: ${address || "-"}
Waktu Pengantaran: ${formatIndonesianDate(deliveryDate, deliveryTime)}
Catatan Tambahan: ${notes || "-"}

Mohon diproses untuk jadwal pengiriman terdekat. Terima kasih!`;

    return `https://wa.me/6285165660498?text=${encodeURIComponent(text)}`;
  };

  const handleCheckout = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !address.trim() || !deliveryDate || !deliveryTime || isDateInvalid || isTimeInvalid) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    window.open(getWhatsAppLink(), "_blank", "noopener,noreferrer");
  };

  const hasSelectedItems = PRODUCTS.some((item) => (quantities[item.id] || 0) > 0);

  return (
    <div className="min-h-screen text-slate-950">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 overflow-hidden">
        <Hero />

        {/* Top Large Assets */}
        <div className="space-y-4 sm:space-y-8 mb-10 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full min-h-[420px] md:min-h-[auto] md:aspect-video bg-sky-50 rounded-[2.5rem] overflow-hidden relative shadow-lg border border-sky-100/60 flex flex-col justify-end"
          >
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
              <motion.video
                ref={videoRef}
                src="/hero-video.mp4"
                autoPlay
                loop
                muted
                playsInline
                style={{ y: yVideo }}
                className="w-full h-[120%] object-cover object-center scale-[1.3] md:scale-[1.15] brightness-90 contrast-[1.03] absolute -top-[10%]"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="absolute inset-0 z-10 bg-gradient-to-t from-sky-950/90 via-sky-950/45 to-transparent pointer-events-none" />

            <div className="relative z-20 p-6 sm:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-end gap-6 w-full">
              <div className="space-y-2">
                <span className="text-[10px] sm:text-xs bg-sky-600 px-3 py-1 rounded-full font-bold uppercase tracking-wider inline-block shadow-sm">
                  Factory Fresh
                </span>
                <p className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight drop-shadow-md leading-tight">
                  Kapasitas Pasokan Tinggi & Higienitas Terjamin
                </p>
                <p className="text-xs sm:text-sm text-sky-100 max-w-lg drop-shadow-xs leading-relaxed">
                  Menggunakan sistem filtrasi air murni terbalik untuk jaminan bebas endapan kemurnian terbaik.
                </p>
              </div>
            </div>
          </motion.div>
        </div>




        {/* Alternating Detail Sections */}
        <div className="space-y-4 sm:space-y-8">
          <FeatureSection
            title="100% Pure Ice"
            tag="HIGIENIS & STERIL"
            icon={Shield}
            description={`Kesehatan pelanggan Anda adalah prioritas utama. Es Trus® diproduksi secara otomatis menggunakan air bersih terfilter tanpa sentuhan tangan manusia, menghasilkan es batu berbentuk tabung (tube) yang 100% murni dan higienis.`}
            imageSrc="/ice.jpg"
          />

          <FeatureSection
            title="Fast Delivery"
            tag="GRATIS ONGKIR PURWOKERTO"
            icon={Truck}
            reverse
            description={`Nikmati layanan gratis ongkir khusus wilayah Purwokerto tanpa syarat minimal pembelian.

Pesan satu kantong atau lebih, kurir kami siap mengantarkannya tepat waktu setiap hari demi menjaga kelangsungan bisnis dan momen spesial Anda.`}
            imageSrc="/delivery.jpeg"
          />

          <FeatureSection
            title="Safe & Certified"
            tag="MUTU TERBAIK & HALAL"
            icon={Check}
            description={`Es Trus® telah terbukti aman, higienis, dan bersertifikasi Halal.

Melalui standardisasi sanitasi dan pemeliharaan alat secara berkala, kami memastikan setiap kantong es batu kristal yang sampai di tangan Anda memiliki kerapatan dingin yang optimal agar lebih lambat mencair.`}
            imageSrc="/halal.png"
          />
        </div>


        {/* Product Catalogue Section */}
        <div id="products" className="py-4 sm:py-8 mt-2 sm:mt-4 scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="mb-2 sm:mb-4 text-center"
          >
            <h2 className="text-3xl font-black tracking-tight mb-2 text-slate-900">Our Products</h2>
            <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
              Pilihan es kristal terbaik untuk kebutuhan bisnis dan konsumsi harian Anda. Klik tombol tambah pada produk pilihan Anda untuk memasukkan ke keranjang belanja.
            </p>
          </motion.div>

          {/* 3-Column Product Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto py-6"
          >
            {PRODUCTS.map((prod) => {
              const qty = quantities[prod.id] || 0;
              const unitPrice = getProductUnitPrice(prod, qty);
              const isTierActive = prod.tierLimitQty !== undefined && qty > prod.tierLimitQty;
              return (
                <motion.div
                  key={prod.id}
                  whileHover={{ y: -10, scale: 1.025 }}
                  className="bg-white/60 backdrop-blur-md rounded-[2rem] border-2 border-sky-100/50 p-4 flex flex-col justify-between shadow-xs hover:shadow-2xl hover:shadow-sky-300/40 hover:border-sky-450 hover:bg-white/80 transition-all duration-300 group"
                >
                  {/* Product Image Section */}
                  <div className="relative w-full aspect-square rounded-[1.5rem] overflow-hidden bg-sky-50/10 border border-sky-100/80 shadow-xs">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sky-950/20 via-transparent to-transparent pointer-events-none" />

                    {/* Click to Add Indicator */}
                    <button
                      onClick={() => updateQuantity(prod.id, 1)}
                      className="absolute top-4 right-4 bg-sky-600/90 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-xs font-black border border-sky-400/30 shadow-md hover:bg-emerald-600 hover:scale-105 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-200/30 transition-all duration-300 cursor-pointer flex items-center gap-1"
                    >
                      <Plus size={13} strokeWidth={3} />
                      <span>Tambah</span>
                    </button>
                  </div>

                  {/* Product Metadata Section */}
                  <div className="flex justify-between items-start pt-4 pb-2 px-1 w-full gap-3">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-extrabold text-sm sm:text-base tracking-tight text-slate-800 truncate">
                        {prod.name}
                      </h3>
                      <p className="text-xs text-slate-400 font-semibold truncate">{prod.packageInfo}</p>
                    </div>
                    <div className="font-black text-sm sm:text-base text-sky-850 whitespace-nowrap flex flex-col items-end gap-0.5 justify-center">
                      {isTierActive ? (
                        <>
                          <span className="line-through text-slate-400 text-[10px] font-medium">Rp {prod.price.toLocaleString("id-ID")}</span>
                          <span className="text-emerald-600 font-bold">Rp {unitPrice.toLocaleString("id-ID")}</span>
                        </>
                      ) : (
                        <span className="font-bold text-slate-900">Rp {prod.price.toLocaleString("id-ID")}</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
        {/* Interactive Ordering Calculator */}
        <div id="calculator" className="py-4 sm:py-6 mt-2 sm:mt-4 scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="p-5 sm:p-8 md:p-12 bg-white/70 backdrop-blur-xl rounded-[2.5rem] border border-sky-100/85 shadow-md grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12"
          >
            <div className="space-y-4 sm:space-y-6">
              <div>
                <span className="text-xs bg-sky-600 text-white px-3 py-1 rounded-full font-bold uppercase tracking-wider mb-2 inline-block">
                  WhatsApp Order Form
                </span>
                <h3 className="text-3xl font-black tracking-tight text-slate-900">Pemesanan Instan</h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                  Pilih tipe es kristal dan kuantitas di bawah. Pesanan Anda akan dikalkulasi secara otomatis dan dikirim melalui chat WhatsApp dalam format yang rapi dan siap dikirim.
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {PRODUCTS.map((prod) => {
                  const qty = quantities[prod.id] || 0;
                  const unitPrice = getProductUnitPrice(prod, qty);
                  const isTierActive = prod.tierLimitQty !== undefined && qty > prod.tierLimitQty;
                  return (
                    <div
                      key={`calc-${prod.id}`}
                      className="flex justify-between items-center bg-white p-4 rounded-2xl border border-sky-100/60 shadow-xs"
                    >
                      <div>
                        <p className="font-bold text-sm text-slate-800">{prod.name}</p>
                        <p className="text-xs text-sky-600 font-semibold flex items-center gap-1.5 flex-wrap">
                          {isTierActive ? (
                            <>
                              <span className="line-through text-slate-400">Rp {prod.price.toLocaleString("id-ID")}</span>
                              <span className="text-emerald-600 font-bold">Rp {unitPrice.toLocaleString("id-ID")} / unit</span>
                              <span className="text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-bold">Promo Tier!</span>
                            </>
                          ) : (
                            <span>Rp {prod.price.toLocaleString("id-ID")} / unit</span>
                          )}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(prod.id, -1)}
                          className="p-1 px-2.5 bg-sky-50/50 hover:bg-sky-100 rounded-lg text-sm transition-colors border border-sky-100/40 text-slate-700"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="font-bold text-sm w-4 text-center text-slate-900">{qty}</span>
                        <button
                          onClick={() => updateQuantity(prod.id, 1)}
                          className="p-1 px-2.5 bg-sky-600 text-white hover:bg-sky-700 rounded-lg text-sm transition-colors shadow-sm"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4 sm:space-y-6 flex flex-col justify-between">
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label htmlFor="nameForm" className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">
                    Nama Penerima / Pembeli <span className="text-rose-500 font-black">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 text-sky-550" size={16} />
                    <input
                      id="nameForm"
                      type="text"
                      placeholder="Masukkan nama lengkap Anda..."
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (e.target.value.trim()) setShowErrors(false);
                      }}
                      className={`w-full pl-11 pr-4 py-3 bg-sky-50/10 rounded-2xl border text-sm focus:outline-hidden shadow-xs text-slate-800 transition-colors ${showErrors && !customerName.trim()
                        ? "border-rose-450 focus:border-rose-500 bg-rose-50/5"
                        : "border-sky-100/80 focus:border-sky-400"
                        }`}
                    />
                  </div>
                  {showErrors && !customerName.trim() && (
                    <span className="text-rose-550 text-xs font-bold mt-1 block">Nama penerima wajib diisi</span>
                  )}
                </div>

                <div>
                  <label htmlFor="addressForm" className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">
                    Alamat Pengantaran (Purwokerto & Sekitarnya) <span className="text-rose-500 font-black">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-3.5 text-sky-550" size={16} />
                    <input
                      id="addressForm"
                      type="text"
                      placeholder="Masukkan alamat lengkap pengiriman utama Anda..."
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (e.target.value.trim()) setShowErrors(false);
                      }}
                      className={`w-full pl-11 pr-4 py-3 bg-sky-50/10 rounded-2xl border text-sm focus:outline-hidden shadow-xs text-slate-800 transition-colors ${showErrors && !address.trim()
                        ? "border-rose-450 focus:border-rose-500 bg-rose-50/5"
                        : "border-sky-100/80 focus:border-sky-400"
                        }`}
                    />
                  </div>
                  {showErrors && !address.trim() && (
                    <span className="text-rose-550 text-xs font-bold mt-1 block">Alamat pengiriman wajib diisi</span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  <label htmlFor="deliveryDateForm" className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Tanggal Pengiriman <span className="text-rose-500 font-black">*</span>
                  </label>
                  <label htmlFor="deliveryTimeForm" className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Jam Pengiriman <span className="text-rose-500 font-black">*</span>
                  </label>

                  <div>
                    <input
                      id="deliveryDateForm"
                      type="date"
                      value={deliveryDate}
                      min={todayStr}
                      onChange={(e) => {
                        setDeliveryDate(e.target.value);
                        if (e.target.value) setShowErrors(false);
                      }}
                      className={`w-full h-[46px] px-4 bg-sky-50/10 rounded-2xl border text-sm focus:outline-hidden shadow-xs text-slate-800 cursor-pointer transition-colors ${showErrors && (!deliveryDate || isDateInvalid)
                        ? "border-rose-450 focus:border-rose-500 bg-rose-50/5"
                        : "border-sky-100/80 focus:border-sky-400"
                        }`}
                    />
                    {showErrors && !deliveryDate && (
                      <span className="text-rose-550 text-xs font-bold mt-1 block">Tanggal wajib diisi</span>
                    )}
                    {showErrors && deliveryDate && isDateInvalid && (
                      <span className="text-rose-550 text-xs font-bold mt-1 block">Tanggal tidak boleh di masa lalu</span>
                    )}
                  </div>

                  <div>
                    <input
                      id="deliveryTimeForm"
                      type="time"
                      value={deliveryTime}
                      min={deliveryDate === todayStr ? currentTimeStr : undefined}
                      onChange={(e) => {
                        setDeliveryTime(e.target.value);
                        if (e.target.value) setShowErrors(false);
                      }}
                      className={`w-full h-[46px] px-4 bg-sky-50/10 rounded-2xl border text-sm focus:outline-hidden shadow-xs text-slate-800 cursor-pointer transition-colors ${showErrors && (!deliveryTime || isTimeInvalid)
                        ? "border-rose-450 focus:border-rose-500 bg-rose-50/5"
                        : "border-sky-100/80 focus:border-sky-400"
                        }`}
                    />
                    {showErrors && !deliveryTime && (
                      <span className="text-rose-550 text-xs font-bold mt-1 block">Jam wajib diisi</span>
                    )}
                    {showErrors && deliveryTime && isTimeInvalid && (
                      <span className="text-rose-550 text-xs font-bold mt-1 block">Jam tidak boleh di masa lalu</span>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="notesForm" className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">
                    Catatan Khusus (Opsional)
                  </label>
                  <textarea
                    id="notesForm"
                    placeholder="Contoh: Titip di warung depan, kirim jam 9 pagi..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={2}
                    className="w-full px-4 py-3 bg-sky-50/10 rounded-2xl border border-sky-100/80 focus:border-sky-400 text-sm focus:outline-hidden shadow-xs text-slate-800 resize-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-sky-100 space-y-4">
                <div className="flex justify-between items-center px-1">
                  <span className="font-bold text-slate-500 text-xs uppercase tracking-wider">Estimasi Total:</span>
                  <span className="text-2xl font-black text-sky-600">
                    Rp {calculateTotal().toLocaleString("id-ID")}
                  </span>
                </div>

                {hasSelectedItems ? (
                  <div className="space-y-2">
                    <button
                      onClick={handleCheckout}
                      className="flex items-center justify-center gap-2 w-full py-4 bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold rounded-2xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 duration-200 cursor-pointer"
                    >
                      <MessageCircle size={18} />
                      Kirim Pesanan ke WhatsApp
                    </button>
                    {showErrors && (
                      <p className="text-xs text-rose-500 font-bold text-center animate-pulse">
                        Mohon isi semua kolom wajib (*) sebelum melanjutkan.
                      </p>
                    )}
                  </div>
                ) : (
                  <details className="w-full bg-sky-50 border border-sky-100/80 rounded-2xl p-4 text-xs text-sky-850 open:bg-sky-100/60 transition-colors">
                    <summary className="font-semibold cursor-pointer select-none text-sky-800">Silakan pilih minimal 1 item produk di atas untuk memesan</summary>
                    <p className="mt-2 text-slate-600 leading-relaxed">
                      Anda bisa menambah produk dengan mengeklik item produk di katalog atau menekan simbol (+) pada kalkulator.
                    </p>
                  </details>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Value Propositions / Icons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 py-6 sm:py-10 text-center border-t border-sky-100 mt-4 sm:mt-6"
        >
          {VALUE_PROPS.map((item, index) => (
            <div key={index} className="flex flex-col items-center space-y-4 group">
              <div className="p-4 bg-white/70 rounded-3xl group-hover:bg-sky-55 transition-colors border border-sky-100/30">
                <item.Icon size={24} className="text-sky-600 group-hover:text-sky-700 transition-colors" strokeWidth={1.5} />
              </div>
              <div className="space-y-1">
                <span className="font-black text-sm block text-slate-800">{item.text}</span>
                <span className="text-[11px] text-slate-500 block max-w-[150px] mx-auto leading-relaxed">
                  {item.desc}
                </span>
              </div>
            </div>
          ))}
        </motion.div>


        {/* Partners / Logos Section */}
        <motion.div
          id="partners"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="relative w-full py-6 sm:py-10 border-t border-sky-100 my-4 sm:my-6 select-none scroll-mt-24"
        >
          <p className="text-center font-bold text-xs uppercase tracking-widest text-slate-400 mb-8">
            Dipercaya oleh Cafe & Culinary Brands Purwokerto
          </p>

          <div className="w-full overflow-hidden flex">
            <div className="animate-marquee-ltr flex items-center gap-16 gap-y-0">
              {/* Track Double for smooth loop */}
              {[...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS].map((partner, i) => (
                <div key={`partner-${i}`} className="shrink-0">
                  <img
                    src={partner.avatar}
                    alt={partner.name}
                    className="w-24 h-24 rounded-full object-cover border-2 border-sky-100/80 shadow-md hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Contact Section */}
        <div id="contact" className="py-6 sm:py-10 border-t border-sky-100 mt-4 sm:mt-6 scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="mb-2 sm:mb-4 text-center"
          >
            <h2 className="text-3xl font-black tracking-tight mb-2 text-slate-900">Hubungi Kami</h2>
            <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
              Ada pertanyaan atau ingin bermitra bisnis jangka panjang? Hubungi kami di bawah ini untuk terhubung langsung.
            </p>
          </motion.div>

          {/* Desktop Grid (shown on md and larger) */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto py-6">
            {CONTACT_ITEMS.map((item) => (
              <ContactCard key={item.id} item={item} />
            ))}
          </div>

          {/* Mobile Carousel (shown on mobile, hidden on md and larger) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8 }}
            className="relative py-4 overflow-visible max-w-full md:hidden"
          >
            <ContactCarousel
              items={CONTACT_ITEMS}
              baseWidth={380}
              autoplay={true}
              autoplayDelay={5000}
              pauseOnHover={true}
              loop={true}
            />
          </motion.div>
        </div>

        <Footer />
      </main>
    </div>
  );
}
