import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';

interface Star {
  x: number; y: number; r: number; a: number; da: number; speed: number;
}

@Component({
  selector: 'app-starfield',
  standalone: true,
  template: `<canvas #canvas id="stars-canvas"></canvas>`,
})
export class StarfieldComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;
  private stars: Star[] = [];
  private width = 0;
  private height = 0;
  private rafId = 0;
  private onResize = () => { this.resize(); this.initStars(); };

  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d')!;
    this.resize();
    this.initStars();
    this.draw();
    window.addEventListener('resize', this.onResize);
  }

  ngOnDestroy(): void {
    window.removeEventListener('resize', this.onResize);
    cancelAnimationFrame(this.rafId);
  }

  private resize(): void {
    const canvas = this.canvasRef.nativeElement;
    this.width = canvas.width = window.innerWidth;
    this.height = canvas.height = window.innerHeight;
  }

  private initStars(): void {
    this.stars = [];
    for (let i = 0; i < 200; i++) {
      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random(),
        da: (Math.random() * 0.008 + 0.002) * (Math.random() < 0.5 ? 1 : -1),
        speed: Math.random() * 0.04 + 0.01,
      });
    }
  }

  private draw = (): void => {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.stars.forEach((s) => {
      s.a += s.da;
      if (s.a > 1 || s.a < 0) s.da *= -1;
      s.y += s.speed;
      if (s.y > this.height) { s.y = 0; s.x = Math.random() * this.width; }
      this.ctx.beginPath();
      this.ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(80,110,180,${s.a * 0.5})`;
      this.ctx.fill();
    });
    this.rafId = requestAnimationFrame(this.draw);
  };
}
