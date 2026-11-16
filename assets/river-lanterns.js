// River of Lotus Lanterns (Thả Hoa Đăng Trực Tuyến)
(function() {
  const COLOR_MAP = {
    vang: { glow: '#ffcc00', petal: '#f4b41a', inner: '#ffe680', candle: '#ffea75' },
    hong: { glow: '#ff66aa', petal: '#e64980', inner: '#ffb3d9', candle: '#ffea75' },
    lam:  { glow: '#33ccff', petal: '#15aabf', inner: '#99e9f2', candle: '#ffea75' },
    trang:{ glow: '#ffffff', petal: '#dee2e6', inner: '#f8f9fa', candle: '#ffea75' },
    tim:  { glow: '#cc66ff', petal: '#ae3ec9', inner: '#e599f7', candle: '#ffea75' }
  };

  class LanternRiver {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.lanterns = [];
      this.hovered = null;
      this.lastTime = performance.now();
      this.running = false;

      this.initEvents();
    }

    initEvents() {
      if (!this.canvas) return;
      this.canvas.addEventListener('mousemove', (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        this.hovered = null;
        for (let i = this.lanterns.length - 1; i >= 0; i--) {
          const l = this.lanterns[i];
          const dist = Math.hypot(l.x - mouseX, l.y - mouseY);
          if (dist < 35 * l.scale) {
            this.hovered = l;
            break;
          }
        }
        this.canvas.style.cursor = this.hovered ? 'pointer' : 'default';
      });

      this.canvas.addEventListener('click', () => {
        if (this.hovered && window.showToast) {
          window.showToast(`🪷 ${this.hovered.sender_name}: "${this.hovered.wish}"`);
        }
      });
    }

    resize() {
      if (!this.canvas) return;
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = rect.width;
      this.height = rect.height;
      this.canvas.width = rect.width * dpr;
      this.canvas.height = rect.height * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    start() {
      this.running = true;
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.loop = (now) => {
        if (!this.running) return;
        this.update(now);
        this.render(now);
        requestAnimationFrame(this.loop);
      };
      requestAnimationFrame(this.loop);
    }

    stop() {
      this.running = false;
    }

    addLantern(data, isLocal = false) {
      const color = COLOR_MAP[data.color] ? data.color : 'vang';
      const riverYRatio = data.river_y !== undefined ? Number(data.river_y) : 0.4 + Math.random() * 0.5;
      const y = this.height * (0.35 + riverYRatio * 0.55);
      const scale = 0.55 + (y / this.height) * 0.65; // depth scale

      const l = {
        id: data.id || Math.random().toString(),
        sender_name: data.sender_name || 'Phật tử ẩn danh',
        wish: data.wish || 'Cầu bình an vạn sự lành',
        color,
        x: isLocal ? this.width + 40 : Math.random() * (this.width + 200) - 100,
        y,
        baseY: y,
        speed: (12 + Math.random() * 15) * scale,
        scale,
        phase: Math.random() * Math.PI * 2,
        candleFlicker: Math.random() * 10
      };
      this.lanterns.push(l);
    }

    loadInitial(list) {
      this.lanterns = [];
      if (!list || !list.length) {
        // default ambient lanterns
        const demoWishes = [
          { name: 'Diệu Hạnh', wish: 'Cầu cho cha mẹ sống lâu trăm tuổi', color: 'vang' },
          { name: 'Minh Tâm', wish: 'Cầu cho thế giới hòa bình, nhân dân an lạc', color: 'hong' },
          { name: 'Pháp Hỷ', wish: 'Cầu gia đình hòa thuận, con cái đỗ đạt', color: 'lam' },
          { name: 'Tịnh Nhã', wish: 'Cầu tai qua nạn khỏi, tâm thanh tịnh', color: 'trang' },
          { name: 'Thiện Đức', wish: 'Cầu phước báu hồi hướng cửu huyền thất tổ', color: 'tim' }
        ];
        demoWishes.forEach(d => this.addLantern({ sender_name: d.name, wish: d.wish, color: d.color }));
      } else {
        list.forEach(item => this.addLantern(item));
      }
    }

    update(now) {
      const dt = Math.min((now - this.lastTime) / 1000, 0.1);
      this.lastTime = now;

      for (let i = this.lanterns.length - 1; i >= 0; i--) {
        const l = this.lanterns[i];
        l.x -= l.speed * dt;
        l.y = l.baseY + Math.sin(now * 0.002 + l.phase) * (4 * l.scale);

        // loop around
        if (l.x < -60) {
          l.x = this.width + 50 + Math.random() * 80;
        }
      }

      // sort by y depth
      this.lanterns.sort((a, b) => a.y - b.y);
    }

    render(now) {
      const ctx = this.ctx;
      const w = this.width, h = this.height;
      if (!w || !h) return;

      // 1. River water gradient
      const riverGrad = ctx.createLinearGradient(0, 0, 0, h);
      riverGrad.addColorStop(0, '#060d17');
      riverGrad.addColorStop(0.35, '#0b1928');
      riverGrad.addColorStop(0.7, '#081e30');
      riverGrad.addColorStop(1, '#05121c');
      ctx.fillStyle = riverGrad;
      ctx.fillRect(0, 0, w, h);

      // 2. Moonlight reflection on water
      const moonGrad = ctx.createRadialGradient(w * 0.75, 40, 10, w * 0.75, h * 0.4, w * 0.6);
      moonGrad.addColorStop(0, 'rgba(255, 245, 200, 0.18)');
      moonGrad.addColorStop(0.5, 'rgba(217, 164, 65, 0.05)');
      moonGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = moonGrad;
      ctx.fillRect(0, 0, w, h);

      // Water ripples
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 230, 150, 0.06)';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 7; i++) {
        const ry = h * 0.4 + i * (h * 0.09);
        const shift = Math.sin(now * 0.001 + i) * 30;
        ctx.beginPath();
        ctx.moveTo(0, ry);
        ctx.bezierCurveTo(w * 0.3 + shift, ry - 6, w * 0.7 - shift, ry + 6, w, ry);
        ctx.stroke();
      }
      ctx.restore();

      // 3. Render lanterns
      for (const l of this.lanterns) {
        this.drawLantern(l, now);
      }

      // 4. Draw hover tooltip
      if (this.hovered) {
        this.drawTooltip(this.hovered);
      }
    }

    drawLantern(l, now) {
      const ctx = this.ctx;
      const theme = COLOR_MAP[l.color] || COLOR_MAP.vang;
      const s = l.scale;
      const flicker = 0.85 + 0.15 * Math.sin(now * 0.01 + l.candleFlicker);

      ctx.save();
      ctx.translate(l.x, l.y);

      // Water glow reflection
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const waterGlow = ctx.createRadialGradient(0, 12 * s, 2, 0, 12 * s, 45 * s);
      waterGlow.addColorStop(0, theme.glow + '88');
      waterGlow.addColorStop(0.6, theme.glow + '22');
      waterGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = waterGlow;
      ctx.fillRect(-50 * s, -10 * s, 100 * s, 50 * s);
      ctx.restore();

      // Lotus Petals (Back)
      ctx.fillStyle = theme.petal;
      for (let i = -2; i <= 2; i++) {
        const ang = (i * 24 * Math.PI) / 180;
        ctx.save();
        ctx.rotate(ang * 0.6);
        ctx.beginPath();
        ctx.ellipse(0, -14 * s, 8 * s, 18 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Lotus Base (Green Leaves)
      ctx.fillStyle = '#2f7a4a';
      ctx.beginPath();
      ctx.ellipse(0, 2 * s, 26 * s, 8 * s, 0, 0, Math.PI * 2);
      ctx.fill();

      // Front Petals
      ctx.fillStyle = theme.inner;
      for (let i = -1; i <= 1; i++) {
        const ang = (i * 22 * Math.PI) / 180;
        ctx.save();
        ctx.rotate(ang * 0.7);
        ctx.beginPath();
        ctx.ellipse(0, -8 * s, 7 * s, 14 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Candle light
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const candleGlow = ctx.createRadialGradient(0, -12 * s, 1, 0, -12 * s, 22 * s * flicker);
      candleGlow.addColorStop(0, 'rgba(255, 255, 230, 0.95)');
      candleGlow.addColorStop(0.4, 'rgba(255, 180, 50, 0.6)');
      candleGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = candleGlow;
      ctx.beginPath();
      ctx.arc(0, -12 * s, 22 * s * flicker, 0, Math.PI * 2);
      ctx.fill();

      // Flame center
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.ellipse(0, -12 * s, 2.5 * s, 6 * s * flicker, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Mini Name Tag
      ctx.font = `500 ${Math.max(10, Math.round(11 * s))}px "Be Vietnam Pro", sans-serif`;
      ctx.fillStyle = 'rgba(255, 245, 220, 0.85)';
      ctx.textAlign = 'center';
      ctx.fillText(l.sender_name, 0, 16 * s);

      ctx.restore();
    }

    drawTooltip(l) {
      const ctx = this.ctx;
      const text = `${l.sender_name}: "${l.wish}"`;
      ctx.font = '13px "Be Vietnam Pro", sans-serif';
      const width = Math.min(320, ctx.measureText(text).width + 24);
      const height = 48;
      const x = Math.max(12, Math.min(this.width - width - 12, l.x - width / 2));
      const y = Math.max(12, l.y - 75 * l.scale);

      ctx.save();
      ctx.fillStyle = 'rgba(12, 18, 25, 0.92)';
      ctx.strokeStyle = '#e2b04f';
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.roundRect(x, y, width, height, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#e2b04f';
      ctx.font = '600 12px "Noto Serif", Georgia, serif';
      ctx.fillText(`🪷 ${l.sender_name}`, x + 12, y + 18);

      ctx.fillStyle = '#f6e9cf';
      ctx.font = '12px "Be Vietnam Pro", sans-serif';
      const wishSnippet = l.wish.length > 36 ? l.wish.slice(0, 36) + '…' : l.wish;
      ctx.fillText(wishSnippet, x + 12, y + 36);

      ctx.restore();
    }
  }

  window.LanternRiver = LanternRiver;
})();
