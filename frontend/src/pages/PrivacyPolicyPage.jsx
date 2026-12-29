import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cmsService } from '../api/cmsService';

export default function PrivacyPolicyPage() {
  const navigate = useNavigate();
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
  const storeAddress = footerData?.address || '6/202A, 1A Sengathurai Road, Kadampadi, Sulur, Tamil Nadu';

  return (
    <section className="bg-[#FDF9F1] min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans text-[#141225]">
      <div className="container mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#5C2E0E]/80 hover:text-[#5C2E0E] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="bg-white rounded-3xl border border-[#E6DFD4] shadow-sm p-6 sm:p-10 space-y-8">
          {/* Header */}
          <div className="border-b border-[#E6DFD4] pb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AA7327] mb-2">
              MARAKATHAI &nbsp;/&nbsp; marakathai.com
            </p>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#141225]">
              Privacy Policy
            </h1>
            <p className="text-sm text-[#6D625C] mt-2">
              Effective date: 26.12.2026
            </p>
          </div>

          {/* 1 */}
          <section className="space-y-2">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              1. Who handles your information
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              Marakathai is operated by Marakathai at {storeAddress}. This policy explains how we handle personal information when you visit marakathai.com, place an order, post a review or contact us.
            </p>
          </section>

          {/* 2 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              2. Information we use and why
            </h2>
            <div className="space-y-2.5 text-sm sm:text-base leading-relaxed text-[#3D3531]">
              <p>
                <span className="font-semibold text-[#141225]">Account and wishlist.</span> We use your account identifier, contact details and saved items to manage your account and show the products you saved.
              </p>
              <p>
                <span className="font-semibold text-[#141225]">Orders and delivery.</span> We use purchaser and recipient names, contact details, addresses, items ordered and order value to confirm purchases, issue invoices, arrange delivery and help with orders.
              </p>
              <p>
                <span className="font-semibold text-[#141225]">Payments and refunds.</span> We use the order number, payment status, transaction reference and any details needed for the selected refund method to reconcile payments and process refunds.
              </p>
              <p>
                <span className="font-semibold text-[#141225]">Support and reviews.</span> We use the messages and photos you send by email or WhatsApp to respond to your enquiry. When you leave a review, the store displays your rating, review and [public reviewer details].
              </p>
            </div>
          </section>

          {/* 3 */}
          <section className="space-y-2">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              3. Payment services
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              Online payments are processed by Cashfree. Marakathai receives the payment amount, payment status, and transaction reference number. Please never send your card security code, UPI PIN, password or one-time password to us by email or WhatsApp.
            </p>
          </section>

          {/* 4 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              4. Cookies, analytics and promotions
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              Our website uses browser storage for remembering items in your cart and keeping you signed in. You can manage browser storage in your browser settings. Blocking storage used for the cart or account may affect those features.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              We send order confirmations, payment updates, and delivery notifications by email and WhatsApp. You can also view order updates in your account dashboard. Order and delivery messages relate to a purchase you have made.
            </p>
          </section>

          {/* 5 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              5. Who receives your information
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              Couriers receive the recipient details needed to deliver a parcel. Payment providers receive the transaction details needed to process payments or refunds. We use a website hosting provider to operate our store and customer dashboard. We use an email service provider and WhatsApp to send order confirmations, payment updates, and delivery notifications. We may disclose information when required by law.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              If you choose WhatsApp Enquiry, WhatsApp handles your use of its service under its own privacy policy. Marakathai uses your message to answer your enquiry.
            </p>
          </section>

          {/* 6 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              6. Retention and security
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              We keep your account information for as long as your account remains open. We retain support messages, including email and WhatsApp correspondence, for 12 months after we resolve your enquiry. We keep order and invoice records for the period required by applicable tax and accounting laws.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              When we no longer need personal information for these purposes or to meet a legal obligation, we delete or anonymise it. We protect personal information through password-protected staff accounts and limit access to staff who need it to process orders or respond to enquiries.
            </p>
          </section>

          {/* 7 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              7. Your choices and children’s privacy
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              Contact WhatsApp number ({supportPhone}) or Email ({supportEmail}) to ask what personal information we hold about you, correct details, request deletion or withdraw consent. We may ask for enough information to verify your identity. If the law requires us to retain a record, we will explain what we must keep.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              Our products are for children. Accounts, checkout and support channels are intended for adult shoppers. Please avoid including a child’s name, school, address or photo in public reviews. Contact us if you believe a child has submitted personal information.
            </p>
          </section>

          {/* 8 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              8. Complaints and policy changes
            </h2>
            <div className="bg-[#FAF7F2] rounded-2xl border border-[#E6DFD4] p-4 sm:p-5 text-sm sm:text-base text-[#3D3531] space-y-1.5">
              <p><span className="font-semibold text-[#141225]">Grievance officer:</span> Thoufick Manager</p>
              <p>
                <span className="font-semibold text-[#141225]">Email:</span> {supportEmail}
                <span className="mx-3 text-[#C8B9A0]">|</span>
                <span className="font-semibold text-[#141225]">Phone:</span> {supportPhone}
              </p>
              <p><span className="font-semibold text-[#141225]">Postal address:</span> {storeAddress}</p>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              We will publish revisions on this page with their effective date. Where a new use requires your consent, we will ask before using your information for that purpose.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
