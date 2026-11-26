import { merchantCheckoutUrl } from '../config/checkout';
import type { IconName } from '../components/icons/types';
import type { ProductSlide } from './products';

export interface AddonRequirement {
  icon: IconName;
  text: string;
}

export interface AddonProduct {
  id: 'cloud-dma' | 'hwid-spoofer';
  name: string;
  heading: string;
  label: string;
  description: string;
  path: string;
  buyUrl: string;
  highlights: string[];
  requirements: AddonRequirement[];
  images?: ProductSlide[];
}

export const ADDON_PRODUCTS: AddonProduct[] = [
  {
    id: 'cloud-dma',
    name: 'Cloud DMA',
    heading: 'Cloud DMA for PC',
    label: 'Add-on',
    description:
      'Optional add-on tied to the Cloud-DMA menu option. What it requires is on the seller page, not guessed here.',
    path: '/products/cloud-dma/',
    buyUrl: merchantCheckoutUrl('cloudDma'),
    highlights: [
      'Pairs with the Cloud-DMA module option',
      'Separate checkout from the main THE FINALS license',
      'Review requirements on the seller page',
    ],
    requirements: [
      { icon: 'dmaHardware', text: 'Pairs with the Cloud-DMA module option.' },
      { icon: 'package', text: 'Separate checkout from the main THE FINALS license.' },
      { icon: 'shield', text: 'Review requirements on the seller page.' },
    ],
    images: [
      {
        src: '/images/gameplay/cloud-dma.png',
        alt: 'Orange cloud and server mark for Cloud DMA',
        caption: 'Cloud DMA',
        captionDesc: 'Cloud DMA add-on.',
      },
    ],
  },
  {
    id: 'hwid-spoofer',
    name: 'HWID Spoofer',
    heading: 'HWID Spoofer for PC',
    label: 'Utility',
    description:
      'Standalone utility for hardware identity changes when you move PCs or rebuild Windows. What it covers is listed at checkout.',
    path: '/products/hwid-spoofer/',
    buyUrl: merchantCheckoutUrl('hwidSpoofer'),
    highlights: [
      'For a hardware change, not a ban appeal',
      'Separate from the THE FINALS plans',
      'Confirm compatibility before you buy',
    ],
    requirements: [
      { icon: 'shield', text: 'For a hardware change, not a ban appeal.' },
      { icon: 'package', text: 'Separate from the THE FINALS plans.' },
      { icon: 'shieldCheck', text: 'Confirm compatibility before you buy.' },
    ],
    images: [
      {
        src: '/images/gameplay/hwid-spoofer.png',
        alt: 'Monitor, fingerprint, and shield mark for the HWID spoofer',
        caption: 'HWID Spoofer',
        captionDesc: 'HWID spoofer utility.',
      },
    ],
  },
];

export function getAddonProduct(id: string) {
  return ADDON_PRODUCTS.find((addon) => addon.id === id);
}