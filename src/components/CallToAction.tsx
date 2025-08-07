"use client"
import HelixImage from '../assets/images/helix2.png'
import EmojiImage from '../assets/images/emojistar.png'
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { use, useRef } from 'react';

export const CallToAction = () => {
  return (
    <div className="bg-black text-white py-[72px] sm:py-24">
      <div className="container max-w-2xl mx-auto px-4">
        <div className="bg-black/80 rounded-xl p-8 border border-white/20 shadow-lg">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-center">© 2024 Aura UI. All rights reserved.</h2>
          <p className="text-white/80 text-base sm:text-lg mb-4 text-center">
            Aura UI is a proprietary SaaS platform developed and owned by Akhilesh Dasari. All content on this site — including product designs, UI components, features, text, graphics, and branding — is the exclusive intellectual property of the creator.
          </p>
          <p className="text-white/70 text-sm mb-4 text-center">
            Reproduction, redistribution, reverse engineering, or commercial use of any part of this product without explicit written permission is strictly prohibited and protected under applicable copyright and trademark laws.
          </p>
          <p className="text-white/70 text-sm mb-4 text-center">
            This product, its name, and all associated assets are protected as original works under copyright law. Any unauthorized use or duplication will result in legal action.
          </p>
          <p className="text-white/70 text-sm text-center">
            For licensing, partnerships, or inquiries, contact: <a href="mailto:akhileshdasari2004@gmail.com" className="underline text-indigo-300">akhileshdasari2004@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  );
};
