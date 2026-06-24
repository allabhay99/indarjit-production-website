import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Heart,
  Briefcase,
  GraduationCap,
  Music,
  Phone,
  MapPin,
  Mail,
  Instagram,
  CheckCircle,
  Clock,
  Trash2,
  LogOut,
  Settings,
  Plus,
  Send,
  Star,
  ArrowRight,
  Lock,
  Grid,
  Loader2,
  X,
  FileText,
  User,
  Compass,
  Calendar,
  Layers,
  Award,
  Users,
  Globe,
  Camera,
  Film,
  HelpCircle,
  MessageCircle
} from 'lucide-react';
import { GalleryItem, Testimonial, Service, Inquiry, SettingsData, DbData } from './types';
import CinematicIntro from './components/CinematicIntro';
import ImagePreloader from './components/ImagePreloader';
import AiPlanner from './components/AiPlanner';
import FloralVine from './components/FloralVine';
import { motion, useScroll, useTransform } from 'motion/react';
import dbJson from '../data/db.json';

const defaultSettings: SettingsData = {
  title: "Indrajith Productions",
  tagline: "Pure Passion",
  phone: "99648 76106",
  email: "indrajithproductions.mysuru@gmail.com",
  address: "Shri Raghvendra Nilaya, 1093/A, Hootagalli, Hutagalli, Karnataka 570018",
  instagram: "indrajith_productions",
  googleRating: "5.0",
  yearsExperience: "4+",
  eventsCompleted: "200+",
  heroTitle: "Every Moment Deserves to be Eternal",
  heroSubtitle: "Curating bespoke weddings, alumni reunions, and life's most unforgettable celebrations in Mysuru, Karnataka."
};

const galleryContainerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    }
  }
};

const galleryItemVariants = {
  hidden: { opacity: 0, y: 35 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 65,
      damping: 15,
      duration: 0.8
    }
  }
};

const servicesContainerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    }
  }
};

const serviceCardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 70,
      damping: 18,
      duration: 0.8
    }
  }
};

const testimonialsContainerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    }
  }
};

const testimonialCardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 60,
      damping: 16,
      duration: 0.8
    }
  }
};

export default function App() {
  // Parallax Scroll Hooks for premium hero backdrop layering
  const { scrollY } = useScroll();
  const ySilk = useTransform(scrollY, [0, 800], [0, 240]);
  const yDrapes = useTransform(scrollY, [0, 800], [0, 120]);

  const [data, setData] = useState<DbData>({
    gallery: [],
    testimonials: [],
    services: [],
    inquiries: [],
    settings: defaultSettings
  });

  const [loading, setLoading] = useState(true);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [introActive, setIntroActive] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  
  const aboutRef = useRef<HTMLElement>(null);
  
  // Admin Mode States
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Main Event Consultation Form States
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formType, setFormType] = useState('Wedding');
  const [formDate, setFormDate] = useState('');
  const [formVision, setFormVision] = useState('');
  const [formSubmitSuccess, setFormSubmitSuccess] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);

  // Admin Panel states
  const [newGalleryTitle, setNewGalleryTitle] = useState('');
  const [newGalleryCategory, setNewGalleryCategory] = useState('Weddings');
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [newGalleryVideoUrl, setNewGalleryVideoUrl] = useState('');
  const [newGalleryDesc, setNewGalleryDesc] = useState('');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [newTestimonialAuthor, setNewTestimonialAuthor] = useState('');
  const [newTestimonialEvent, setNewTestimonialEvent] = useState('');
  const [newTestimonialStars, setNewTestimonialStars] = useState(5);
  const [newTestimonialText, setNewTestimonialText] = useState('');
  const [editHeroTitle, setEditHeroTitle] = useState('');
  const [editHeroSubtitle, setEditHeroSubtitle] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editInstagram, setEditInstagram] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [adminInquiries, setAdminInquiries] = useState<Inquiry[]>([]);

  // Advanced CMS States
  const [adminTab, setAdminTab] = useState('leads');
  const [adminUser, setAdminUser] = useState<any | null>(null);
  const [usersList, setUsersList] = useState<any[]>([]);
  const [editTitle, setEditTitle] = useState('');
  const [editTagline, setEditTagline] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editGoogleRating, setEditGoogleRating] = useState('');
  const [editYearsExperience, setEditYearsExperience] = useState('');
  const [editEventsCompleted, setEditEventsCompleted] = useState('');
  const [editLogoUrl, setEditLogoUrl] = useState('');
  const [editLogoDarkUrl, setEditLogoDarkUrl] = useState('');
  const [editLogoAnimatedUrl, setEditLogoAnimatedUrl] = useState('');
  const [editLogo3dVideoUrl, setEditLogo3dVideoUrl] = useState('');
  const [editLogoIntroDisabled, setEditLogoIntroDisabled] = useState(false);
  const [editHeroVideoUrl, setEditHeroVideoUrl] = useState('');
  const [editHeroVideoMobileUrl, setEditHeroVideoMobileUrl] = useState('');
  const [editHeroVideoAutoplay, setEditHeroVideoAutoplay] = useState(true);
  const [editHeroVideoDisabled, setEditHeroVideoDisabled] = useState(false);

  // Services CRUD Form States
  const [newServiceName, setNewServiceName] = useState('');
  const [newServiceIcon, setNewServiceIcon] = useState('Heart');
  const [newServiceDesc, setNewServiceDesc] = useState('');
  const [newServiceFeatures, setNewServiceFeatures] = useState('');
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);

  // Auth fields
  const [authEmail, setAuthEmail] = useState('');
  const [isSignUpMode, setIsSignUpMode] = useState(false);

  // Load and Save local database
  const saveToLocalStorage = (updated: DbData) => {
    localStorage.setItem('indrajith_db_v2', JSON.stringify(updated));
  };

  const getInitialDbData = (): DbData => {
    const saved = localStorage.getItem('indrajith_db_v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.gallery && parsed.testimonials && parsed.services && parsed.settings) {
          return parsed;
        }
      } catch (e) {
        console.error("Local storage parse error:", e);
      }
    }
    // Fallback to dbJson
    return {
      gallery: dbJson.gallery || [],
      testimonials: dbJson.testimonials || [],
      services: dbJson.services || [],
      inquiries: dbJson.inquiries || [],
      settings: { ...defaultSettings, ...dbJson.settings }
    };
  };

  // Fetch all database data
  const fetchData = async (overrideToken?: string | null) => {
    const token = overrideToken !== undefined ? overrideToken : (adminToken || localStorage.getItem('indrajith_token'));
    setLoading(true);
    try {
      const json = getInitialDbData();
      setData(json);
      
      if (token) {
        setAdminUser({ id: 'local-admin', email: 'admin@local.com', role: 'super_admin', created_at: '' });
        setIsAdmin(true);
        setAdminToken(token);
      } else {
        setAdminUser(null);
        setIsAdmin(false);
        setAdminToken(null);
      }

      // Pre-fill forms
      setEditHeroTitle(json.settings?.heroTitle || defaultSettings.heroTitle);
      setEditHeroSubtitle(json.settings?.heroSubtitle || defaultSettings.heroSubtitle);
      setEditPhone(json.settings?.phone || defaultSettings.phone);
      setEditInstagram(json.settings?.instagram || defaultSettings.instagram);
      setEditAddress(json.settings?.address || defaultSettings.address);
      
      // Advanced settings
      setEditTitle(json.settings?.title || 'Indrajith Productions');
      setEditTagline(json.settings?.tagline || 'Pure Passion');
      setEditEmail(json.settings?.email || 'shashanth@indrajith.com');
      setEditGoogleRating(json.settings?.googleRating || '4.9');
      setEditYearsExperience(json.settings?.yearsExperience || '10+');
      setEditEventsCompleted(json.settings?.eventsCompleted || '450+');
      setEditLogoUrl(json.settings?.logo_url || '');
      setEditLogoDarkUrl(json.settings?.logo_dark_url || '');
      setEditLogoAnimatedUrl(json.settings?.logo_animated_url || '');
      setEditLogo3dVideoUrl(json.settings?.logo_3d_video_url || '');
      setEditLogoIntroDisabled(!!json.settings?.logo_intro_disabled);
      setEditHeroVideoUrl(json.settings?.hero_video_url || '');
      setEditHeroVideoMobileUrl(json.settings?.hero_video_mobile_url || '');
      setEditHeroVideoAutoplay(json.settings?.hero_video_autoplay !== false);
      setEditHeroVideoDisabled(!!json.settings?.hero_video_disabled);

      // Fill mock details for local dashboard preview
      setAdminInquiries(json.inquiries || []);
      setUsersList([
        { id: '1', email: 'admin@local.com', role: 'super_admin', created_at: new Date().toISOString() },
        { id: '2', email: 'collaborator@local.com', role: 'admin', created_at: new Date().toISOString() }
      ]);
    } catch (error) {
      console.error("Error fetching database:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch inquiries for admin list
  const fetchInquiries = async (token: string) => {
    const json = getInitialDbData();
    setAdminInquiries(json.inquiries || []);
  };

  // Fetch users for Super Admin role management
  const fetchUsers = async (token: string) => {
    setUsersList([
      { id: '1', email: 'admin@local.com', role: 'super_admin', created_at: new Date().toISOString() },
      { id: '2', email: 'collaborator@local.com', role: 'admin', created_at: new Date().toISOString() }
    ]);
  };

  useEffect(() => {
    const savedToken = localStorage.getItem('indrajith_token');
    fetchData(savedToken);
  }, []);

  const categories = ['All', 'Weddings', 'Corporate Events', 'Alumni Reunions', 'Cultural Events', 'Private Celebrations'];
  const filteredGallery = activeCategory === 'All'
    ? data.gallery
    : data.gallery.filter(item => item.category === activeCategory);

  const handleQuickEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPhone.trim()) {
      alert("Please provide your name and phone number to request a consultation.");
      return;
    }
    setFormSubmitting(true);
    try {
      const newInquiry: Inquiry = {
        id: 'inq-' + Date.now(),
        timestamp: new Date().toISOString(),
        status: 'pending',
        name: formName,
        phone: formPhone,
        eventType: formType,
        eventDate: formDate,
        vision: formVision
      };

      const currentDb = getInitialDbData();
      currentDb.inquiries = [newInquiry, ...(currentDb.inquiries || [])];
      saveToLocalStorage(currentDb);
      
      setFormSubmitSuccess(true);
      fetchData();
    } catch (err) {
      console.error(err);
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleCreateOrUpdateService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newServiceName.trim() || !newServiceDesc.trim()) return;
    try {
      const featuresArray = newServiceFeatures.split(',').map(f => f.trim()).filter(Boolean);
      const currentDb = getInitialDbData();
      
      if (editingServiceId) {
        currentDb.services = currentDb.services.map(s => 
          s.id === editingServiceId 
            ? { ...s, name: newServiceName, icon: newServiceIcon, description: newServiceDesc, features: featuresArray }
            : s
        );
      } else {
        const newService: Service = {
          id: 'svc-' + Date.now(),
          name: newServiceName,
          icon: newServiceIcon,
          description: newServiceDesc,
          features: featuresArray
        };
        currentDb.services = [...currentDb.services, newService];
      }
      
      saveToLocalStorage(currentDb);
      fetchData();
      setNewServiceName('');
      setNewServiceDesc('');
      setNewServiceFeatures('');
      setEditingServiceId(null);
      alert(editingServiceId ? "Service updated!" : "Service successfully created!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this service?")) return;
    try {
      const currentDb = getInitialDbData();
      currentDb.services = currentDb.services.filter(s => s.id !== id);
      saveToLocalStorage(currentDb);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateUserRole = async (userId: string, newRole: string) => {
    try {
      setUsersList(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
      alert("User role updated successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateAdvancedSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const currentDb = getInitialDbData();
      currentDb.settings = {
        title: editTitle,
        tagline: editTagline,
        email: editEmail,
        googleRating: editGoogleRating,
        yearsExperience: editYearsExperience,
        eventsCompleted: editEventsCompleted,
        heroTitle: editHeroTitle,
        heroSubtitle: editHeroSubtitle,
        phone: editPhone,
        instagram: editInstagram,
        address: editAddress,
        logo_url: editLogoUrl,
        logo_dark_url: editLogoDarkUrl,
        logo_animated_url: editLogoAnimatedUrl,
        logo_3d_video_url: editLogo3dVideoUrl,
        logo_intro_disabled: editLogoIntroDisabled,
        hero_video_url: editHeroVideoUrl,
        hero_video_mobile_url: editHeroVideoMobileUrl,
        hero_video_autoplay: editHeroVideoAutoplay,
        hero_video_disabled: editHeroVideoDisabled
      };
      
      saveToLocalStorage(currentDb);
      fetchData();
      alert("Advanced brand and content settings updated successfully in local storage!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const mockToken = 'mock-session-' + Date.now();
      localStorage.setItem('indrajith_token', mockToken);
      setIsAdmin(true);
      setAdminToken(mockToken);
      setAdminUser({ id: 'local-admin', email: authEmail || 'admin@local.com', role: 'super_admin', created_at: new Date().toISOString() });
      setShowAdminLogin(false);
      setAdminPassword('');
      setAuthEmail('');
      fetchData(mockToken);
    } catch (err) {
      setLoginError('Authentication error.');
    }
  };

  const handleAdminLogout = () => {
    localStorage.removeItem('indrajith_token');
    setIsAdmin(false);
    setAdminToken(null);
    setAdminInquiries([]);
  };

  const handleDeleteGalleryItem = async (id: string) => {
    if (!confirm("Are you sure you want to remove this event photo?")) return;
    try {
      const currentDb = getInitialDbData();
      currentDb.gallery = currentDb.gallery.filter(item => item.id !== id);
      saveToLocalStorage(currentDb);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 12 * 1024 * 1024) {
      setUploadError("Image file is too large. Please select an image under 12MB.");
      return;
    }

    setIsUploading(true);
    setUploadError("");

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      try {
        setNewGalleryUrl(base64);
        alert("Image loaded successfully in browser memory! Provide a title and category on the left, then click submit to save it.");
      } catch (err) {
        console.error("Upload error:", err);
        setUploadError("Could not read image file.");
      } finally {
        setIsUploading(false);
      }
    };
    reader.onerror = () => {
      setUploadError("Error reading local file.");
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleCreateGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryTitle.trim()) {
      alert("Please specify an event or showcase title.");
      return;
    }
    if (!newGalleryUrl.trim() && !newGalleryVideoUrl.trim()) {
      alert("Please specify at least an Image Cover URL or a Video URL.");
      return;
    }
    try {
      const currentDb = getInitialDbData();
      const newItem: GalleryItem = {
        id: 'gal-' + Date.now(),
        title: newGalleryTitle,
        category: newGalleryCategory,
        imageUrl: newGalleryUrl.trim() || 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
        description: newGalleryDesc || `A spectacular ${newGalleryCategory} showcase by Indrajith Productions.`,
        videoUrl: newGalleryVideoUrl.trim() || undefined
      };
      
      currentDb.gallery = [newItem, ...(currentDb.gallery || [])];
      saveToLocalStorage(currentDb);
      
      setNewGalleryTitle('');
      setNewGalleryUrl('');
      setNewGalleryVideoUrl('');
      setNewGalleryDesc('');
      fetchData();
      alert("Showcase item added successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestimonialAuthor.trim() || !newTestimonialText.trim()) {
      alert("Author and testimonial story are required.");
      return;
    }
    try {
      const currentDb = getInitialDbData();
      const newTestimonial: Testimonial = {
        id: 'tst-' + Date.now(),
        author: newTestimonialAuthor,
        event: newTestimonialEvent || "Bespoke Event · Mysuru",
        stars: newTestimonialStars,
        text: newTestimonialText
      };
      
      currentDb.testimonials = [newTestimonial, ...(currentDb.testimonials || [])];
      saveToLocalStorage(currentDb);
      
      setNewTestimonialAuthor('');
      setNewTestimonialEvent('');
      setNewTestimonialText('');
      fetchData();
      alert("Client story added successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    if (!confirm("Are you sure you want to delete this story?")) return;
    try {
      const currentDb = getInitialDbData();
      currentDb.testimonials = currentDb.testimonials.filter(item => item.id !== id);
      saveToLocalStorage(currentDb);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const currentDb = getInitialDbData();
      currentDb.settings = {
        ...currentDb.settings,
        heroTitle: editHeroTitle,
        heroSubtitle: editHeroSubtitle,
        phone: editPhone,
        instagram: editInstagram,
        address: editAddress
      };
      
      saveToLocalStorage(currentDb);
      fetchData();
      alert("General settings updated!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this lead?")) return;
    try {
      const currentDb = getInitialDbData();
      currentDb.inquiries = currentDb.inquiries.filter(item => item.id !== id);
      saveToLocalStorage(currentDb);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Heart': return <Heart className="w-8 h-8 text-[#d4af37] stroke-[1.5]" />;
      case 'Briefcase': return <Briefcase className="w-8 h-8 text-[#d4af37] stroke-[1.5]" />;
      case 'GraduationCap': return <GraduationCap className="w-8 h-8 text-[#d4af37] stroke-[1.5]" />;
      case 'Music': return <Music className="w-8 h-8 text-[#d4af37] stroke-[1.5]" />;
      default: return <Sparkles className="w-8 h-8 text-[#d4af37] stroke-[1.5]" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#07020d] flex flex-col items-center justify-center text-[#f8f2e2]">
        <Loader2 className="w-10 h-10 animate-spin text-[#d4af37]" />
        <span className="text-xs tracking-[0.2em] uppercase text-stone-500 mt-4 font-semibold">Loading Indrajith Productions...</span>
      </div>
    );
  }

  // Gather all unique images to preload (including gallery items and key branding/hero assets)
  const galleryUrls = data.gallery?.map((item) => item.imageUrl).filter(Boolean) || [];
  const settingsUrls = [
    data.settings?.logo_url,
    data.settings?.logo_dark_url,
    data.settings?.logo_animated_url,
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=1200"
  ].filter(Boolean) as string[];

  const allPreloadImages = Array.from(new Set([...galleryUrls, ...settingsUrls]));

  if (!imagesLoaded) {
    return (
      <ImagePreloader 
        images={allPreloadImages} 
        onComplete={() => setImagesLoaded(true)} 
        settings={data.settings}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-[#07020d] text-[#f8f2e2] font-sans overflow-x-hidden selection:bg-[#d4af37] selection:text-black pb-20 md:pb-0">
      {/* Cinematic Intro Hook disabled */}

      {/* Floating Sparkles Backdrop */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-35">
        <div className="absolute top-1/4 left-10 w-2 h-2 bg-[#d4af37] rounded-full blur-[1px] animate-pulse"></div>
        <div className="absolute top-2/3 right-20 w-3 h-3 bg-red-800/40 rounded-full blur-[2px] animate-ping duration-[3000ms]"></div>
        <div className="absolute bottom-1/3 left-1/3 w-2.5 h-2.5 bg-[#d4af37] rounded-full blur-[1.5px] animate-pulse"></div>
      </div>

      {/* NAVIGATION BAR */}
      <header className="sticky top-0 z-[100] bg-[#07020d]/85 backdrop-blur-md border-b border-[#d4af37]/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            {/* Real Laurel Wreath / Circle Badge Medallion */}
            <div className="w-11 h-11 rounded-full border border-[#d4af37]/35 flex items-center justify-center bg-black/80 group-hover:border-[#d4af37] transition-all duration-500 shadow-[0_0_15px_rgba(212,175,55,0.15)]">
              <span className="font-serif text-[#d4af37] font-bold text-base tracking-wider">IP</span>
            </div>
            <div>
              <span className="block font-serif text-[#f8f2e2] font-semibold text-base tracking-[0.2em] uppercase">INDRAJITH</span>
              <span className="block text-[8px] tracking-[0.3em] text-[#d4af37] uppercase font-bold">PRODUCTIONS</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            <a href="#services" className="text-[11px] font-semibold text-stone-300 hover:text-[#d4af37] tracking-widest transition-colors duration-300 uppercase">Services</a>
            <a href="#gallery" className="text-[11px] font-semibold text-stone-300 hover:text-[#d4af37] tracking-widest transition-colors duration-300 uppercase">Featured Events</a>
            <a href="#about" className="text-[11px] font-semibold text-stone-300 hover:text-[#d4af37] tracking-widest transition-colors duration-300 uppercase">Our Story</a>
            <a href="#testimonials" className="text-[11px] font-semibold text-stone-300 hover:text-[#d4af37] tracking-widest transition-colors duration-300 uppercase">Client Stories</a>
            <a href="#planner" className="text-[11px] font-semibold text-[#d4af37] hover:text-[#e8c96a] flex items-center gap-1.5 tracking-widest transition-colors duration-300 uppercase">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> AI Planner
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a 
              href="#contact" 
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#e8c96a] text-[#07020d] text-[10px] tracking-wider uppercase font-bold hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300"
            >
              Plan Your Event
            </a>
            <button 
              onClick={() => {
                if (isAdmin) {
                  handleAdminLogout();
                } else {
                  setShowAdminLogin(true);
                }
              }}
              className="p-2.5 rounded-full border border-stone-800 hover:border-[#d4af37]/40 text-stone-400 hover:text-[#d4af37] transition-all duration-300"
              title={isAdmin ? "Sign Out Admin" : "Admin Panel Access"}
            >
              {isAdmin ? <LogOut className="w-4 h-4" /> : <Settings className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* ROYAL LANDING HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center px-6 py-20 overflow-hidden bg-[#07020d]">
        {/* Parallax Silk Background Pattern Layer */}
        <motion.div 
          style={{ y: ySilk }}
          className="absolute inset-0 bg-mysuru-silk pointer-events-none"
        />

        {/* Soft drapes background graphic overlays with separate parallax depth */}
        <motion.div 
          style={{ y: yDrapes }}
          className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[linear-gradient(45deg,transparent_25%,rgba(212,175,55,0.4)_50%,transparent_75%)] bg-[size:100px_100px]"
        />
        
        {/* Deep luxurious purple/maroon visual wash */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#07020d] to-[#07020d] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
          {/* Real Google Rating Badge with beautiful stars */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4af37]/35 bg-gradient-to-r from-stone-900 to-[#11071c] mb-8 animate-[fadeIn_1s_ease-out]">
            <span className="w-1.5 h-1.5 bg-[#d4af37] rounded-full animate-ping"></span>
            <span className="text-[10px] tracking-[0.25em] text-[#d4af37] uppercase font-bold flex items-center gap-1">
              Google Rating: {data.settings?.googleRating || defaultSettings.googleRating}
            </span>
            <div className="flex text-[#d4af37] gap-0.5 ml-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-2.5 h-2.5 fill-current" />)}
            </div>
          </div>

          {/* Majestic Royal Typography Title */}
          <h1 className="font-serif text-4xl sm:text-6xl md:text-8xl font-light tracking-tight leading-none text-white mb-6">
            Every Moment Deserves <br className="hidden md:inline" /> to be <span className="font-serif italic text-[#d4af37] font-normal block sm:inline drop-shadow-[0_2px_15px_rgba(212,175,55,0.3)]">Eternal</span>
          </h1>

          {/* Luxury Subheading */}
          <p className="max-w-3xl text-stone-300 text-sm sm:text-base tracking-wide font-light leading-relaxed mb-10">
            {data.settings?.heroSubtitle || defaultSettings.heroSubtitle}
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <a 
              href="#planner" 
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#e8c96a] to-[#d4af37] text-black font-bold text-xs tracking-[0.25em] uppercase hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(212,175,55,0.45)] transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              <Sparkles className="w-4 h-4 text-black group-hover:rotate-12 transition-transform duration-300" />
              Launch AI Event Planner
            </a>
            <a 
              href="#gallery" 
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-stone-800 hover:border-[#d4af37]/40 text-stone-200 hover:text-[#d4af37] text-xs tracking-[0.25em] uppercase transition-all duration-300 flex items-center justify-center gap-2"
            >
              View Curated Gallery
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Heritage details bottom banner */}
          <div className="grid grid-cols-3 gap-6 sm:gap-16 mt-16 pt-10 border-t border-[#d4af37]/10 w-full max-w-2xl text-center">
            <div>
              <span className="block font-serif text-3xl font-light text-[#d4af37]">{data.settings?.eventsCompleted || defaultSettings.eventsCompleted}</span>
              <span className="text-[9px] tracking-[0.15em] text-stone-400 uppercase font-bold mt-1 block">Events Completed</span>
            </div>
            <div>
              <span className="block font-serif text-3xl font-light text-[#d4af37]">100%</span>
              <span className="text-[9px] tracking-[0.15em] text-stone-400 uppercase font-bold mt-1 block">Trust & Satisfaction</span>
            </div>
            <div>
              <span className="block font-serif text-3xl font-light text-[#8a1c14]">{data.settings?.yearsExperience || defaultSettings.yearsExperience}</span>
              <span className="text-[9px] tracking-[0.15em] text-stone-400 uppercase font-bold mt-1 block">Years of Legacy</span>
            </div>
          </div>
        </div>
      </section>

      {/* CORE INTEGRATED SERVICES */}
      <section id="services" className="py-24 px-6 border-t border-[#d4af37]/10 bg-[#07020d]/90 bg-handmade-paper">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.3em] text-[#d4af37] uppercase block mb-3">CURATIVE EXPERIENCE</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light leading-tight text-white">
              Every Celebration, <span className="font-serif italic text-[#d4af37]">Perfectly Orchestrated</span>
            </h2>
            <div className="w-12 h-[1px] bg-[#d4af37]/40 mx-auto mt-6"></div>
          </div>

          <motion.div 
            variants={servicesContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {data.services?.map((service) => (
              <motion.div 
                key={service.id}
                variants={serviceCardVariants}
                className="group relative bg-[#11071c]/40 border border-[#d4af37]/10 hover:border-[#d4af37]/30 rounded-2xl p-8 backdrop-blur-sm hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(138,28,20,0.25)] transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#d4af37]/5 to-[#8a1c14]/5 rounded-bl-full group-hover:scale-125 transition-transform duration-500"></div>
                
                <div className="w-14 h-14 rounded-full border border-[#d4af37]/20 bg-[#d4af37]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  {getIconComponent(service.icon)}
                </div>

                <h3 className="font-serif text-xl font-normal text-[#f8f2e2] mb-3 tracking-wide">{service.name}</h3>
                <p className="text-stone-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">{service.description}</p>
                
                <ul className="space-y-2.5">
                  {service.features?.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-stone-300 font-light">
                      <CheckCircle className="w-3.5 h-3.5 text-[#d4af37] flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* DYNAMIC AI PLANNER PORTAL */}
      <AiPlanner onSuccess={(planName) => {
        alert(`Your custom event blueprint "${planName}" has been delivered to Shashanth's lead creative council. We will call you within 24 hours.`);
        fetchData();
      }} />

      {/* TIMELINES & PORTFOLIO IMAGES (Aesthetic Heritage Mosaic) */}
      <section id="gallery" className="py-24 px-6 bg-black border-t border-stone-900 bg-mysuru-silk">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.3em] text-[#d4af37] uppercase block mb-3">FEATURED WORK</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-white">
              Moments We've <span className="font-serif italic text-[#d4af37]">Made Eternal</span>
            </h2>
            <div className="w-12 h-[1px] bg-[#d4af37]/40 mx-auto mt-6"></div>
          </div>

          {/* Filter Pills */}
          <div className="flex justify-center items-center gap-2 flex-wrap mb-12">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4.5 py-2 rounded-full text-[10px] tracking-widest uppercase transition-all duration-300 border ${activeCategory === cat ? 'bg-[#d4af37] border-[#d4af37] text-black font-bold shadow-[0_4px_15px_rgba(212,175,55,0.2)]' : 'border-stone-900 text-stone-400 hover:text-white hover:border-[#d4af37]/30 bg-stone-950/40'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Interactive Showcase Grid with Staggered Scroll reveal animation */}
          <motion.div 
            key={activeCategory}
            variants={galleryContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredGallery?.map((item) => (
              <motion.div 
                key={item.id}
                variants={galleryItemVariants}
                onClick={() => setActiveLightboxItem(item)}
                className="group relative bg-[#0c0615] border border-[#d4af37]/10 hover:border-[#d4af37]/30 rounded-2xl overflow-hidden transition-all duration-[1000ms] hover:-translate-y-1.5 shadow-[0_15px_45px_rgba(0,0,0,0.9)] cursor-pointer hover:shadow-[0_20px_50px_rgba(212,175,55,0.15)]"
              >
                {/* Images Container */}
                <div className="aspect-video w-full overflow-hidden bg-stone-950 relative">
                  {item.imageUrl ? (
                    <>
                      <img 
                        src={item.imageUrl} 
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                      />
                      {/* Premium Subtle Ambient Vignette Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#07020d]/50 opacity-80 group-hover:opacity-40 transition-opacity duration-[1200ms] pointer-events-none" />
                      <div className="absolute inset-0 bg-[#d4af37]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-[1200ms] mix-blend-overlay pointer-events-none" />
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-[#d4af37] opacity-30" />
                    </div>
                  )}

                  {/* Play Video / Cinematic Film Overlay */}
                  {item.videoUrl && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-all duration-300">
                      <motion.div 
                        whileHover={{ scale: 1.15 }}
                        className="w-14 h-14 rounded-full bg-[#07020d]/80 border-2 border-[#d4af37] flex items-center justify-center text-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.4)] group-hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] group-hover:border-[#f8f2e2] group-hover:text-[#f8f2e2] transition-all duration-300 relative z-10"
                      >
                        <Film className="w-5 h-5 ml-0.5" />
                        <span className="absolute -inset-1 rounded-full border border-[#d4af37]/30 animate-ping pointer-events-none"></span>
                      </motion.div>
                      
                      <div className="absolute top-3 left-3 bg-[#07020d]/80 border border-[#d4af37]/30 text-[#d4af37] text-[8px] uppercase tracking-[0.2em] font-bold px-2 py-1 rounded-full flex items-center gap-1 backdrop-blur-sm shadow-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse"></span> Cinematic Film
                      </div>
                    </div>
                  )}

                  {/* Category Stamp */}
                  <span className="absolute bottom-3 left-3 bg-[#07020d]/85 backdrop-blur-sm border border-[#d4af37]/20 text-[#d4af37] text-[9px] tracking-widest font-bold uppercase px-2.5 py-1 rounded">
                    {item.category}
                  </span>
                  
                  {isAdmin && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation(); // prevent opening lightbox when deleting
                        handleDeleteGalleryItem(item.id);
                      }}
                      className="absolute top-3 right-3 p-2 bg-red-950/90 hover:bg-red-900 border border-red-500/30 rounded-full text-red-400 hover:text-white transition-all z-20"
                      title="Remove Showcase Image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="p-6">
                  <h4 className="font-serif text-lg font-normal text-[#f8f2e2] tracking-wide mb-2 flex items-center justify-between group-hover:text-[#d4af37] transition-colors duration-300">
                    <span>{item.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-600 group-hover:text-[#d4af37] group-hover:translate-x-1.5 transition-all duration-300" />
                  </h4>
                  <p className="text-stone-400 text-xs font-light leading-relaxed">
                    {item.description}
                  </p>
                  {item.videoUrl && (
                    <div className="mt-4 pt-4 border-t border-stone-900/60 flex items-center gap-2 text-[10px] text-[#d4af37] font-serif uppercase tracking-widest font-medium">
                      <Film className="w-3 h-3" />
                      <span>Click to watch cinematic video</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* HERITAGE LEGACY / ABOUT SHASHANTH */}
      <section 
        id="about" 
        ref={aboutRef}
        className="py-24 px-6 bg-[#07020d] border-t border-stone-900 bg-handmade-paper relative overflow-hidden"
      >
        {/* Scroll-triggered luxury floral invitation vines */}
        <div className="absolute inset-y-0 left-0 right-0 pointer-events-none overflow-hidden select-none">
          <FloralVine containerRef={aboutRef} side="left" />
          <FloralVine containerRef={aboutRef} side="right" />
        </div>

        <div className="max-w-6xl mx-auto relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold tracking-[0.3em] text-[#d4af37] uppercase block">THE INDRAJITH LEGACY</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-white leading-tight">
                Passion That <br /> Becomes <span className="font-serif italic text-[#d4af37]">Perfection</span>
              </h2>
              <div className="w-12 h-[1px] bg-[#d4af37]/40"></div>
              
              <p className="text-[#9b8fa8] text-xs sm:text-sm leading-relaxed font-light">
                Indrajith Productions was born in Mysuru from a simple belief — that every major life celebration deserves to feel <strong>extraordinary</strong>. Based in the cultural heart of Karnataka, we bring creative precision and genuine care to every canvas we paint.
              </p>
              
              <div className="bg-[#11071c]/60 p-6 rounded-xl border border-[#d4af37]/15">
                <p className="text-xs sm:text-sm text-[#f8f2e2] italic font-light leading-relaxed">
                  "Indrajith Productions - Pure Passion. Event planning, design and production within time limits. Working with clients to identify their needs and ensure customer satisfaction."
                </p>
              </div>

              <p className="text-[#9b8fa8] text-xs sm:text-sm leading-relaxed font-light">
                From grand alumni reunions to traditional South Indian canopy weddings, <strong>Shashanth and his core team</strong> pour relentless attention into every drape, floral alignment, and warm hospitality point.
              </p>

              <div className="font-serif text-2xl font-light text-[#d4af37] italic pt-2">
                — Shashanth, Founder
              </div>
            </div>

            {/* Address & Visual Badge Side */}
            <div className="lg:col-span-6">
              <div className="bg-gradient-to-b from-[#1c0c24] to-[#0d0413] border border-[#d4af37]/15 p-8 rounded-2xl relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent"></div>
                
                <h3 className="font-serif text-xl text-[#f8f2e2] mb-6 flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#d4af37]" /> Office & Availability
                </h3>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg border border-[#d4af37]/20 bg-[#d4af37]/5 flex items-center justify-center text-[#d4af37] flex-shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] tracking-[0.2em] font-bold text-stone-400 uppercase mb-1">HEADQUARTERS</span>
                      <span className="text-xs text-stone-200 leading-relaxed font-light block">
                        {data.settings?.address || defaultSettings.address}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg border border-[#d4af37]/20 bg-[#d4af37]/5 flex items-center justify-center text-[#d4af37] flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] tracking-[0.2em] font-bold text-stone-400 uppercase mb-1">DIRECT TELEPHONE</span>
                      <span className="text-xs text-stone-200 font-light block">
                        {data.settings?.phone || defaultSettings.phone}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg border border-[#d4af37]/20 bg-[#d4af37]/5 flex items-center justify-center text-[#d4af37] flex-shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] tracking-[0.2em] font-bold text-stone-400 uppercase mb-1">OPERATING HOURS</span>
                      <span className="text-xs text-stone-200 font-light block">
                        Open 24 Hours · 7 Days a Week
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#d4af37]/10 flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.15em] text-[#9b8fa8] uppercase">MYSURU, KARNATAKA</span>
                  <a href="https://wa.me/919964876106" target="_blank" rel="noopener noreferrer" className="text-xs text-[#d4af37] hover:underline font-semibold tracking-wider">
                    Instant WhatsApp Chat &rarr;
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* VERIFIED GOOGLE CLIENT REVIEWS (Stories from the web) */}
      <section id="testimonials" className="py-24 px-6 bg-[#07020d] border-t border-stone-900 bg-mysuru-silk">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.3em] text-[#d4af37] uppercase block mb-3">CLIENT STORIES</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-white">
              Words That Mean <span className="font-serif italic text-[#d4af37]">Everything</span>
            </h2>
            <div className="w-12 h-[1px] bg-[#d4af37]/40 mx-auto mt-6"></div>
          </div>

          <motion.div 
            variants={testimonialsContainerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {data.testimonials?.map((story) => (
              <motion.div 
                key={story.id}
                variants={testimonialCardVariants}
                className="relative bg-gradient-to-b from-[#11071c] to-[#07020d] border border-[#d4af37]/10 p-8 rounded-2xl flex flex-col justify-between shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:border-[#d4af37]/30 transition-all duration-300 group"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex text-[#d4af37] gap-0.5 mb-5">
                    {[...Array(story.stars)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <p className="font-serif text-[#f8f2e2] text-sm sm:text-base italic leading-relaxed font-light mb-6">
                    "{story.text}"
                  </p>
                </div>

                <div className="border-t border-[#d4af37]/10 pt-4 mt-2 flex justify-between items-end">
                  <div>
                    <span className="block text-xs font-bold text-[#f8f2e2] tracking-wider uppercase">
                      {story.author}
                    </span>
                    <span className="block text-[10px] text-[#d4af37] mt-1">
                      {story.event}
                    </span>
                  </div>
                  {isAdmin && (
                    <button 
                      onClick={() => handleDeleteTestimonial(story.id)}
                      className="p-1.5 rounded-full text-red-400 hover:text-white bg-red-950/20 hover:bg-red-900 border border-red-500/10 hover:border-red-500/40 transition-colors"
                      title="Delete story"
                    >
                      <Trash2 className="w-3" />
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ROYAL CONSULTATION RESERVATION FORM */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-b from-[#07020d] to-[#010103] border-t border-stone-900 bg-handmade-paper">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Consultation Copy Side */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold tracking-[0.3em] text-[#d4af37] uppercase block">RESERVE DATE</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-white leading-tight">
                Let's Create <br /> Something <span className="font-serif italic text-[#d4af37]">Unforgettable</span>
              </h2>
              <div className="w-12 h-[1px] bg-[#d4af37]/40"></div>
              
              <p className="text-[#9b8fa8] text-xs sm:text-sm leading-relaxed font-light">
                Secure your slot in Indrajith Productions' elite coordination list. Shashanth and our core event architects handle a restricted number of grand celebrations each season to guarantee meticulous attention.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#d4af37]" />
                  <span className="text-xs text-stone-300 font-light">{data.settings?.phone || defaultSettings.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Instagram className="w-4 h-4 text-[#d4af37]" />
                  <span className="text-xs text-stone-300 font-light">@{data.settings?.instagram || defaultSettings.instagram}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#d4af37]" />
                  <span className="text-xs text-stone-300 font-light">{data.settings?.email || defaultSettings.email}</span>
                </div>
              </div>
            </div>

            {/* Main Form Box */}
            <div className="lg:col-span-7 bg-gradient-to-b from-[#11071c] to-[#07020d] border border-[#d4af37]/15 p-8 rounded-2xl relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent"></div>
              
              {!formSubmitSuccess ? (
                <form onSubmit={handleQuickEnquiry} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] tracking-[0.2em] uppercase font-bold text-stone-400 mb-2">YOUR FULL NAME</label>
                      <input 
                        type="text" 
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="Srinivas Murthy" 
                        className="w-full bg-[#0d0514] border border-[#d4af37]/15 focus:border-[#d4af37] rounded-lg py-3 px-4 text-xs sm:text-sm text-stone-200 placeholder-stone-700 outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] tracking-[0.2em] uppercase font-bold text-stone-400 mb-2">TELEPHONE NUMBER</label>
                      <input 
                        type="tel" 
                        required
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        placeholder="+91 99648 76106" 
                        className="w-full bg-[#0d0514] border border-[#d4af37]/15 focus:border-[#d4af37] rounded-lg py-3 px-4 text-xs sm:text-sm text-stone-200 placeholder-stone-700 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] tracking-[0.2em] uppercase font-bold text-stone-400 mb-2">CELEBRATION TYPE</label>
                      <select 
                        value={formType}
                        onChange={(e) => setFormType(e.target.value)}
                        className="w-full bg-[#0d0514] border border-[#d4af37]/15 focus:border-[#d4af37] rounded-lg py-3 px-3 text-xs text-stone-200 outline-none"
                      >
                        <option value="Wedding">Wedding</option>
                        <option value="Corporate Event">Corporate Event</option>
                        <option value="Alumni Reunion">Alumni Reunion</option>
                        <option value="Cultural Event">Cultural Event</option>
                        <option value="Private Celebration">Private Celebration</option>
                        <option value="Other Celebration">Other Celebration</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[9px] tracking-[0.2em] uppercase font-bold text-stone-400 mb-2">PROPOSED DATE</label>
                      <input 
                        type="date" 
                        value={formDate}
                        onChange={(e) => setFormDate(e.target.value)}
                        className="w-full bg-[#0d0514] border border-[#d4af37]/15 focus:border-[#d4af37] rounded-lg py-3 px-4 text-xs sm:text-sm text-stone-200 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] tracking-[0.2em] uppercase font-bold text-stone-400 mb-2">YOUR GENERAL VISION</label>
                    <textarea 
                      rows={4}
                      value={formVision}
                      onChange={(e) => setFormVision(e.target.value)}
                      placeholder="Share your aesthetic dreams, approximate attendee count, and design directions..." 
                      className="w-full bg-[#0d0514] border border-[#d4af37]/15 focus:border-[#d4af37] rounded-lg py-3 px-4 text-xs sm:text-sm text-stone-200 placeholder-stone-700 outline-none resize-none transition-colors"
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={formSubmitting}
                    className="w-full py-4 rounded-lg bg-gradient-to-r from-[#d4af37] via-[#e8c96a] to-[#d4af37] text-black text-xs font-bold tracking-[0.2em] uppercase hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] disabled:opacity-50 transition-all duration-300"
                  >
                    {formSubmitting ? "Delivering Request..." : "Request Call-back Within 24 Hours"}
                  </button>
                </form>
              ) : (
                <div className="text-center py-12 space-y-4 animate-[fadeIn_0.5s_ease-out]">
                  <div className="w-16 h-16 rounded-full bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] mx-auto border border-[#d4af37]/35 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl text-white">Request successfully received!</h3>
                  <p className="text-xs text-stone-400 max-w-sm mx-auto font-light leading-relaxed">
                    "Your story has reached us. We will contact you within 24 hours to begin design orchestrations."
                  </p>
                  <span className="block text-[10px] tracking-[0.2em] text-[#d4af37] uppercase font-bold">— THE INDRAJITH PRODUCTIONS CREATIVE TEAM</span>
                  
                  <button 
                    onClick={() => {
                      setFormSubmitSuccess(false);
                      setFormName('');
                      setFormPhone('');
                      setFormVision('');
                    }}
                    className="mt-4 px-6 py-2 rounded border border-[#d4af37]/20 text-stone-400 hover:text-white hover:border-[#d4af37] transition-all text-[10px] uppercase tracking-wider"
                  >
                    Send Another Request
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* ADMIN CONTROL PANEL SECTION (Shows up only when isAdmin is authenticated) */}
      {isAdmin && (
        <section className="py-24 px-6 bg-stone-950 border-t-2 border-[#d4af37] relative z-40">
          <div className="max-w-7xl mx-auto">
            {/* Header copy with connection states */}
            <div className="flex items-center justify-between border-b border-stone-800 pb-6 mb-12 flex-wrap gap-4">
              <div>
                <span className="text-[10px] tracking-[0.3em] text-[#d4af37] uppercase font-bold block mb-1">INDRAJITH SYSTEM CONTROLS</span>
                <h2 className="font-serif text-3xl font-light text-white">Administrator Dashboard</h2>
                <div className="mt-2 flex items-center gap-3 flex-wrap">
                  {data.isSupabaseConfigured ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Cloud Connected ({data.supabaseUrl?.split('//')[1]?.split('.')[0] || 'Supabase'})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                      Local JSON CMS Fallback
                    </span>
                  )}
                  {adminUser && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/20 text-[#d4af37] text-[10px] font-bold uppercase tracking-wider">
                      Role: {adminUser.role || 'Visitor'} ({adminUser.email || 'Local Passcode'})
                    </span>
                  )}
                </div>
              </div>
              <button 
                onClick={handleAdminLogout}
                className="px-5 py-2 rounded-full border border-red-500/20 hover:border-red-500 text-red-400 hover:text-white hover:bg-red-950/20 text-xs tracking-widest uppercase transition-all flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Sign Out Dashboard
              </button>
            </div>

            {/* Warning for visitors */}
            {adminUser?.role === 'visitor' && (
              <div className="mb-8 p-4 rounded-lg bg-red-950/20 border border-red-900/40 text-red-400 text-xs font-light leading-relaxed flex items-center gap-3">
                <Lock className="w-5 h-5 text-red-500 flex-shrink-0" />
                <div>
                  <strong className="font-semibold block uppercase text-[10px] tracking-wider mb-0.5">Visitor Permissions Only</strong>
                  You are registered as a Visitor. Visitors can inspect settings but do not have write permissions. Please contact Shashanth to promote your account to Admin or Super Admin.
                </div>
              </div>
            )}

            {/* Main CMS Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Sidebar Tabs */}
              <div className="lg:col-span-3 space-y-1 bg-[#11071c]/50 p-4 rounded-xl border border-stone-800">
                <p className="text-[9px] tracking-[0.25em] text-stone-500 uppercase font-bold px-3 mb-3">SYSTEM SECTIONS</p>
                <button
                  onClick={() => setAdminTab('leads')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-[11px] font-bold tracking-widest uppercase flex items-center gap-3 transition-all ${adminTab === 'leads' ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/10' : 'text-stone-400 hover:text-white hover:bg-stone-900/50'}`}
                >
                  <FileText className="w-4 h-4" /> Event Leads ({adminInquiries.length})
                </button>
                <button
                  onClick={() => setAdminTab('settings')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-[11px] font-bold tracking-widest uppercase flex items-center gap-3 transition-all ${adminTab === 'settings' ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/10' : 'text-stone-400 hover:text-white hover:bg-stone-900/50'}`}
                >
                  <Layers className="w-4 h-4" /> Website Copy
                </button>
                <button
                  onClick={() => setAdminTab('media')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-[11px] font-bold tracking-widest uppercase flex items-center gap-3 transition-all ${adminTab === 'media' ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/10' : 'text-stone-400 hover:text-white hover:bg-stone-900/50'}`}
                >
                  <Camera className="w-4 h-4" /> Media Library ({data.media?.length || 0})
                </button>
                <button
                  onClick={() => setAdminTab('logos')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-[11px] font-bold tracking-widest uppercase flex items-center gap-3 transition-all ${adminTab === 'logos' ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/10' : 'text-stone-400 hover:text-white hover:bg-stone-900/50'}`}
                >
                  <Award className="w-4 h-4" /> Brand Logos
                </button>
                <button
                  onClick={() => setAdminTab('videos')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-[11px] font-bold tracking-widest uppercase flex items-center gap-3 transition-all ${adminTab === 'videos' ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/10' : 'text-stone-400 hover:text-white hover:bg-stone-900/50'}`}
                >
                  <Film className="w-4 h-4" /> Video Backdrop
                </button>
                <button
                  onClick={() => setAdminTab('services')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-[11px] font-bold tracking-widest uppercase flex items-center gap-3 transition-all ${adminTab === 'services' ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/10' : 'text-stone-400 hover:text-white hover:bg-stone-900/50'}`}
                >
                  <Briefcase className="w-4 h-4" /> Services ({data.services?.length || 0})
                </button>
                <button
                  onClick={() => setAdminTab('sections')}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-[11px] font-bold tracking-widest uppercase flex items-center gap-3 transition-all ${adminTab === 'sections' ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/10' : 'text-stone-400 hover:text-white hover:bg-stone-900/50'}`}
                >
                  <Grid className="w-4 h-4" /> Portfolio & Stories
                </button>
                {adminUser?.role === 'super_admin' && (
                  <button
                    onClick={() => setAdminTab('users')}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-[11px] font-bold tracking-widest uppercase flex items-center gap-3 transition-all ${adminTab === 'users' ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/10' : 'text-stone-400 hover:text-white hover:bg-stone-900/50'}`}
                  >
                    <Users className="w-4 h-4" /> User Roles ({usersList.length})
                  </button>
                )}
              </div>

              {/* Tab Workspace Panel */}
              <div className="lg:col-span-9 bg-[#11071c] border border-stone-800 p-8 rounded-xl relative overflow-hidden min-h-[600px]">
                
                {/* 1. LEADS TAB */}
                {adminTab === 'leads' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                      <h3 className="font-serif text-xl text-white flex items-center gap-2">
                        <FileText className="w-5 h-5 text-[#d4af37]" /> Inbound Event Leads ({adminInquiries.length})
                      </h3>
                      <button 
                        onClick={() => fetchInquiries(adminToken || '')}
                        className="text-[9px] text-[#d4af37] tracking-widest uppercase border border-[#d4af37]/20 px-3 py-1 rounded hover:bg-stone-900 transition-colors"
                      >
                        Refresh leads
                      </button>
                    </div>

                    <div className="space-y-4 max-h-[700px] overflow-y-auto pr-2">
                      {adminInquiries.length === 0 ? (
                        <div className="text-center py-16 text-stone-500 text-xs font-light">
                          No inquiries received yet. They will appear here dynamically.
                        </div>
                      ) : (
                        adminInquiries.map((lead) => (
                          <div key={lead.id} className="p-5 rounded-lg bg-stone-950 border border-stone-850 space-y-3 relative group">
                            {adminUser?.role !== 'visitor' && (
                              <button 
                                onClick={() => handleDeleteLead(lead.id)}
                                className="absolute top-4 right-4 text-stone-600 hover:text-red-400 p-1 rounded hover:bg-stone-900 transition-colors"
                                title="Delete Lead"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}

                            <div className="flex items-center justify-between flex-wrap gap-2">
                              <span className="text-xs font-bold text-white uppercase flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5 text-stone-500" /> {lead.name}
                              </span>
                              <span className="text-[10px] text-stone-500 font-mono">
                                {new Date(lead.timestamp).toLocaleString()}
                              </span>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-[11px] text-stone-400">
                              <div>
                                <strong className="text-stone-500 uppercase text-[9px] tracking-wider block">PHONE</strong>
                                <a href={`tel:${lead.phone}`} className="text-[#d4af37] hover:underline font-semibold font-mono">{lead.phone}</a>
                              </div>
                              <div>
                                <strong className="text-stone-500 uppercase text-[9px] tracking-wider block">OCCASION</strong>
                                <span className="text-stone-200 font-medium">{lead.eventType}</span>
                              </div>
                              {lead.eventDate && (
                                <div>
                                  <strong className="text-stone-500 uppercase text-[9px] tracking-wider block">PROPOSED DATE</strong>
                                  <span className="text-stone-300 font-mono">{lead.eventDate}</span>
                                </div>
                              )}
                            </div>

                            <div className="bg-[#07020d] p-3 rounded border border-stone-900 text-xs text-stone-300 font-light leading-relaxed">
                              <strong className="text-stone-500 uppercase text-[9px] tracking-wider block mb-1">CLIENT VISION STATEMENT</strong>
                              {lead.vision}
                            </div>

                            {lead.aiPlanned && (
                              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-amber-500/10 border border-[#d4af37]/20 text-[#d4af37] text-[9px] font-bold tracking-wider uppercase">
                                <Sparkles className="w-3 h-3 animate-pulse" /> Crafted via AI Co-creation
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* 2. WEBSITE COPY TAB */}
                {adminTab === 'settings' && (
                  <div className="space-y-6">
                    <div className="border-b border-stone-800 pb-4">
                      <h3 className="font-serif text-xl text-white flex items-center gap-2">
                        <Layers className="w-5 h-5 text-[#d4af37]" /> Edit Website Theme & Copy
                      </h3>
                    </div>

                    <form onSubmit={handleUpdateAdvancedSettings} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">WEBSITE BUSINESS TITLE</label>
                          <input 
                            type="text" 
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">BUSINESS TAGLINE</label>
                          <input 
                            type="text" 
                            value={editTagline}
                            onChange={(e) => setEditTagline(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">HERO OVERHEAD TITLE</label>
                          <input 
                            type="text" 
                            value={editHeroTitle}
                            onChange={(e) => setEditHeroTitle(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">GOOGLE RATING DISPLAY</label>
                          <input 
                            type="text" 
                            value={editGoogleRating}
                            onChange={(e) => setEditGoogleRating(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white font-mono"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">HERO SUBTITLE STATEMENT</label>
                        <textarea 
                          rows={2}
                          value={editHeroSubtitle}
                          onChange={(e) => setEditHeroSubtitle(e.target.value)}
                          className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">COMPANY PHONE</label>
                          <input 
                            type="text" 
                            value={editPhone}
                            onChange={(e) => setEditPhone(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">INSTAGRAM ID</label>
                          <input 
                            type="text" 
                            value={editInstagram}
                            onChange={(e) => setEditInstagram(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">COMPANY EMAIL</label>
                          <input 
                            type="email" 
                            value={editEmail}
                            onChange={(e) => setEditEmail(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white font-mono"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">YEARS EXPERIENCE (STAT)</label>
                          <input 
                            type="text" 
                            value={editYearsExperience}
                            onChange={(e) => setEditYearsExperience(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">EVENTS COMPLETED (STAT)</label>
                          <input 
                            type="text" 
                            value={editEventsCompleted}
                            onChange={(e) => setEditEventsCompleted(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white font-mono"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">OFFICE ADDRESS</label>
                        <textarea 
                          rows={2}
                          value={editAddress}
                          onChange={(e) => setEditAddress(e.target.value)}
                          className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white resize-none"
                        />
                      </div>

                      {adminUser?.role !== 'visitor' ? (
                        <button 
                          type="submit" 
                          className="w-full py-3 bg-[#d4af37] text-black rounded text-xs font-bold tracking-widest uppercase hover:opacity-90 active:scale-[0.99] transition-all"
                        >
                          Save Configuration
                        </button>
                      ) : (
                        <p className="text-center text-xs text-stone-500 italic">Save option disabled for visitors.</p>
                      )}
                    </form>
                  </div>
                )}

                {/* 3. MEDIA LIBRARY TAB */}
                {adminTab === 'media' && (
                  <div className="space-y-6">
                    <div className="border-b border-stone-800 pb-4">
                      <h3 className="font-serif text-xl text-white flex items-center gap-2">
                        <Camera className="w-5 h-5 text-[#d4af37]" /> Media Asset Manager ({data.media?.length || 0})
                      </h3>
                    </div>

                    {/* Drag-and-drop uploader */}
                    {adminUser?.role !== 'visitor' && (
                      <div className="bg-[#0d0514] border border-stone-800 p-5 rounded-xl space-y-4">
                        <div className="flex items-center gap-4 flex-wrap">
                          <div className="flex-1 min-w-[200px]">
                            <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">MEDIA CATEGORY TAG</label>
                            <select 
                              id="media-category-upload"
                              className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white outline-none"
                            >
                              <option value="Photos">Photos & Imagery</option>
                              <option value="Videos">Videos & Cinematic Clips</option>
                              <option value="Logos">Brand Logo Files</option>
                              <option value="Marketing">Marketing Assets</option>
                              <option value="Documents">Corporate Documents</option>
                            </select>
                          </div>
                        </div>

                        <div className="border border-dashed border-[#d4af37]/30 rounded-lg p-6 text-center bg-[#07020d] hover:border-[#d4af37]/60 transition-colors duration-300 relative cursor-pointer">
                          <input 
                            type="file" 
                            accept="image/*,video/*,.pdf,.doc,.docx"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;

                              setIsUploading(true);
                              setUploadError("");

                              const catSelect = document.getElementById('media-category-upload') as HTMLSelectElement;
                              const selectedCategory = catSelect?.value || 'Photos';

                              const reader = new FileReader();
                              reader.onload = async () => {
                                const base64 = reader.result as string;
                                try {
                                  const response = await fetch('/api/upload', {
                                    method: 'POST',
                                    headers: {
                                      'Content-Type': 'application/json',
                                      'Authorization': `Bearer ${adminToken}`
                                    },
                                    body: JSON.stringify({
                                      filename: file.name,
                                      base64: base64,
                                      category: selectedCategory
                                    })
                                  });

                                  const resData = await response.json();
                                  if (response.ok && resData.url) {
                                    fetchData();
                                    alert(`Successfully uploaded and indexed in category "${selectedCategory}"!`);
                                  } else {
                                    setUploadError(resData.error || "Failed to upload.");
                                  }
                                } catch (err) {
                                  console.error(err);
                                  setUploadError("Network connection failed.");
                                } finally {
                                  setIsUploading(false);
                                }
                              };
                              reader.readAsDataURL(file);
                            }}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                          {isUploading ? (
                            <div className="flex flex-col items-center justify-center gap-2">
                              <Loader2 className="w-8 h-8 animate-spin text-[#d4af37]" />
                              <span className="text-[11px] text-stone-300">Uploading file to storage...</span>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center gap-1.5">
                              <Plus className="w-6 h-6 text-[#d4af37]" />
                              <span className="text-xs text-stone-200 font-medium">Click or Drag & Drop Real Media File</span>
                              <span className="text-[9px] text-stone-500 font-light">Supports JPG, PNG, WEBP, MP4, MOV (Max 15MB)</span>
                            </div>
                          )}
                        </div>
                        {uploadError && <p className="text-[10px] text-red-400 font-light">{uploadError}</p>}
                      </div>
                    )}

                    {/* Media Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[500px] overflow-y-auto pr-2">
                      {(!data.media || data.media.length === 0) ? (
                        <div className="col-span-full text-center py-16 text-stone-500 text-xs font-light">
                          No media assets uploaded yet.
                        </div>
                      ) : (
                        data.media.map((item) => (
                          <div key={item.id} className="bg-stone-950 border border-stone-900 rounded-lg overflow-hidden flex flex-col group relative">
                            {/* File Preview */}
                            <div className="aspect-video bg-black relative flex items-center justify-center overflow-hidden">
                              {item.category === 'Videos' ? (
                                <div className="absolute inset-0 flex items-center justify-center bg-stone-900">
                                  <Film className="w-8 h-8 text-stone-600" />
                                  <video src={item.url} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-90" muted playsInline />
                                </div>
                              ) : item.category === 'Documents' ? (
                                <div className="flex items-center justify-center bg-stone-900 w-full h-full">
                                  <FileText className="w-8 h-8 text-stone-500" />
                                </div>
                              ) : (
                                <img src={item.url} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" />
                              )}
                              
                              {/* Category Badge */}
                              <span className="absolute top-2 left-2 text-[8px] bg-[#d4af37] text-black font-bold uppercase px-1.5 py-0.5 rounded">
                                {item.category}
                              </span>
                            </div>

                            {/* Info */}
                            <div className="p-3 flex-1 flex flex-col justify-between space-y-2">
                              <div className="space-y-1">
                                <p className="text-[10px] text-stone-200 font-medium truncate font-mono" title={item.name}>{item.name}</p>
                                <p className="text-[8px] text-stone-500 font-mono">{item.size || 'Unknown size'}</p>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => {
                                    navigator.clipboard.writeText(item.url);
                                    alert("Media URL successfully copied to clipboard!");
                                  }}
                                  className="flex-1 py-1 bg-stone-900 hover:bg-stone-850 text-stone-300 hover:text-[#d4af37] rounded text-[9px] font-semibold tracking-widest uppercase transition-colors"
                                >
                                  Copy Link
                                </button>
                                {adminUser?.role !== 'visitor' && (
                                  <button
                                    onClick={async () => {
                                      if (!confirm("Are you sure you want to permanently delete this media file from cloud storage?")) return;
                                      try {
                                        const res = await fetch(`/api/media/${item.id}`, {
                                          method: 'DELETE',
                                          headers: { 'Authorization': `Bearer ${adminToken}` }
                                        });
                                        if (res.ok) {
                                          fetchData();
                                        }
                                      } catch (err) {
                                        console.error(err);
                                      }
                                    }}
                                    className="p-1.5 bg-red-950/20 hover:bg-red-950 text-red-400 hover:text-white rounded transition-colors"
                                    title="Delete file permanently"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* 4. BRAND LOGOS TAB */}
                {adminTab === 'logos' && (
                  <div className="space-y-6">
                    <div className="border-b border-stone-800 pb-4">
                      <h3 className="font-serif text-xl text-white flex items-center gap-2">
                        <Award className="w-5 h-5 text-[#d4af37]" /> Brand Logo & Intro Management
                      </h3>
                    </div>

                    <form onSubmit={handleUpdateAdvancedSettings} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">STANDARD LOGO (FAVICON/HEADER LOGO URL)</label>
                            <input 
                              type="text" 
                              placeholder="Copy URL from Media Library"
                              value={editLogoUrl}
                              onChange={(e) => setEditLogoUrl(e.target.value)}
                              className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white font-mono"
                            />
                            {editLogoUrl && (
                              <div className="mt-2 w-16 h-16 rounded border border-stone-850 p-2 bg-stone-950 flex items-center justify-center">
                                <img src={editLogoUrl} className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
                              </div>
                            )}
                          </div>

                          <div>
                            <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">DARK THEME LOGO URL</label>
                            <input 
                              type="text" 
                              placeholder="Optional logo file for dark backdrop"
                              value={editLogoDarkUrl}
                              onChange={(e) => setEditLogoDarkUrl(e.target.value)}
                              className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white font-mono"
                            />
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">ANIMATED LOGO GIF URL</label>
                            <input 
                              type="text" 
                              placeholder="Animated file url"
                              value={editLogoAnimatedUrl}
                              onChange={(e) => setEditLogoAnimatedUrl(e.target.value)}
                              className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white font-mono"
                            />
                          </div>

                          <div>
                            <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">3D LOGO CINEMATIC VIDEO URL (.MP4)</label>
                            <input 
                              type="text" 
                              placeholder="Autoplays during cinematic intro overlay"
                              value={editLogo3dVideoUrl}
                              onChange={(e) => setEditLogo3dVideoUrl(e.target.value)}
                              className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white font-mono"
                            />
                            {editLogo3dVideoUrl && (
                              <div className="mt-2 max-w-[200px] aspect-video rounded overflow-hidden border border-stone-850 bg-stone-950 relative">
                                <video src={editLogo3dVideoUrl} className="w-full h-full object-cover" autoPlay loop muted playsInline />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#0d0514] border border-stone-800/60 p-4 rounded-xl flex items-center justify-between">
                        <div>
                          <strong className="block text-white text-xs font-semibold uppercase">Disable Cinematic Entrance Screen</strong>
                          <span className="text-[10px] text-stone-400 font-light block">Bypasses the royal 3D monogram intro on home landing.</span>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={editLogoIntroDisabled}
                          onChange={(e) => setEditLogoIntroDisabled(e.target.checked)}
                          className="w-4 h-4 accent-[#d4af37] cursor-pointer"
                        />
                      </div>

                      {adminUser?.role !== 'visitor' ? (
                        <button 
                          type="submit" 
                          className="w-full py-3 bg-[#d4af37] text-black rounded text-xs font-bold tracking-widest uppercase hover:opacity-90"
                        >
                          Save Logo Configuration
                        </button>
                      ) : (
                        <p className="text-center text-xs text-stone-500 italic">Save disabled for visitors.</p>
                      )}
                    </form>
                  </div>
                )}

                {/* 5. VIDEO BACKDROP TAB */}
                {adminTab === 'videos' && (
                  <div className="space-y-6">
                    <div className="border-b border-stone-800 pb-4">
                      <h3 className="font-serif text-xl text-white flex items-center gap-2">
                        <Film className="w-5 h-5 text-[#d4af37]" /> Cinematic Video Backdrop
                      </h3>
                    </div>

                    <form onSubmit={handleUpdateAdvancedSettings} className="space-y-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">HOMEPAGE HERO BACKDROP VIDEO (.MP4 URL)</label>
                          <input 
                            type="text" 
                            placeholder="Copy .mp4 link from Media Library"
                            value={editHeroVideoUrl}
                            onChange={(e) => setEditHeroVideoUrl(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">MOBILE SPECIFIC VIDEO VERSION (OPTIONAL)</label>
                          <input 
                            type="text" 
                            placeholder="Compressed .mp4 version optimized for mobile bandwidth"
                            value={editHeroVideoMobileUrl}
                            onChange={(e) => setEditHeroVideoMobileUrl(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white font-mono"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-[#0d0514] border border-stone-800/60 p-4 rounded-xl flex items-center justify-between">
                          <div>
                            <strong className="block text-white text-xs font-semibold uppercase">Autoplay Video Loop</strong>
                            <span className="text-[10px] text-stone-400 font-light block">Videos loop automatically and silently.</span>
                          </div>
                          <input 
                            type="checkbox" 
                            checked={editHeroVideoAutoplay}
                            onChange={(e) => setEditHeroVideoAutoplay(e.target.checked)}
                            className="w-4 h-4 accent-[#d4af37] cursor-pointer"
                          />
                        </div>

                        <div className="bg-[#0d0514] border border-stone-800/60 p-4 rounded-xl flex items-center justify-between">
                          <div>
                            <strong className="block text-white text-xs font-semibold uppercase">Disable Backdrop Video Section</strong>
                            <span className="text-[10px] text-stone-400 font-light block">Hides background video players and runs with Mysore Silk design.</span>
                          </div>
                          <input 
                            type="checkbox" 
                            checked={editHeroVideoDisabled}
                            onChange={(e) => setEditHeroVideoDisabled(e.target.checked)}
                            className="w-4 h-4 accent-[#d4af37] cursor-pointer"
                          />
                        </div>
                      </div>

                      {adminUser?.role !== 'visitor' ? (
                        <button 
                          type="submit" 
                          className="w-full py-3 bg-[#d4af37] text-black rounded text-xs font-bold tracking-widest uppercase hover:opacity-90"
                        >
                          Save Video Configuration
                        </button>
                      ) : (
                        <p className="text-center text-xs text-stone-500 italic">Save disabled for visitors.</p>
                      )}
                    </form>
                  </div>
                )}

                {/* 6. SERVICES EDITOR TAB */}
                {adminTab === 'services' && (
                  <div className="space-y-6">
                    <div className="border-b border-stone-800 pb-4">
                      <h3 className="font-serif text-xl text-white flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-[#d4af37]" /> Core Services Customization ({data.services?.length || 0})
                      </h3>
                    </div>

                    {/* Active Services List */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[300px] overflow-y-auto pr-2">
                      {data.services?.map((svc) => (
                        <div key={svc.id} className="p-4 rounded-lg bg-stone-950 border border-stone-900 flex justify-between items-start gap-4">
                          <div>
                            <span className="text-[9px] uppercase tracking-wider text-[#d4af37] font-semibold">{svc.icon} icon</span>
                            <h4 className="text-sm font-semibold text-white mt-0.5">{svc.name}</h4>
                            <p className="text-[11px] text-stone-400 line-clamp-2 mt-1">{svc.description}</p>
                          </div>

                          {adminUser?.role !== 'visitor' && (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  setEditingServiceId(svc.id);
                                  setNewServiceName(svc.name);
                                  setNewServiceIcon(svc.icon);
                                  setNewServiceDesc(svc.description);
                                  setNewServiceFeatures(svc.features?.join(', ') || '');
                                }}
                                className="text-[10px] text-stone-400 hover:text-[#d4af37] font-bold uppercase transition-colors"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteService(svc.id)}
                                className="text-stone-500 hover:text-red-400"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Service Create/Edit Form */}
                    {adminUser?.role !== 'visitor' && (
                      <div className="bg-[#0d0514] border border-stone-800 p-5 rounded-xl space-y-4">
                        <h4 className="font-serif text-md text-white border-b border-stone-850 pb-2">
                          {editingServiceId ? 'Update Selected Service' : 'Introduce a New Dynamic Service'}
                        </h4>

                        <form onSubmit={handleCreateOrUpdateService} className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">SERVICE NAME</label>
                              <input 
                                type="text" 
                                required
                                value={newServiceName}
                                onChange={(e) => setNewServiceName(e.target.value)}
                                className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">DISPLAY ICON ACCENT</label>
                              <select 
                                value={newServiceIcon}
                                onChange={(e) => setNewServiceIcon(e.target.value)}
                                className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white"
                              >
                                <option value="Heart">Heart (Traditional & Weddings)</option>
                                <option value="Briefcase">Briefcase (Corporate Accents)</option>
                                <option value="GraduationCap">GraduationCap (Alumni Reunions)</option>
                                <option value="Music">Music (Sangeet & Entertainment)</option>
                                <option value="Sparkles">Sparkles (General Luxury)</option>
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">BULLET FEATURE DETAILS (COMMA SEPARATED)</label>
                            <input 
                              type="text" 
                              placeholder="Heritage decor curation, Guest lists hospitality, Royal feast oversight"
                              value={newServiceFeatures}
                              onChange={(e) => setNewServiceFeatures(e.target.value)}
                              className="w-full bg-stone-900 border border-stone-800 rounded py-2.5 px-3 text-xs text-white"
                            />
                          </div>

                          <div>
                            <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">SHORT SERVICE DESCRIPTION</label>
                            <textarea 
                              rows={2}
                              required
                              value={newServiceDesc}
                              onChange={(e) => setNewServiceDesc(e.target.value)}
                              className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white resize-none"
                            />
                          </div>

                          <div className="flex gap-3">
                            <button 
                              type="submit" 
                              className="flex-1 py-2 bg-[#d4af37] text-black rounded text-[11px] font-bold tracking-wider uppercase hover:opacity-90"
                            >
                              {editingServiceId ? 'Update Service details' : 'Publish New Service'}
                            </button>
                            {editingServiceId && (
                              <button 
                                type="button"
                                onClick={() => {
                                  setEditingServiceId(null);
                                  setNewServiceName('');
                                  setNewServiceDesc('');
                                  setNewServiceFeatures('');
                                }}
                                className="px-4 py-2 border border-stone-800 hover:border-white text-stone-300 rounded text-[11px] uppercase"
                              >
                                Cancel
                              </button>
                            )}
                          </div>
                        </form>
                      </div>
                    )}
                  </div>
                )}

                {/* 7. SHOWCASE & STORIES TAB */}
                {adminTab === 'sections' && (
                  <div className="space-y-12">
                    {/* SECTION A: GALLERY */}
                    <div className="space-y-6">
                      <div className="border-b border-stone-800 pb-4">
                        <h3 className="font-serif text-lg text-white flex items-center gap-2">
                          <Grid className="w-4 h-4 text-[#d4af37]" /> Event Showcase Gallery ({data.gallery.length})
                        </h3>
                      </div>

                      {adminUser?.role !== 'visitor' && (
                        <form onSubmit={handleCreateGalleryItem} className="bg-[#0d0514] border border-stone-800 p-5 rounded-xl space-y-4">
                          <h4 className="text-xs text-stone-300 uppercase font-bold tracking-wider">Publish Showcase Item (Photo / Video)</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">EVENT TITLE</label>
                              <input 
                                type="text" 
                                required
                                placeholder="Traditional heritage-style Mandap"
                                value={newGalleryTitle}
                                onChange={(e) => setNewGalleryTitle(e.target.value)}
                                className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">AESTHETIC CATEGORY</label>
                              <select 
                                value={newGalleryCategory}
                                onChange={(e) => setNewGalleryCategory(e.target.value)}
                                className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white"
                              >
                                <option value="Weddings">Weddings</option>
                                <option value="Corporate Events">Corporate Events</option>
                                <option value="Alumni Reunions">Alumni Reunions</option>
                                <option value="Cultural Events">Cultural Events</option>
                                <option value="Private Celebrations">Private Celebrations</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">IMAGE COVER URL (OPTIONAL IF VIDEO GIVEN)</label>
                              <input 
                                type="text" 
                                placeholder="https://... or copy paste from media library"
                                value={newGalleryUrl}
                                onChange={(e) => setNewGalleryUrl(e.target.value)}
                                className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white font-mono"
                              />
                              <p className="text-[8px] text-stone-500 mt-1 font-light">Serves as the poster image or default image showcase.</p>
                            </div>
                            <div>
                              <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">VIDEO URL (OPTIONAL, .MP4 / YOUTUBE / VIMEO)</label>
                              <input 
                                type="text" 
                                placeholder="https://... or paste video from media library"
                                value={newGalleryVideoUrl}
                                onChange={(e) => setNewGalleryVideoUrl(e.target.value)}
                                className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white font-mono"
                              />
                              <p className="text-[8px] text-stone-500 mt-1 font-light">Adds an interactive video playback overlay to the showcase card.</p>
                            </div>
                          </div>

                          <div>
                            <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">SHORT DESCRIPTION</label>
                            <textarea 
                              rows={2}
                              placeholder="Traditional drapes and golden floral chandeliers..."
                              value={newGalleryDesc}
                              onChange={(e) => setNewGalleryDesc(e.target.value)}
                              className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white resize-none"
                            />
                          </div>

                          <button 
                            type="submit" 
                            className="w-full py-2 bg-[#d4af37] text-black rounded text-[11px] font-bold tracking-wider uppercase hover:opacity-90"
                          >
                            Publish Showcase Item
                          </button>
                        </form>
                      )}

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[300px] overflow-y-auto pr-2">
                        {data.gallery.map((item) => (
                          <div key={item.id} className="relative aspect-video rounded border border-stone-900 overflow-hidden group">
                            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            {item.videoUrl && (
                              <div className="absolute top-2 left-2 w-6 h-6 rounded-full bg-black/70 border border-[#d4af37]/30 flex items-center justify-center">
                                <Film className="w-3 h-3 text-[#d4af37]" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 flex flex-col justify-end p-2 transition-all duration-300">
                              <span className="text-[9px] uppercase text-[#d4af37] font-bold flex items-center gap-1">
                                {item.category} {item.videoUrl && "• Video"}
                              </span>
                              <p className="text-[10px] text-white font-semibold truncate mt-0.5">{item.title}</p>
                              {adminUser?.role !== 'visitor' && (
                                <button
                                  onClick={() => handleDeleteGalleryItem(item.id)}
                                  className="mt-1.5 self-start px-2 py-0.5 bg-red-600 hover:bg-red-700 text-white text-[8px] tracking-wider uppercase rounded font-bold transition-all"
                                >
                                  Delete
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* SECTION B: TESTIMONIALS */}
                    <div className="space-y-6">
                      <div className="border-b border-stone-800 pb-4">
                        <h3 className="font-serif text-lg text-white flex items-center gap-2">
                          <Compass className="w-4 h-4 text-[#d4af37]" /> Client Testimony Stories ({data.testimonials.length})
                        </h3>
                      </div>

                      {adminUser?.role !== 'visitor' && (
                        <form onSubmit={handleCreateTestimonial} className="bg-[#0d0514] border border-stone-800 p-5 rounded-xl space-y-4">
                          <h4 className="text-xs text-stone-300 uppercase font-bold tracking-wider">Add Client Testimony Story</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">CLIENT AUTHOR NAME</label>
                              <input 
                                type="text" 
                                required
                                placeholder="Dr. Deekshith"
                                value={newTestimonialAuthor}
                                onChange={(e) => setNewTestimonialAuthor(e.target.value)}
                                className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">EVENT REFERENCE</label>
                              <input 
                                type="text" 
                                placeholder="BMC 20-Year Grand Reunion"
                                value={newTestimonialEvent}
                                onChange={(e) => setNewTestimonialEvent(e.target.value)}
                                className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">STARS (1 - 5)</label>
                            <input 
                              type="number" 
                              min={1} 
                              max={5}
                              value={newTestimonialStars}
                              onChange={(e) => setNewTestimonialStars(Number(e.target.value))}
                              className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white font-mono"
                            />
                          </div>

                          <div>
                            <label className="block text-[9px] tracking-wider text-stone-400 uppercase mb-1">CLIENT REVIEW VERBATIM</label>
                            <textarea 
                              rows={3}
                              required
                              placeholder="Shashanth and team delivered sheer perfection..."
                              value={newTestimonialText}
                              onChange={(e) => setNewTestimonialText(e.target.value)}
                              className="w-full bg-stone-900 border border-stone-800 rounded py-2 px-3 text-xs text-white resize-none"
                            />
                          </div>

                          <button 
                            type="submit" 
                            className="w-full py-2 bg-[#d4af37] text-black rounded text-[11px] font-bold tracking-wider uppercase"
                          >
                            Publish Client Story
                          </button>
                        </form>
                      )}

                      <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                        {data.testimonials.map((story) => (
                          <div key={story.id} className="p-4 bg-stone-950 border border-stone-900 rounded-lg flex justify-between items-start gap-4">
                            <div>
                              <div className="flex gap-0.5 text-amber-400">
                                {[...Array(story.stars)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                              </div>
                              <h5 className="text-xs font-bold text-white uppercase mt-1">{story.author}</h5>
                              <p className="text-[10px] text-[#d4af37]">{story.event}</p>
                              <p className="text-stone-400 text-xs mt-1.5 font-light">"{story.text}"</p>
                            </div>
                            {adminUser?.role !== 'visitor' && (
                              <button
                                onClick={() => handleDeleteTestimonial(story.id)}
                                className="text-stone-500 hover:text-red-400"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 8. ACCESS & ROLES TAB */}
                {adminTab === 'users' && adminUser?.role === 'super_admin' && (
                  <div className="space-y-6">
                    <div className="border-b border-stone-800 pb-4">
                      <h3 className="font-serif text-xl text-white flex items-center gap-2">
                        <Lock className="w-5 h-5 text-[#d4af37]" /> Role-Based Access Control
                      </h3>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-stone-800 text-stone-500 uppercase tracking-wider text-[9px]">
                            <th className="py-3 px-4">Operator Email</th>
                            <th className="py-3 px-4">Role Privileges</th>
                            <th className="py-3 px-4">Date Registered</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-900 text-stone-300">
                          {usersList.length === 0 ? (
                            <tr>
                              <td colSpan={4} className="text-center py-12 text-stone-600 font-light">
                                No cloud user records found.
                              </td>
                            </tr>
                          ) : (
                            usersList.map((user) => (
                              <tr key={user.id} className="hover:bg-stone-900/10 font-mono">
                                <td className="py-3 px-4 font-semibold text-white">{user.email}</td>
                                <td className="py-3 px-4">
                                  <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${user.role === 'super_admin' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : user.role === 'admin' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-stone-500/10 text-stone-400 border border-stone-500/20'}`}>
                                    {user.role}
                                  </span>
                                </td>
                                <td className="py-3 px-4 text-[10px] text-stone-500">
                                  {user.created_at ? new Date(user.created_at).toLocaleDateString() : 'Historical'}
                                </td>
                                <td className="py-3 px-4 text-right">
                                  {user.id !== 'local-admin' ? (
                                    <select
                                      value={user.role}
                                      onChange={(e) => handleUpdateUserRole(user.id, e.target.value)}
                                      className="bg-stone-900 border border-stone-800 rounded py-1 px-2 text-[10px] text-white"
                                    >
                                      <option value="visitor">Set as Visitor</option>
                                      <option value="admin">Set as Admin</option>
                                      <option value="super_admin">Set as Super Admin</option>
                                    </select>
                                  ) : (
                                    <span className="text-[10px] text-stone-600 italic">Core System</span>
                                  )}
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

              </div>

            </div>
          </div>
        </section>
      )}

      {/* SOCIAL PROOF / TRUST STRIP */}
      <section className="bg-gradient-to-b from-[#010103] to-black border-t border-stone-900 py-12 px-6 relative z-10 overflow-hidden">
        {/* Subtle royal glow behind */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[150px] bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            
            {/* Left side: Premium Trust Metrics */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-3 max-w-md">
              <div className="inline-flex items-center gap-2 bg-[#d4af37]/5 border border-[#d4af37]/20 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] text-[#d4af37] font-semibold">
                <Sparkles className="w-3 h-3 text-[#d4af37] animate-pulse" />
                Live Visual Storytelling
              </div>
              <h4 className="font-serif text-2xl text-white font-light tracking-wide">
                Witness Our Royal Celebrations
              </h4>
              <p className="text-xs text-stone-400 font-light leading-relaxed">
                Explore real-time wedding highlights, alumni reunions, and heritage celebrations. Follow our master designers crafting bespoke moments daily.
              </p>
              
              {/* Trust Badge with Google rating */}
              <div className="flex items-center gap-6 pt-2">
                <div className="flex items-center gap-2">
                  <div className="flex text-[#d4af37]">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                  <span className="font-serif text-xs text-[#f8f2e2] font-semibold">
                    {data.settings?.googleRating || defaultSettings.googleRating} Rating
                  </span>
                </div>
                <div className="w-[1px] h-4 bg-stone-800"></div>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-xs text-[#d4af37] font-medium">
                    {data.settings?.eventsCompleted || defaultSettings.eventsCompleted}
                  </span>
                  <span className="text-[10px] text-stone-500 uppercase tracking-wider font-light">
                    Events Orchestrated
                  </span>
                </div>
              </div>
            </div>

            {/* Right side: Elegant Grid with Link buttons */}
            <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-6">
              
              {/* Mini Interactive Preview Cards simulating Instagram feed with high-end vibes */}
              <div className="flex items-center -space-x-3 sm:-space-x-4">
                {[
                  {
                    img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=150",
                    tag: "#Heritage"
                  },
                  {
                    img: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&q=80&w=150",
                    tag: "#Royal"
                  },
                  {
                    img: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=150",
                    tag: "#Moments"
                  },
                  {
                    img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=150",
                    tag: "#Mysuru"
                  }
                ].map((feed, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ 
                      y: -8, 
                      scale: 1.1, 
                      zIndex: 30,
                      rotate: idx % 2 === 0 ? 3 : -3,
                      boxShadow: "0 12px 24px rgba(212,175,55,0.15)"
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 border-[#d4af37]/20 bg-stone-900 cursor-pointer shadow-lg first:ml-0"
                  >
                    <img 
                      src={feed.img} 
                      alt="Social proof preview" 
                      className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-1">
                      <span className="text-[8px] text-[#d4af37] font-semibold tracking-wider">{feed.tag}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 min-w-[200px]">
                {data.settings?.instagram && (
                  <a
                    href={`https://instagram.com/${data.settings?.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#d4af37] to-[#e8c96a] text-black px-6 py-3 rounded-full font-serif text-xs uppercase tracking-widest font-semibold hover:shadow-[0_4px_20px_rgba(212,175,55,0.4)] transition-all duration-300 hover:scale-[1.03]"
                  >
                    <Instagram className="w-4 h-4 stroke-[2.5]" />
                    <span>Follow Instagram</span>
                  </a>
                )}
                
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-2 border border-stone-800 hover:border-[#d4af37]/40 bg-stone-950/60 text-stone-300 hover:text-white px-6 py-3 rounded-full font-serif text-[10px] uppercase tracking-widest font-medium transition-all duration-300"
                >
                  <Compass className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Explore Portfolio</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black border-t border-stone-900 py-20 px-6 relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          
          {/* Royal Logo Emblem or Monogram */}
          <div className="mb-6 flex flex-col items-center">
            <div className="w-10 h-10 rounded-full border border-[#d4af37]/30 flex items-center justify-center bg-[#d4af37]/5 mb-3">
              <Award className="w-4 h-4 text-[#d4af37]" />
            </div>
            <div className="font-serif text-2xl tracking-[0.3em] text-[#d4af37] uppercase text-center">
              INDRAJITH PRODUCTIONS
            </div>
            <div className="text-[9px] tracking-[0.4em] text-stone-500 uppercase mt-1">Bespoke Event Orchestrators</div>
          </div>
          
          {/* Aesthetic Tagline */}
          <p className="font-serif text-[#9b8fa8] text-sm italic tracking-wide max-w-xl mx-auto leading-relaxed text-center mb-10">
            "Pure Passion · Perfect Execution. We weave traditions, celebrate friendships, and orchestrate timeless moments with an elegant heritage touch in Karnataka."
          </p>

          {/* Premium Footer Navigation with elegant Serif typeface */}
          <div className="w-full max-w-3xl border-t border-b border-stone-900 py-6 mb-10">
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-xs font-serif tracking-[0.2em] uppercase text-stone-400">
              <a href="#services" className="hover:text-[#d4af37] transition-all duration-300 hover:tracking-[0.25em]">
                Services
              </a>
              <a href="#gallery" className="hover:text-[#d4af37] transition-all duration-300 hover:tracking-[0.25em]">
                Showcase
              </a>
              <a href="#about" className="hover:text-[#d4af37] transition-all duration-300 hover:tracking-[0.25em]">
                Office
              </a>
              <a href="#testimonials" className="hover:text-[#d4af37] transition-all duration-300 hover:tracking-[0.25em]">
                Stories
              </a>
              <a href="#contact" className="hover:text-[#d4af37] transition-all duration-300 hover:tracking-[0.25em]">
                Reserve
              </a>
            </div>
          </div>

          {/* Luxury Contact and Location Details styled in Premium Serif */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl text-center md:text-left mb-12">
            
            {/* Headquarters Location */}
            <div className="flex flex-col items-center md:items-start space-y-2">
              <span className="font-serif text-[10px] tracking-[0.25em] text-[#d4af37]/80 uppercase font-semibold">
                BOUTIQUE HEADQUARTERS
              </span>
              <p className="font-serif text-stone-300 text-xs tracking-wider leading-relaxed italic max-w-xs">
                {data.settings?.address || defaultSettings.address}
              </p>
            </div>

            {/* Direct Line */}
            <div className="flex flex-col items-center md:items-center space-y-2">
              <span className="font-serif text-[10px] tracking-[0.25em] text-[#d4af37]/80 uppercase font-semibold">
                DIRECT CONCIERGE LINE
              </span>
              <a 
                href={`tel:${(data.settings?.phone || defaultSettings.phone).replace(/\s+/g, '')}`}
                className="font-serif text-[#f8f2e2] text-sm tracking-widest hover:text-[#d4af37] transition-colors font-medium block"
              >
                {data.settings?.phone || defaultSettings.phone}
              </a>
              <span className="font-serif text-[9px] text-stone-500 tracking-widest uppercase italic text-center">
                Available Daily 9:00 AM — 9:00 PM
              </span>
            </div>

            {/* Inquiries */}
            <div className="flex flex-col items-center md:items-end space-y-2">
              <span className="font-serif text-[10px] tracking-[0.25em] text-[#d4af37]/80 uppercase font-semibold">
                DIGITAL COMMUNICATIONS
              </span>
              <a 
                href={`mailto:${data.settings?.email || defaultSettings.email}`}
                className="font-serif text-stone-300 text-xs tracking-wider hover:text-[#d4af37] transition-colors italic block"
              >
                {data.settings?.email || defaultSettings.email}
              </a>
              {data.settings?.instagram && (
                <a 
                  href={`https://instagram.com/${data.settings?.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-[11px] text-[#d4af37]/90 tracking-wider hover:text-[#f8f2e2] transition-colors block"
                >
                  @{data.settings?.instagram}
                </a>
              )}
            </div>

          </div>

          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/40 to-transparent mb-6"></div>

          {/* Copyright & Location Emphasis */}
          <div className="font-serif text-[9px] text-stone-500 tracking-[0.25em] text-center uppercase space-y-1">
            <p>© 2026 INDRAJITH PRODUCTIONS · REGISTERED BRAND</p>
            <p className="text-stone-600">MYSURU, KARNATAKA · CHENNAI · BENGALURU</p>
            <p className="text-[#d4af37]/40 font-light italic tracking-widest lowercase mt-2">perfectly executed with royal passion</p>
          </div>

        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON (DESKTOP/TABLET ONLY) */}
      <a 
        href={`https://wa.me/${(data.settings?.phone || defaultSettings.phone).replace(/[^0-9]/g, '').length === 10 ? '91' : ''}${(data.settings?.phone || defaultSettings.phone).replace(/[^0-9]/g, '')}`} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[200] w-14 h-14 bg-gradient-to-tr from-green-500 to-emerald-600 rounded-full hidden md:flex items-center justify-center text-white shadow-[0_5px_20px_rgba(16,185,129,0.4)] hover:scale-110 transition-transform duration-300"
        title="Chat on WhatsApp"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>

      {/* PERSISTENT MOBILE BOTTOM NAVIGATION BAR FOR CONVERSIONS */}
      <div className="fixed bottom-0 left-0 right-0 z-[250] md:hidden bg-[#07020d]/95 backdrop-blur-md border-t border-[#d4af37]/20 px-4 py-3 pb-safe shadow-[0_-10px_30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-3 w-full max-w-md mx-auto">
          {/* High-Contrast CALL Button */}
          <a
            href={`tel:${(data.settings?.phone || defaultSettings.phone).replace(/[^0-9]/g, '')}`}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#d4af37] to-[#e8c96a] text-black h-12 rounded-xl text-xs font-serif font-bold tracking-widest uppercase shadow-[0_4px_15px_rgba(212,175,55,0.3)] hover:opacity-95 active:scale-95 transition-all text-center"
          >
            <Phone className="w-4 h-4 text-black stroke-[2.5]" />
            <span>Call Us</span>
          </a>

          {/* High-Contrast WHATSAPP Button */}
          <a
            href={`https://wa.me/${(data.settings?.phone || defaultSettings.phone).replace(/[^0-9]/g, '').length === 10 ? '91' : ''}${(data.settings?.phone || defaultSettings.phone).replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-500 text-white h-12 rounded-xl text-xs font-serif font-bold tracking-widest uppercase shadow-[0_4px_15px_rgba(16,185,129,0.3)] hover:opacity-95 active:scale-95 transition-all text-center"
          >
            <MessageCircle className="w-4 h-4 text-white stroke-[2.5]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* SHOWCASE LIGHTBOX MODAL */}
      {activeLightboxItem && (() => {
        const { type, embedUrl } = (() => {
          const url = activeLightboxItem.videoUrl || '';
          if (!url) return { type: 'image' as const, embedUrl: '' };
          
          // YouTube matches
          const ytMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i);
          if (ytMatch) {
            return { type: 'youtube' as const, embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0` };
          }
          
          // Vimeo matches
          const vimeoMatch = url.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)([0-9]+)/i);
          if (vimeoMatch) {
            return { type: 'vimeo' as const, embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1` };
          }
          
          // Direct MP4 or similar
          return { type: 'direct' as const, embedUrl: url };
        })();

        return (
          <div className="fixed inset-0 z-[400] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-[fadeIn_0.3s_ease-out]">
            <div className="relative max-w-5xl w-full bg-[#0c0615] border border-[#d4af37]/20 rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(212,175,55,0.25)] flex flex-col lg:flex-row min-h-[300px] max-h-[90vh]">
              
              {/* Close Button */}
              <button 
                onClick={() => setActiveLightboxItem(null)}
                className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-black/60 border border-stone-800 text-stone-300 hover:text-[#d4af37] transition-colors"
                title="Close Showcase"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Media Section (Left or Top) */}
              <div className="lg:w-[65%] bg-black flex items-center justify-center relative aspect-video lg:aspect-auto min-h-[250px] lg:min-h-0 overflow-hidden">
                {activeLightboxItem.videoUrl ? (
                  type === 'youtube' || type === 'vimeo' ? (
                    <iframe
                      src={embedUrl}
                      title={activeLightboxItem.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full absolute inset-0 bg-black"
                    />
                  ) : (
                    <video
                      src={embedUrl}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-contain absolute inset-0 bg-black"
                    />
                  )
                ) : (
                  <img
                    src={activeLightboxItem.imageUrl}
                    alt={activeLightboxItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain absolute inset-0"
                  />
                )}
              </div>

              {/* Information Section (Right or Bottom) */}
              <div className="lg:w-[35%] p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-gradient-to-b from-[#11071c] to-[#07020d] border-t lg:border-t-0 lg:border-l border-stone-900">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className="inline-block bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-[10px] tracking-widest font-bold uppercase px-3 py-1 rounded-full">
                      {activeLightboxItem.category} {activeLightboxItem.videoUrl && "• Cinematic Film"}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-white font-light leading-snug tracking-wide">
                      {activeLightboxItem.title}
                    </h3>
                  </div>

                  <p className="text-stone-300 text-xs font-light leading-relaxed whitespace-pre-line">
                    {activeLightboxItem.description}
                  </p>
                </div>

                <div className="pt-8 space-y-3">
                  <a
                    href="#contact"
                    onClick={() => setActiveLightboxItem(null)}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#d4af37] to-[#e8c96a] text-black py-3 rounded-full font-serif text-xs uppercase tracking-widest font-semibold hover:opacity-90 transition-all text-center"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Inquire About Similar Setup</span>
                  </a>
                  <button
                    onClick={() => setActiveLightboxItem(null)}
                    className="w-full text-center text-[10px] uppercase tracking-widest text-stone-500 hover:text-stone-300 font-medium py-1"
                  >
                    Back to Showcase
                  </button>
                </div>
              </div>

            </div>
          </div>
        );
      })()}

      {/* ADMIN LOGIN MODAL BOX */}
      {showAdminLogin && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 bg-black/85 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]">
          <div className="bg-[#11071c] border border-[#d4af37]/35 max-w-md w-full p-8 rounded-2xl relative shadow-[0_0_50px_rgba(212,175,55,0.25)]">
            <button 
              onClick={() => setShowAdminLogin(false)}
              className="absolute top-4 right-4 text-stone-500 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-full border border-[#d4af37]/25 flex items-center justify-center mx-auto mb-4 bg-[#d4af37]/5">
                <Lock className="w-5 h-5 text-[#d4af37]" />
              </div>
              <h3 className="font-serif text-xl text-white">Admin Clearance Portal</h3>
              <p className="text-[10px] text-[#9b8fa8] uppercase tracking-wider mt-1">Please enter your secret password</p>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <input 
                  type="password" 
                  required
                  placeholder="Passcode (e.g. mysururoyal)" 
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full bg-[#0d0514] border border-[#d4af37]/20 focus:border-[#d4af37] rounded-lg py-3 px-4 text-xs sm:text-sm text-stone-200 outline-none placeholder-stone-700 text-center"
                />
              </div>

              {loginError && (
                <p className="text-xs text-red-400 text-center font-light leading-relaxed">{loginError}</p>
              )}

              <button 
                type="submit" 
                className="w-full py-3 bg-[#d4af37] text-black rounded-lg text-xs font-bold tracking-widest uppercase transition-all duration-300"
              >
                Sign In Dashboard
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
