import React, { useState, useEffect } from 'react';
import { Heart, ShieldCheck, Sparkles, Truck, Gift, Palette, Package, Mail, Phone, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { cmsService } from '../api/cmsService';
import aboutToysImg from '../assets/about-toys.jpg';

export default function AboutPage() {
  const [footerData, setFooterData] = useState(null);

  useEffect(() => {
    cmsService.getFooter()
      .then((res) => {
        if (res.data) setFooterData(res.data);
      })
      .catch(console.error);
  }, []);

  const supportEmail = footerData?.email || 'marakathaisupport@gmail.com';
  const supportPhone = footerData?.phone || '9500904638';
  const storeAddress = footerData?.address || '6/202A, 1A Sengathurai Road, Kadampadi, Sulur, Coimbatore, Tamil Nadu';

  const values = [
    {
      icon: ShieldCheck,
      title: 'Child-Safe Craftsmanship',
      description: 'Thoughtfully finished wooden toys and educational games designed with smooth edges and durable materials for everyday play.',
    },
    {
      icon: Sparkles,
      title: 'Play-Based Learning',
      description: 'From busy books and Montessori puzzles to classic wooden board games, every piece supports fine motor skills and curiosity.',
    },
    {
      icon: Truck,
      title: 'Pan-India Delivery',
      description: 'Reliable shipping from our Coimbatore warehouse with transparent GST invoicing, order tracking, and careful protective packing.',
    },
    {
      icon: Heart,
      title: 'Made for Families & Schools',
      description: 'Whether you are shopping for a single birthday gift or outfitting a preschool classroom, we tailor every experience with care.',
    },
  ];

  const offerings = [
    {
      icon: Package,
      title: 'Wooden & Educational Toys',
      description: 'Explore age-grouped wooden puzzles, activity boards, and classic indoor games crafted to last.',
      to: '/products',
      cta: 'Browse Shop',
    },
    {
      icon: Palette,
      title: 'Custom Toy Orders',
      description: 'Need personalised engraving, custom themes, or tailored sizing? Submit your customisation request directly.',
      to: '/customize',
      cta: 'Customize Order',
    },
    {
      icon: Package,
      title: 'Bulk & Institutional Orders',
      description: 'Special pricing and dedicated coordination for schools, Montessori centres, return gifts, and corporate events.',
      to: '/bulk-orders',
      cta: 'Request Bulk Order',
    },
    {
      icon: Gift,
      title: 'Gift Sets & Cards',
      description: 'Curated wooden gift hampers and greeting cards ready for birthdays, festivals, and milestones.',
      to: '/gift-and-card',
      cta: 'Explore Gifts',
    },
  ];

  return (
    <section className="bg-[#FDF9F1] min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans text-[#141225]">
      <div className="container mx-auto space-y-8">
        {/* Hero Card */}
        <div className="bg-white rounded-3xl border border-[#E6DFD4] shadow-sm p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Side Image */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#E6DFD4] bg-[#FDF9F1] aspect-[4/3]">
                <img
                  src={aboutToysImg}
                  alt="Marakathai Wooden Toys"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right Side Text */}
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AA7327]">
                MARAKATHAI &nbsp;/&nbsp; OUR STORY
              </p>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#141225]">
                Made for Little Hands, Loved for Years
              </h1>
              <p className="text-base text-[#6D625C] leading-relaxed">
                Marakathai (மரக்கதை) brings timeless wooden toys, interactive busy books, and screen-free educational games from Sulur, Tamil Nadu to families and classrooms across India.
              </p>
              <p className="text-sm sm:text-base text-[#4A3E38] leading-relaxed">
                We believe the best childhood memories are built away from screens—through tactile puzzles, imaginative wooden playsets, and board games that bring parents and children together around the table.
              </p>
              <p className="text-sm sm:text-base text-[#4A3E38] leading-relaxed">
                Every product in our catalog is selected and packed with attention to safety, developmental value, and lasting quality—backed by clear pricing, GST-compliant billing, and dedicated customer support.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-[#E6DFD4] p-6 shadow-sm space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FDF9F1] border border-[#E6DFD4] flex items-center justify-center text-[#8B5E3C]">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-serif font-bold text-[#141225]">{item.title}</h2>
                <p className="text-sm text-[#6D625C] leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* What We Offer */}
        <div className="bg-white rounded-3xl border border-[#E6DFD4] shadow-sm p-6 sm:p-10 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AA7327] mb-1">
              WHAT WE OFFER
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#141225]">
              More Than Just a Toy Store
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {offerings.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E6DFD4] bg-[#FDF9F1]/60 p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5 text-[#5C2E0E]">
                      <Icon className="w-5 h-5" />
                      <h3 className="text-lg font-bold text-[#141225]">{item.title}</h3>
                    </div>
                    <p className="text-sm text-[#6D625C] leading-relaxed">{item.description}</p>
                  </div>
                  <div>
                    <Link
                      to={item.to}
                      className="inline-flex items-center px-4 py-2 rounded-full bg-[#6D3D14] text-white text-xs font-semibold hover:bg-[#522c0e] transition-colors"
                    >
                      {item.cta}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact & Warehouse */}
        <div className="bg-white rounded-3xl border border-[#E6DFD4] shadow-sm p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AA7327]">
                VISIT OR REACH US
              </p>
              <h2 className="text-2xl font-serif font-bold text-[#141225]">
                Marakathai Warehouse & Support
              </h2>
              <div className="space-y-2 pt-2 text-sm text-[#4A3E38]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#8B5E3C] shrink-0 mt-0.5" />
                  <span>{storeAddress}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#8B5E3C] shrink-0" />
                  <span>{supportPhone}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#8B5E3C] shrink-0" />
                  <span>{supportEmail}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/products"
                className="px-6 py-3 rounded-full bg-[#6D3D14] text-white text-sm font-semibold hover:bg-[#522c0e] transition-colors"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Enquiry Button */}
      <a
        href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '919789660115'}?text=${encodeURIComponent('Hi, I have an inquiry about your products:')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-[90px] right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_14px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_6px_20px_rgba(37,211,102,0.6)] transition-all duration-300 md:bottom-8 md:right-8 group flex items-center justify-center animate-bounce-slow"
        aria-label="WhatsApp Enquiry"
      >
        <FaWhatsapp className="w-6 h-6 md:w-8 md:h-8" />
        <span className="absolute right-full mr-4 bg-white text-[#25D366] px-3 py-1.5 rounded-lg text-sm font-semibold shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none hidden md:block">
          Chat with us
        </span>
      </a>
    </section>
  );
}
