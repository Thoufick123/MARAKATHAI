import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cmsService } from '../api/cmsService';

export default function TermsOfServicePage() {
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
              Terms of Service
            </h1>
            <p className="text-sm text-[#6D625C] mt-2">
              Effective date: 26.12.2026
            </p>
          </div>

          {/* 1 */}
          <section className="space-y-2">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              1. Seller and scope
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              These terms apply when you use marakathai.com or buy a product from Marakathai. The seller is Marakathai, trading as Marakathai, at {storeAddress}. Contact customer care at {supportEmail} or {supportPhone}.
            </p>
          </section>

          {/* 2 */}
          <section className="space-y-2">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              2. Placing an order
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              Review your items, quantities, delivery address and total before confirming. We accept your order when we send you a message confirming that we have accepted it.
            </p>
          </section>

          {/* 3 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              3. Prices and payment
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              Prices are in Indian rupees. Checkout shows the total payable, including applicable taxes and delivery or other charges, before you confirm. Accepted payment methods are UPI, debit cards, and credit cards.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              If an item becomes unavailable or we discover a pricing error, we will contact you. We will ask for your agreement before charging a different price or sending a substitute. If we cannot fulfil a prepaid purchase, we will refund the amount paid for the unfulfilled purchase.
            </p>
          </section>

          {/* 4 */}
          <section className="space-y-2">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              4. Product information and safe use
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              Read the product description, age guidance, instructions and warnings before choosing a toy. Some games contain small pieces such as counters or detachable parts. Follow the supervision guidance supplied with the item. Wood grain and colour can vary slightly between pieces. Contact us if an item differs materially from its description or photographs.
            </p>
          </section>

          {/* 5 */}
          <section className="space-y-2">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              5. Shipping and delivery
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              We deliver to serviceable PIN codes across India. Our usual dispatch time is 2–3 business days after order confirmation. See the Shipping page for delivery estimates. If a parcel is delayed, missing or delivered to the wrong address, contact {supportPhone} with your order number.
            </p>
          </section>

          {/* 6 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              6. Cancellations, returns and refunds
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              To request cancellation, cancel the order with your order number. Our cancellation terms will take care of that. Once you receive your order, we do not offer a refund if you change your mind.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              If an item arrives damaged, defective, incorrect or materially different from its description, tell us what happened and include your order number. A photo can help identify the issue. We will explain the return process and arrange the remedy available to you, including a replacement or refund as applicable. You retain all remedies available under applicable consumer law.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              Once we approve a refund, we initiate it within 5 business days using the original payment method. Your bank or payment provider may take additional time to credit the amount and show the credit.
            </p>
          </section>

          {/* 7 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              7. Accounts, reviews and site content
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              Keep your sign-in details private and tell us if you notice an order you did not authorise. Reviews should describe your own experience. Avoid sharing anyone’s private information. By submitting a review, you give Marakathai permission to display it on the store. We may remove spam, abusive content or material exposing personal information.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              Website photographs, illustrations, branding and text belong to Marakathai or their respective owners. Obtain permission before reproducing them for commercial use.
            </p>
          </section>

          {/* 8 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#5C2E0E]">
              8. Complaints and consumer rights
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
              Include your order number if available and describe the issue. We will acknowledge a consumer complaint within 48 hours and address it within one month of receipt.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#3D3531]">
              Indian law governs these terms, subject to any mandatory consumer protections that apply. You retain the right to seek a remedy before a consumer commission or another authority with jurisdiction. The version in effect when you placed your order continues to apply to that purchase.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
