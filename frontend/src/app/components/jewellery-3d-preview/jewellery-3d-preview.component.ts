/**
 * Jewellery3DPreviewComponent — Real-time 3D preview using Three.js
 *
 * Renders procedural 3D jewellery based on user selections:
 * - Ring: Torus geometry
 * - Pendant: Heart/teardrop/circle shapes on a chain
 * - Bracelet: Larger torus
 * - Earring: Small decorative shape with hook
 *
 * Supports: material color, stone placement, engraving text overlay,
 * orbit controls for rotation, and auto-spin animation.
 */
import {
  Component, Input, OnInit, OnDestroy, OnChanges,
  SimpleChanges, ElementRef, ViewChild, AfterViewInit, NgZone
} from '@angular/core';
import { CommonModule } from '@angular/common';
import * as THREE from 'three';

@Component({
  selector: 'app-jewellery-3d-preview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="preview-3d-wrapper">
      <canvas #rendererCanvas></canvas>
      <div class="preview-controls">
        <button class="ctrl-btn" (click)="resetCamera()" title="Reset View">↺</button>
        <button class="ctrl-btn" (click)="toggleSpin()" title="Auto Rotate">
          {{ autoRotate ? '⏸' : '▶' }}
        </button>
      </div>
      <div class="preview-label" *ngIf="jewelleryType">
        {{ jewelleryType }} — {{ materialName || 'Select Material' }}
      </div>
    </div>
  `,
  styles: [`
    .preview-3d-wrapper {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: 20px;
      overflow: hidden;
      background: radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a14 100%);
    }
    canvas {
      display: block;
      width: 100% !important;
      height: 100% !important;
    }
    .preview-controls {
      position: absolute;
      bottom: 12px;
      right: 12px;
      display: flex;
      gap: 6px;
    }
    .ctrl-btn {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1px solid rgba(201,169,110,0.3);
      background: rgba(10,10,15,0.7);
      color: #C9A96E;
      font-size: 14px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
      backdrop-filter: blur(8px);
    }
    .ctrl-btn:hover {
      background: rgba(201,169,110,0.15);
      border-color: rgba(201,169,110,0.6);
    }
    .preview-label {
      position: absolute;
      bottom: 12px;
      left: 12px;
      font-size: 0.75rem;
      color: rgba(201,169,110,0.7);
      background: rgba(10,10,15,0.6);
      padding: 4px 10px;
      border-radius: 8px;
      backdrop-filter: blur(8px);
      letter-spacing: 0.04em;
    }
  `]
})
export class Jewellery3DPreviewComponent implements AfterViewInit, OnChanges, OnDestroy {
  @ViewChild('rendererCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  @Input() jewelleryType: string = '';
  @Input() materialColor: string = '#C9A96E';
  @Input() materialName: string = '';
  @Input() shapeStyle: string = '';
  @Input() stoneColor: string = '';
  @Input() hasStone: boolean = false;
  @Input() stoneSize: number = 0.5;
  @Input() engravingText: string = '';
  @Input() hasFingerprint: boolean = false;

  autoRotate = true;
  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private animationId = 0;
  private jewelleryGroup = new THREE.Group();
  private mouseDown = false;
  private lastMouse = { x: 0, y: 0 };
  private rotationTarget = { x: 0, y: 0 };
  private currentRotation = { x: 0, y: 0 };
  private resizeObserver!: ResizeObserver;

  constructor(private ngZone: NgZone) {}

  ngAfterViewInit(): void {
    this.initThree();
    this.buildJewellery();
    this.setupMouseControls();
    this.ngZone.runOutsideAngular(() => this.animate());
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.renderer) {
      this.buildJewellery();
    }
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationId);
    this.resizeObserver?.disconnect();
    this.renderer?.dispose();
  }

  private initThree(): void {
    const canvas = this.canvasRef.nativeElement;
    const parent = canvas.parentElement!;
    const w = parent.clientWidth || 380;
    const h = parent.clientHeight || 320;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(w, h);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    this.camera.position.set(0, 1.5, 5);
    this.camera.lookAt(0, 0, 0);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    this.scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e0, 1.2);
    keyLight.position.set(3, 5, 4);
    this.scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xc9a96e, 0.4);
    fillLight.position.set(-3, 2, -2);
    this.scene.add(fillLight);

    const rimLight = new THREE.PointLight(0x4a5f8f, 0.6, 20);
    rimLight.position.set(0, -3, 3);
    this.scene.add(rimLight);

    // Environment sparkle
    const topLight = new THREE.PointLight(0xffffff, 0.3, 15);
    topLight.position.set(0, 6, 0);
    this.scene.add(topLight);

    this.scene.add(this.jewelleryGroup);

    // Resize handling
    this.resizeObserver = new ResizeObserver(() => {
      const pw = parent.clientWidth;
      const ph = parent.clientHeight;
      this.camera.aspect = pw / ph;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(pw, ph);
    });
    this.resizeObserver.observe(parent);
  }

  private createMaterial(): THREE.MeshStandardMaterial {
    const color = new THREE.Color(this.materialColor);
    return new THREE.MeshStandardMaterial({
      color,
      metalness: 0.9,
      roughness: 0.15,
      envMapIntensity: 1.0
    });
  }

  private createStoneMaterial(): THREE.MeshStandardMaterial {
    const color = new THREE.Color(this.stoneColor || '#E0115F');
    return new THREE.MeshStandardMaterial({
      color,
      metalness: 0.1,
      roughness: 0.05,
      transparent: true,
      opacity: 0.85
    });
  }

  private clearGroup(group: THREE.Group): void {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if ((child as any).isMesh) {
        (child as any).geometry?.dispose();
        (child as any).material?.dispose();
      } else if ((child as any).isGroup) {
        this.clearGroup(child as THREE.Group);
      }
    }
  }

  private buildJewellery(): void {
    // Clear previous
    this.clearGroup(this.jewelleryGroup);

    const mat = this.createMaterial();
    const type = this.jewelleryType?.toLowerCase() || '';

    switch (type) {
      case 'ring': this.buildRing(mat); break;
      case 'pendant': this.buildPendant(mat); break;
      case 'bracelet': this.buildBracelet(mat); break;
      case 'earring': this.buildEarring(mat); break;
      default: this.buildPlaceholder(); break;
    }
  }

  private buildRing(mat: THREE.MeshStandardMaterial): void {
    const style = this.shapeStyle?.toLowerCase() || '';
    let tubeRadius = 0.08;
    if (style.includes('eternity')) tubeRadius = 0.1;

    // Main band
    const ringGeo = new THREE.TorusGeometry(1, tubeRadius, 32, 100);
    const ring = new THREE.Mesh(ringGeo, mat);
    ring.rotation.y = Math.PI / 6; // Stand upright and angled slightly
    this.jewelleryGroup.add(ring);

    // Stone on top
    if (this.hasStone) {
      const stoneMat = this.createStoneMaterial();
      const sScale = 0.15 + this.stoneSize * 0.08;
      const topY = 1 + tubeRadius - 0.02; // Set into the metal slightly

      if (style.includes('three-stone')) {
        const wrapper = new THREE.Group();
        wrapper.rotation.y = Math.PI / 6;
        for (let i = -1; i <= 1; i++) {
          const size = i === 0 ? sScale : sScale * 0.7;
          const stoneGeo = new THREE.OctahedronGeometry(size, 2);
          const stone = new THREE.Mesh(stoneGeo, stoneMat);
          stone.position.set(i * (sScale * 1.5), topY + size * 0.4, 0);
          stone.rotation.x = Math.PI / 4;
          wrapper.add(stone);
        }
        this.jewelleryGroup.add(wrapper);
      } else if (style.includes('eternity')) {
        const wrapper = new THREE.Group();
        wrapper.rotation.y = Math.PI / 6;
        for (let i = 0; i < 20; i++) {
          const angle = (i / 20) * Math.PI * 2;
          const stoneGeo = new THREE.OctahedronGeometry(sScale * 0.35, 1);
          const stone = new THREE.Mesh(stoneGeo, stoneMat);
          stone.position.set(Math.cos(angle) * (1 + tubeRadius), Math.sin(angle) * (1 + tubeRadius), 0);
          stone.rotation.z = angle;
          stone.rotation.x = Math.PI / 2;
          wrapper.add(stone);
        }
        this.jewelleryGroup.add(wrapper);
      } else {
        // Fallback to Solitaire / Halo for any other style (e.g. Classic Band)
        const stoneGeo = new THREE.OctahedronGeometry(sScale, 2);
        const stone = new THREE.Mesh(stoneGeo, stoneMat);
        stone.position.set(0, topY + sScale * 0.4, 0);
        stone.rotation.x = Math.PI / 4;
        
        // Apply same rotation to stone so it stays with the ring
        const wrapper = new THREE.Group();
        wrapper.rotation.y = Math.PI / 6;
        wrapper.add(stone);

        // Add prongs
        const prongGeo = new THREE.CylinderGeometry(0.015, 0.015, sScale * 0.8);
        for(let i=0; i<4; i++) {
          const prong = new THREE.Mesh(prongGeo, mat);
          prong.position.set(Math.cos(i*Math.PI/2)*sScale*0.6, topY, Math.sin(i*Math.PI/2)*sScale*0.6);
          wrapper.add(prong);
        }
        this.jewelleryGroup.add(wrapper);

        if (style.includes('halo')) {
          for (let i = 0; i < 12; i++) {
            const angle = (i / 12) * Math.PI * 2;
            const smallGeo = new THREE.OctahedronGeometry(sScale * 0.3, 1);
            const small = new THREE.Mesh(smallGeo, stoneMat);
            small.position.set(
              Math.cos(angle) * sScale * 1.4,
              topY + sScale * 0.2,
              Math.sin(angle) * sScale * 1.4
            );
            // We reuse the wrapper defined above
            this.jewelleryGroup.children[this.jewelleryGroup.children.length-1].add(small);
          }
        }
      }
    }

    // Engraving plaque in front of the ring
    if (this.engravingText) {
      this.addEngravingIndicator(0, -1.2, 1.2, 0, 0);
    }

    this.camera.position.set(0, 1.5, 4);
    this.camera.lookAt(0, 0, 0);
  }

  private buildPendant(mat: THREE.MeshStandardMaterial): void {
    const style = this.shapeStyle?.toLowerCase() || '';

    // Chain
    const chainMat = mat.clone();
    chainMat.metalness = 0.85;
    for (let i = 0; i < 30; i++) {
      const linkGeo = new THREE.TorusGeometry(0.04, 0.012, 8, 16);
      const link = new THREE.Mesh(linkGeo, chainMat);
      link.position.set(0, 1.5 - i * 0.08, 0);
      link.rotation.x = i % 2 === 0 ? Math.PI / 2 : 0;
      this.jewelleryGroup.add(link);
    }
    
    // Connection loop
    const loopGeo = new THREE.TorusGeometry(0.06, 0.015, 8, 24);
    const loop = new THREE.Mesh(loopGeo, mat);
    loop.position.set(0, -0.85, 0);
    this.jewelleryGroup.add(loop);

    // Pendant body
    let pendantMesh: THREE.Mesh;
    let zDepth = 0.05; // half thickness for stone placement
    
    if (style.includes('heart')) {
      const shape = new THREE.Shape();
      shape.moveTo(0, -0.4);
      shape.bezierCurveTo(-0.5, 0.1, -0.5, 0.6, 0, 0.35);
      shape.moveTo(0, -0.4);
      shape.bezierCurveTo(0.5, 0.1, 0.5, 0.6, 0, 0.35);
      const extSettings = { depth: 0.1, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.02, bevelSegments: 8 };
      const geo = new THREE.ExtrudeGeometry(shape, extSettings);
      geo.center();
      pendantMesh = new THREE.Mesh(geo, mat);
      zDepth = 0.05;
    } else if (style.includes('teardrop')) {
      const geo = new THREE.SphereGeometry(0.4, 32, 32);
      geo.scale(1, 1.4, 0.5);
      pendantMesh = new THREE.Mesh(geo, mat);
      zDepth = 0.2;
    } else if (style.includes('cross')) {
      const group = new THREE.Group();
      const vGeo = new THREE.BoxGeometry(0.15, 0.7, 0.06);
      const hGeo = new THREE.BoxGeometry(0.5, 0.15, 0.06);
      group.add(new THREE.Mesh(vGeo, mat));
      const h = new THREE.Mesh(hGeo, mat);
      h.position.y = 0.15;
      group.add(h);
      pendantMesh = group as any;
      zDepth = 0.03;
    } else {
      // Circle / Oval default
      const geo = new THREE.TorusGeometry(0.35, 0.06, 24, 48);
      pendantMesh = new THREE.Mesh(geo, mat);
      zDepth = 0.06;
    }
    pendantMesh.position.y = -1.2;
    this.jewelleryGroup.add(pendantMesh);

    // Stone
    if (this.hasStone) {
      const stoneMat = this.createStoneMaterial();
      const sScale = 0.1 + this.stoneSize * 0.05;
      const stoneGeo = new THREE.OctahedronGeometry(sScale, 2);
      const stone = new THREE.Mesh(stoneGeo, stoneMat);
      stone.position.set(0, -1.2, zDepth + sScale * 0.5);
      this.jewelleryGroup.add(stone);
    }

    if (this.engravingText) {
      this.addEngravingIndicator(0, -1.2, zDepth + 0.01, 0, 0);
    }

    this.camera.position.set(0, 0, 4.5);
    this.camera.lookAt(0, -0.2, 0);
  }

  private buildBracelet(mat: THREE.MeshStandardMaterial): void {
    const style = this.shapeStyle?.toLowerCase() || '';

    if (style.includes('bangle') || style.includes('cuff')) {
      const geo = new THREE.TorusGeometry(1.2, 0.1, 24, 80);
      const bracelet = new THREE.Mesh(geo, mat);
      bracelet.rotation.x = Math.PI / 2;
      this.jewelleryGroup.add(bracelet);

      // Width detail
      const innerGeo = new THREE.TorusGeometry(1.2, 0.08, 24, 80);
      const inner = new THREE.Mesh(innerGeo, mat);
      inner.rotation.x = Math.PI / 2;
      inner.position.y = 0.05;
      this.jewelleryGroup.add(inner);
    } else if (style.includes('tennis')) {
      // Tennis bracelet - metal baskets with stones
      const numLinks = 40;
      for (let i = 0; i < numLinks; i++) {
        const angle = (i / numLinks) * Math.PI * 2;
        const radius = 1.2;
        const linkWrapper = new THREE.Group();
        linkWrapper.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
        linkWrapper.rotation.y = -angle; // Face outward

        // Base basket
        const baseGeo = new THREE.BoxGeometry(0.14, 0.04, 0.14);
        const base = new THREE.Mesh(baseGeo, mat);
        linkWrapper.add(base);

        // 4 Prongs
        const prongGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.1);
        for(let p=0; p<4; p++) {
          const prong = new THREE.Mesh(prongGeo, mat);
          prong.position.set(Math.cos(p*Math.PI/2 + Math.PI/4)*0.06, 0.03, Math.sin(p*Math.PI/2 + Math.PI/4)*0.06);
          linkWrapper.add(prong);
        }

        // Stone inside
        if (this.hasStone || !this.hasStone) { // Tennis always has stones, use chosen size/color
          const stoneMat = this.createStoneMaterial();
          const stoneGeo = new THREE.OctahedronGeometry(0.08, 1);
          const stone = new THREE.Mesh(stoneGeo, stoneMat);
          stone.position.y = 0.04;
          linkWrapper.add(stone);
        }
        
        this.jewelleryGroup.add(linkWrapper);
      }
    } else {
      // Chain default - interlocking toruses
      const numLinks = 72;
      for (let i = 0; i < numLinks; i++) {
        const angle = (i / numLinks) * Math.PI * 2;
        const radius = 1.2;
        const linkGeo = new THREE.TorusGeometry(0.06, 0.015, 8, 16);
        const link = new THREE.Mesh(linkGeo, mat);
        link.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
        
        // Orient so they follow the circle
        link.rotation.y = -angle + Math.PI/2;
        // Alternate rotation for interlocking
        if (i % 2 === 0) {
          link.rotation.x = Math.PI / 2;
        }
        
        this.jewelleryGroup.add(link);
      }
    }

    if (this.hasStone && !style.includes('tennis')) {
      const stoneMat = this.createStoneMaterial();
      const sScale = 0.1 + this.stoneSize * 0.06;
      const stoneGeo = new THREE.OctahedronGeometry(sScale, 2);
      const stone = new THREE.Mesh(stoneGeo, stoneMat);
      stone.position.set(0, 0.15, 1.25);
      this.jewelleryGroup.add(stone);
    }

    if (this.engravingText) {
      this.addEngravingIndicator(0, 0, 1.25, 0, 0);
    }

    this.camera.position.set(0, 2.5, 4);
    this.camera.lookAt(0, 0, 0);
  }

  private buildEarring(mat: THREE.MeshStandardMaterial): void {
    const style = this.shapeStyle?.toLowerCase() || '';

    // Hook
    const hookGeo = new THREE.TorusGeometry(0.15, 0.02, 16, 32, Math.PI);
    const hook = new THREE.Mesh(hookGeo, mat);
    hook.position.set(-0.15, 1.0, 0); // Shift so right side of arc is at x=0
    hook.rotation.z = Math.PI;
    this.jewelleryGroup.add(hook);

    // Wire
    const wireGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.4, 8);
    const wire = new THREE.Mesh(wireGeo, mat);
    wire.position.set(0, 0.65, 0);
    this.jewelleryGroup.add(wire);

    if (style.includes('hoop')) {
      const hoopGeo = new THREE.TorusGeometry(0.5, 0.03, 24, 48);
      const hoop = new THREE.Mesh(hoopGeo, mat);
      hoop.position.y = 0.0;
      this.jewelleryGroup.add(hoop);
    } else if (style.includes('drop')) {
      const dropGeo = new THREE.SphereGeometry(0.2, 24, 24);
      dropGeo.scale(1, 1.5, 0.6);
      const drop = new THREE.Mesh(dropGeo, mat);
      drop.position.y = 0.15; // Raised to meet wire
      this.jewelleryGroup.add(drop);
    } else if (style.includes('chandelier')) {
      for (let i = 0; i < 3; i++) {
        const armGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.4, 8);
        const arm = new THREE.Mesh(armGeo, mat);
        const angle = (i - 1) * 0.5; // -0.5, 0, 0.5
        arm.rotation.z = angle;
        arm.position.set(0.2 * Math.sin(angle), 0.45 - 0.2 * Math.cos(angle), 0);
        this.jewelleryGroup.add(arm);
        
        const dropGeo = new THREE.SphereGeometry(0.06, 16, 16);
        const drop = new THREE.Mesh(dropGeo, mat);
        drop.position.set(0.4 * Math.sin(angle), 0.45 - 0.4 * Math.cos(angle) - 0.06, 0);
        this.jewelleryGroup.add(drop);
      }
    } else {
      // Stud default
      const studGeo = new THREE.SphereGeometry(0.18, 24, 24);
      const stud = new THREE.Mesh(studGeo, mat);
      stud.position.y = 0.4;
      this.jewelleryGroup.add(stud);
    }

    // Stone
    if (this.hasStone) {
      const stoneMat = this.createStoneMaterial();
      const sScale = 0.08 + this.stoneSize * 0.04;
      const stoneGeo = new THREE.OctahedronGeometry(sScale, 2);
      const stone = new THREE.Mesh(stoneGeo, stoneMat);
      
      let yPos = 0.1;
      let zPos = 0.1 + sScale * 0.5;
      
      if (style.includes('hoop')) {
        yPos = -0.5; // Bottom of the hoop
        zPos = 0.03 + sScale * 0.5;
      } else if (style.includes('drop')) {
        yPos = 0.15;
        zPos = 0.12 + sScale * 0.5;
      } else if (style.includes('chandelier')) {
        yPos = 0.45 - 0.4 - 0.06; // Bottom of middle drop
        zPos = 0.06 + sScale * 0.5;
      } else {
        yPos = 0.4; // Stud
        zPos = 0.18 + sScale * 0.5;
      }
      
      stone.position.set(0, yPos, zPos);
      this.jewelleryGroup.add(stone);
    }

    this.camera.position.set(0, 0.5, 4);
    this.camera.lookAt(0, 0.3, 0);
  }

  private buildPlaceholder(): void {
    const geo = new THREE.OctahedronGeometry(0.8, 2);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xC9A96E,
      metalness: 0.7,
      roughness: 0.2,
      wireframe: true
    });
    const mesh = new THREE.Mesh(geo, mat);
    this.jewelleryGroup.add(mesh);

    this.camera.position.set(0, 1, 4);
    this.camera.lookAt(0, 0, 0);
  }

  private createEngravingMesh(text: string): THREE.Mesh {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = 'italic bold 48px serif';
    ctx.fillStyle = '#ff0000'; // Highly visible red initially for debugging, or black
    ctx.fillStyle = '#0a0a0a'; 
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 64);
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    const geo = new THREE.PlaneGeometry(1.0, 0.25); 
    const mat = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 0.85,
      depthTest: false, // Ensures the text doesn't z-fight with the metal surface
      side: THREE.DoubleSide
    });
    return new THREE.Mesh(geo, mat);
  }

  private addEngravingIndicator(x: number, y: number, z: number, rotationX: number = 0, rotationY: number = 0): void {
    if (!this.engravingText) return;
    const mesh = this.createEngravingMesh(this.engravingText);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rotationX, rotationY, 0);
    this.jewelleryGroup.add(mesh);
  }

  private setupMouseControls(): void {
    const canvas = this.canvasRef.nativeElement;

    canvas.addEventListener('pointerdown', (e) => {
      this.mouseDown = true;
      this.lastMouse = { x: e.clientX, y: e.clientY };
      this.autoRotate = false;
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!this.mouseDown) return;
      const dx = e.clientX - this.lastMouse.x;
      const dy = e.clientY - this.lastMouse.y;
      this.rotationTarget.y += dx * 0.01;
      this.rotationTarget.x += dy * 0.01;
      this.rotationTarget.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, this.rotationTarget.x));
      this.lastMouse = { x: e.clientX, y: e.clientY };
    });

    canvas.addEventListener('pointerup', () => { this.mouseDown = false; });
    canvas.addEventListener('pointerleave', () => { this.mouseDown = false; });
  }

  private animate(): void {
    this.animationId = requestAnimationFrame(() => this.animate());

    if (this.autoRotate) {
      this.rotationTarget.y += 0.005;
    }

    // Smooth interpolation
    this.currentRotation.x += (this.rotationTarget.x - this.currentRotation.x) * 0.08;
    this.currentRotation.y += (this.rotationTarget.y - this.currentRotation.y) * 0.08;

    this.jewelleryGroup.rotation.x = this.currentRotation.x;
    this.jewelleryGroup.rotation.y = this.currentRotation.y;

    this.renderer.render(this.scene, this.camera);
  }

  resetCamera(): void {
    this.rotationTarget = { x: 0, y: 0 };
    this.autoRotate = true;
  }

  toggleSpin(): void {
    this.autoRotate = !this.autoRotate;
  }
}
