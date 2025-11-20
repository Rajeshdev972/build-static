// public/assets/js/carousel-vanilla.js
// Vanilla JS carousel for the markup used in index.ejs
// No jQuery dependency. Supports responsive items-per-page, prev/next, indicators, swipe.

(function () {
  'use strict';

  function qs(sel, ctx = document) { return ctx.querySelector(sel); }
  function qsa(sel, ctx = document) { return Array.from(ctx.querySelectorAll(sel)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  class SimpleCarousel {
    constructor(containerEl) {
      this.container = containerEl;
      this.mask = qs('.carou-init-mask', this.container) || this.container.querySelector('.carousel-items') || this.container;
      this.itemsWrap = qs('.carousel-items', this.container) || this.mask;
      this.items = qsa('.item-contain', this.itemsWrap);
      this.prevBtn = qs('.prevBtn', this.container);
      this.nextBtn = qs('.nextBtn', this.container);
      this.indicatorArea = qs('.scro-ind', this.container) || null;

      // options
      this.itemsPerPageAttr = parseInt(this.container.getAttribute('data-items-per-page') || this.container.dataset.itemsPerPage || '1', 10) || 1;
      this.gap = parseFloat(getComputedStyle(this.items[0] || this.itemsWrap).marginRight) || 0;
      this.currentPage = 0;
      this.responsiveBreakpoints = [
        { mq: '(max-width: 576px)', items: 1 },
        { mq: '(max-width: 767px)', items: 1 },
        { mq: '(max-width: 991px)', items: 1 },
        { mq: '(min-width: 992px)', items: this.itemsPerPageAttr }
      ];

      // touch
      this.startX = 0;
      this.currentTranslate = 0;
      this.isDragging = false;

      this.init();
      this.attachEvents();
      window.addEventListener('resize', () => this.onResize());
    }

    init() {
      if (!this.items.length) return;
      this.updateItemsPerPage();
      this.buildIndicators();
      this.update();
    }

    updateItemsPerPage() {
      // find first matching responsive rule
      let matched = this.itemsPerPageAttr;
      for (let i = 0; i < this.responsiveBreakpoints.length; i++) {
        const bp = this.responsiveBreakpoints[i];
        if (window.matchMedia(bp.mq).matches) {
          matched = bp.items;
        }
      }
      // fallback
      this.itemsPerPage = Math.max(1, matched);
      this.totalPages = Math.max(1, Math.ceil(this.items.length / this.itemsPerPage));
      this.currentPage = clamp(this.currentPage, 0, this.totalPages - 1);
    }

    buildIndicators() {
      if (!this.indicatorArea) return;
      this.indicatorArea.innerHTML = '';
      for (let i = 0; i < this.totalPages; i++) {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'car-ind';
        el.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        el.dataset.page = i;
        el.addEventListener('click', () => {
          this.goToPage(i);
        });
        this.indicatorArea.appendChild(el);
      }
      this.indicators = qsa('.car-ind', this.indicatorArea);
    }

    attachEvents() {
      if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prev());
      if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.next());

      // keyboard left/right
      this.container.addEventListener('keydown', (ev) => {
        if (ev.key === 'ArrowLeft') { ev.preventDefault(); this.prev(); }
        if (ev.key === 'ArrowRight') { ev.preventDefault(); this.next(); }
      });

      // touch events on mask
      const el = this.itemsWrap;
      el.addEventListener('touchstart', (e) => this.onTouchStart(e), { passive: true });
      el.addEventListener('touchmove', (e) => this.onTouchMove(e), { passive: true });
      el.addEventListener('touchend', (e) => this.onTouchEnd(e));
      // mouse drag support (optional)
      el.addEventListener('mousedown', (e) => this.onDragStart(e));
      document.addEventListener('mousemove', (e) => this.onDragMove(e));
      document.addEventListener('mouseup', (e) => this.onDragEnd(e));
    }

    onResize() {
      this.updateItemsPerPage();
      this.buildIndicators();
      this.update();
    }

    prev() {
      this.goToPage(this.currentPage - 1);
    }

    next() {
      this.goToPage(this.currentPage + 1);
    }

    goToPage(index) {
      this.currentPage = clamp(index, 0, this.totalPages - 1);
      this.update();
    }

    update() {
      if (!this.items.length) return;
      // compute width of one item (including margin) based on first item bounding box
      const itemRect = this.items[0].getBoundingClientRect();
      const itemWidth = itemRect.width + (this.gap || 0);
      // compute translateX
      const translateX = -(this.currentPage * this.itemsPerPage * itemWidth);
      this.itemsWrap.style.transform = `translateX(${translateX}px)`;
      this.itemsWrap.style.transition = 'transform 350ms cubic-bezier(.25,.8,.25,1)';

      // update indicators active state
      if (this.indicators && this.indicators.length) {
        this.indicators.forEach((ind, i) => ind.classList.toggle('active', i === this.currentPage));
      }

      // enable/disable buttons
      if (this.prevBtn) this.prevBtn.disabled = (this.currentPage <= 0);
      if (this.nextBtn) this.nextBtn.disabled = (this.currentPage >= this.totalPages - 1);
    }

    // Touch / drag handlers
    onTouchStart(e) {
      this.isDragging = true;
      this.startX = e.touches[0].clientX;
      this.itemsWrap.style.transition = '';
    }

    onTouchMove(e) {
      if (!this.isDragging) return;
      const dx = e.touches[0].clientX - this.startX;
      const currentTransform = this.getCurrentTranslate();
      this.itemsWrap.style.transform = `translateX(${currentTransform + dx}px)`;
    }

    onTouchEnd(e) {
      if (!this.isDragging) return;
      this.isDragging = false;
      const dx = (e.changedTouches && e.changedTouches[0]) ? (e.changedTouches[0].clientX - this.startX) : 0;
      this.handleSwipe(dx);
    }

    onDragStart(e) {
      this.isDragging = true;
      this.startX = e.clientX;
      this.itemsWrap.style.transition = '';
      e.preventDefault();
    }

    onDragMove(e) {
      if (!this.isDragging) return;
      const dx = e.clientX - this.startX;
      const currentTransform = this.getCurrentTranslate();
      this.itemsWrap.style.transform = `translateX(${currentTransform + dx}px)`;
    }

    onDragEnd(e) {
      if (!this.isDragging) return;
      this.isDragging = false;
      const dx = e.clientX - this.startX;
      this.handleSwipe(dx);
    }

    getCurrentTranslate() {
      const st = getComputedStyle(this.itemsWrap).transform;
      if (st && st !== 'none') {
        const m = st.match(/matrix\(([^,]+),[^,]+,[^,]+,[^,]+,([^,]+),([^,]+)\)/) ||
                  st.match(/matrix3d\(([^,]+),[^,]+,[^,]+,[^,]+,[^,]+,[^,]+,[^,]+,[^,]+,([^,]+),([^,]+),([^,]+),([^,]+),([^,]+),([^,]+),([^,]+),([^,]+)\)/);
        if (m) {
          // translationX is second captured group in simple matrix
          const vals = st.replace('matrix(', '').replace('matrix3d(', '').replace(')', '').split(',');
          // last translateX is at index 4 for matrix, or 12 for matrix3d
          const n = vals.length;
          const tx = parseFloat(vals[n - 2]) || 0;
          return tx;
        }
      }
      return 0;
    }

    handleSwipe(dx) {
      // threshold
      const threshold = 40;
      if (dx > threshold) {
        this.prev();
      } else if (dx < -threshold) {
        this.next();
      } else {
        // small move, snap back
        this.update();
      }
    }
  }

  // Initialize all carousels on DOM ready
  document.addEventListener('DOMContentLoaded', function () {
    const containers = qsa('.carousel-container');
    containers.forEach((c) => {
      // make container focusable for keyboard
      c.setAttribute('tabindex', '0');
      try {
        new SimpleCarousel(c);
      } catch (err) {
        console.error('Carousel init error', err);
      }
    });
  });
})();
