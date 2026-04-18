/**
 * HomeComponent — Landing page for JewelCraft.
 *
 * Sections:
 * 1. Hero banner with CTA to start designing
 * 2. Featured jewellery type cards
 * 3. "How It Works" 4-step process
 * 4. Why Choose Us section with value propositions
 *
 * This page is designed to impress first-time visitors and
 * guide them toward the customization wizard.
 */
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  /** Jewellery categories displayed as cards on the landing page */
  jewelleryTypes = [
    { name: 'Rings', emoji: '💍', desc: 'Classic bands to dazzling solitaires' },
    { name: 'Pendants', emoji: '📿', desc: 'Hearts, teardrops, and elegant chains' },
    { name: 'Bracelets', emoji: '⌚', desc: 'Bangles, cuffs, and tennis styles' },
    { name: 'Earrings', emoji: '✨', desc: 'Studs, hoops, drops, and chandeliers' }
  ];

  /** Step-by-step process displayed in the "How It Works" section */
  steps = [
    { num: '01', title: 'Choose Type', desc: 'Select ring, pendant, bracelet, or earring', icon: '🎯' },
    { num: '02', title: 'Customize', desc: 'Pick material, shape, stones, and engraving', icon: '🎨' },
    { num: '03', title: 'Preview in 3D', desc: 'See your creation in real-time 3D preview', icon: '👁️' },
    { num: '04', title: 'Order', desc: 'Add to cart and checkout with confidence', icon: '🛒' }
  ];
}
