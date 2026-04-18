/**
 * CustomizeComponent — The jewellery customization wizard.
 *
 * This is the heart of JewelCraft. It implements a multi-step wizard
 * that guides the user through designing their jewellery:
 *
 * Step 1: Select jewellery type (Ring, Pendant, Bracelet, Earring)
 * Step 2: Choose material (Gold, Silver, Platinum, etc.)
 * Step 3: Select shape/style variant
 * Step 4: Add gemstones (optional)
 * Step 5: Choose size/dimensions
 * Step 6: Add engraving text (optional)
 * Step 7: Upload fingerprint image (optional)
 *
 * The right panel shows a real-time 3D preview (Three.js) and
 * dynamic pricing that updates with every design change.
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { Jewellery3DPreviewComponent } from '../../components/jewellery-3d-preview/jewellery-3d-preview.component';
import {
  JewelleryType, Material, Stone,
  PricingRequest, PricingResponse,
  SHAPE_OPTIONS, STONE_PLACEMENTS, ENGRAVING_FONTS,
  RING_SIZES, BRACELET_SIZES, GENERIC_SIZES
} from '../../models/models';

@Component({
  selector: 'app-customize',
  standalone: true,
  imports: [CommonModule, FormsModule, Jewellery3DPreviewComponent],
  templateUrl: './customize.component.html',
  styleUrls: ['./customize.component.css']
})
export class CustomizeComponent implements OnInit {
  // ── Wizard State ──
  /** Current wizard step (1-7) */
  currentStep = 1;
  /** Total number of wizard steps */
  totalSteps = 7;

  // ── Catalog Data (loaded from API) ──
  jewelleryTypes: JewelleryType[] = [];
  materials: Material[] = [];
  stones: Stone[] = [];

  // ── User Selections ──
  selectedType: JewelleryType | null = null;
  selectedMaterial: Material | null = null;
  selectedStone: Stone | null = null;
  selectedShape = '';
  selectedSize = 7;           // Default ring size
  engravingText = '';
  engravingFont = 'Script';
  fingerprintFile: File | null = null;
  fingerprintPreview = '';
  stoneSize = 0.5;
  stoneColor = '';
  stonePlacement = 'Center';

  // ── Constants for template use ──
  shapeOptions: string[] = [];
  stonePlacements = STONE_PLACEMENTS;
  engravingFonts = ENGRAVING_FONTS;
  ringSizes = RING_SIZES;
  braceletSizes = BRACELET_SIZES;
  genericSizes = GENERIC_SIZES;

  // ── Pricing ──
  pricing: PricingResponse | null = null;
  pricingLoading = false;

  // ── Save / Cart state ──
  saving = false;
  saveSuccess = '';

  /** Emoji icons for jewellery types */
  typeIcons: Record<string, string> = {
    'Ring': '💍', 'Pendant': '📿', 'Bracelet': '⌚', 'Earring': '✨'
  };

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Load catalog data from backend in parallel
    forkJoin({
      types: this.apiService.getJewelleryTypes(),
      materials: this.apiService.getMaterials(),
      stones: this.apiService.getStones()
    }).subscribe(({ types, materials, stones }) => {
      this.jewelleryTypes = types;
      this.materials = materials;
      this.stones = stones;

      // Check if we are editing an existing design
      this.route.paramMap.subscribe(params => {
        const id = params.get('id');
        if (id) {
          this.loadDesign(parseInt(id, 10));
        }
      });
    });
  }

  /** Load an existing design and populate the wizard state */
  loadDesign(id: number): void {
    this.apiService.getDesign(id).subscribe({
      next: (design) => {
        this.selectedType = this.jewelleryTypes.find(t => t.id === design.jewelleryTypeId) || null;
        if (this.selectedType) {
          this.shapeOptions = SHAPE_OPTIONS[this.selectedType.name] || [];
        }
        this.selectedMaterial = this.materials.find(m => m.id === design.materialId) || null;
        this.selectedShape = design.shapeStyle;
        this.selectedSize = design.size;
        
        if (design.stoneId) {
          this.selectedStone = this.stones.find(s => s.id === design.stoneId) || null;
          this.stoneSize = design.stoneSize || 0.5;
          this.stoneColor = design.stoneColor || (this.selectedStone?.colorOptions[0] || '');
          this.stonePlacement = design.stonePlacement || 'Center';
        }
        
        this.engravingText = design.engravingText || '';
        this.engravingFont = design.engravingFont || 'Script';
        
        // Jump to the end to view the full design
        this.currentStep = 7;
        this.updatePricing();
      },
      error: () => {
        console.error('Failed to load design', id);
        alert('Could not load the requested design.');
        this.router.navigate(['/customize']);
      }
    });
  }

  // ── Step Navigation ──

  /** Move to the next wizard step */
  nextStep(): void {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  /** Move to the previous wizard step */
  prevStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  /** Jump to a specific step (only if it's reachable) */
  goToStep(step: number): void {
    if (step >= 1 && step <= this.totalSteps && step <= this.getMaxReachableStep()) {
      this.currentStep = step;
    }
  }

  /** Calculate the furthest step the user can currently reach */
  getMaxReachableStep(): number {
    if (!this.selectedType) return 1;
    if (!this.selectedMaterial) return 2;
    if (!this.selectedShape) return 3;
    return this.totalSteps; // Steps 4-7 are optional
  }

  /** Check if the current step selection is valid to proceed */
  canProceed(): boolean {
    switch (this.currentStep) {
      case 1: return !!this.selectedType;
      case 2: return !!this.selectedMaterial;
      case 3: return !!this.selectedShape;
      default: return true; // Steps 4-7 are optional
    }
  }

  // ── Selection Handlers ──

  /** Handle jewellery type selection */
  selectType(type: JewelleryType): void {
    this.selectedType = type;
    // Update available shapes for this type
    this.shapeOptions = SHAPE_OPTIONS[type.name] || [];
    this.selectedShape = '';
    this.updatePricing();
  }

  /** Handle material selection */
  selectMaterial(material: Material): void {
    this.selectedMaterial = material;
    this.updatePricing();
  }

  /** Handle shape selection */
  selectShape(shape: string): void {
    this.selectedShape = shape;
    this.updatePricing();
  }

  /** Handle stone selection */
  selectStone(stone: Stone | null): void {
    this.selectedStone = stone;
    if (stone && stone.colorOptions.length > 0) {
      this.stoneColor = stone.colorOptions[0];
    }
    this.updatePricing();
  }

  /** Handle size change */
  onSizeChange(): void {
    this.updatePricing();
  }

  /** Handle engraving text change */
  onEngravingChange(): void {
    this.updatePricing();
  }

  /** Handle fingerprint file upload */
  onFingerprintUpload(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      // Validate file type
      if (!['image/jpeg', 'image/png'].includes(file.type)) {
        alert('Please upload a JPG or PNG image.');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File must be less than 5MB.');
        return;
      }

      this.fingerprintFile = file;

      // Create preview URL
      const reader = new FileReader();
      reader.onload = () => {
        this.fingerprintPreview = reader.result as string;
      };
      reader.readAsDataURL(file);

      this.updatePricing();
    }
  }

  /** Remove the uploaded fingerprint */
  removeFingerprint(): void {
    this.fingerprintFile = null;
    this.fingerprintPreview = '';
    this.updatePricing();
  }

  // ── Pricing ──

  /**
   * Recalculate price based on current selections.
   * Called on every design change for real-time pricing.
   */
  updatePricing(): void {
    if (!this.selectedType || !this.selectedMaterial) {
      this.pricing = null;
      return;
    }

    this.pricingLoading = true;

    const request: PricingRequest = {
      jewelleryTypeId: this.selectedType.id,
      materialId: this.selectedMaterial.id,
      stoneId: this.selectedStone?.id,
      shapeStyle: this.selectedShape || 'Classic Band',
      size: this.selectedSize,
      engravingText: this.engravingText || undefined,
      hasFingerprint: !!this.fingerprintFile,
      stoneSize: this.selectedStone ? this.stoneSize : undefined
    };

    this.apiService.calculatePrice(request).subscribe({
      next: (pricing) => {
        this.pricing = pricing;
        this.pricingLoading = false;
      },
      error: () => {
        this.pricingLoading = false;
      }
    });
  }

  // ── Save & Add to Cart ──

  /** Save the current design and add it to the cart */
  saveAndAddToCart(): void {
    if (!this.authService.isLoggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    this.saving = true;

    // First, save the design
    this.apiService.saveDesign({
      jewelleryTypeId: this.selectedType!.id,
      materialId: this.selectedMaterial!.id,
      stoneId: this.selectedStone?.id,
      shapeStyle: this.selectedShape,
      size: this.selectedSize,
      engravingText: this.engravingText || undefined,
      engravingFont: this.engravingFont,
      stoneSize: this.selectedStone ? this.stoneSize : undefined,
      stoneColor: this.stoneColor || undefined,
      stonePlacement: this.selectedStone ? this.stonePlacement : undefined,
      isTemporary: false
    }).subscribe({
      next: (design) => {
        // Then add to cart
        this.apiService.addToCart({ savedDesignId: design.id, quantity: 1 }).subscribe({
          next: () => {
            this.saveSuccess = 'Design saved and added to cart!';
            this.saving = false;
            setTimeout(() => this.router.navigate(['/cart']), 1500);
          },
          error: () => {
            this.saveSuccess = 'Design saved! (Cart update failed)';
            this.saving = false;
          }
        });
      },
      error: () => {
        this.saveSuccess = '';
        this.saving = false;
        alert('Failed to save design. Please try again.');
      }
    });
  }

  /** Save design only (without adding to cart) */
  saveDesign(): void {
    if (!this.authService.isLoggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    this.saving = true;

    this.apiService.saveDesign({
      jewelleryTypeId: this.selectedType!.id,
      materialId: this.selectedMaterial!.id,
      stoneId: this.selectedStone?.id,
      shapeStyle: this.selectedShape,
      size: this.selectedSize,
      engravingText: this.engravingText || undefined,
      engravingFont: this.engravingFont,
      stoneSize: this.selectedStone ? this.stoneSize : undefined,
      stoneColor: this.stoneColor || undefined,
      stonePlacement: this.selectedStone ? this.stonePlacement : undefined,
      isTemporary: false
    }).subscribe({
      next: () => {
        this.saveSuccess = 'Design saved to My Designs!';
        this.saving = false;
      },
      error: () => {
        this.saving = false;
        alert('Failed to save design.');
      }
    });
  }

  /** Get appropriate size options based on selected jewellery type */
  getSizeOptions(): { label: string; value: number }[] {
    if (!this.selectedType) return this.ringSizes;
    switch (this.selectedType.name) {
      case 'Ring': return this.ringSizes;
      case 'Bracelet': return this.braceletSizes;
      default: return this.genericSizes;
    }
  }

  /** Get the size label for the selected type */
  getSizeLabel(): string {
    if (!this.selectedType) return 'Size';
    switch (this.selectedType.name) {
      case 'Ring': return 'Ring Size (US)';
      case 'Bracelet': return 'Bracelet Length';
      case 'Pendant': return 'Pendant Size';
      case 'Earring': return 'Earring Size';
      default: return 'Size';
    }
  }

  /** Max engraving characters based on jewellery type */
  getMaxEngravingChars(): number {
    return this.selectedType?.name === 'Ring' ? 30 : 50;
  }
}
