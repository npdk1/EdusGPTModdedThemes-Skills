// Adapted from finktheartist/sakuga-vfx progress/progress.js at
// 58e1fae697fde98957d4bdad21e9ae8184bed7bf. See LICENSE.
// The lesson sequence adapts the upstream opening, rush and impact to an
// inline meter. The themed alpha cels stay separate from the actual fill.
(() => {
  function component(fx) {
    const { clamp, esc } = fx;

    class SakugaProgress extends fx.Base {
      static observedAttributes = ['value', 'label', 'active'];
      static css = `
        :host {
          display: block; width: 100%;
          --skill-flight-animation: initial;
          --skill-impact-animation: initial;
        }
        .prog { display: grid; grid-template-columns: 1fr auto; gap: .45rem .7rem; color: var(--color-mist-300); font: 600 .75rem/1.3 var(--font-sans); }
        .pct { font-variant-numeric: tabular-nums; color: var(--color-mist-100); }
        .bar { position: relative; grid-column: 1 / -1; height: .45rem; isolation: isolate; border-radius: 99px; background: var(--color-ink-800); }
        .bar > i { position: relative; display: block; height: 100%; width: calc(var(--v, 0) * 100%); border-radius: inherit; background: var(--color-action); transition: width 180ms ease-out; }
        .bar > i::before { position: absolute; inset: 0; border-radius: inherit; background: var(--sk-progress-pattern, none); opacity: .3; content: ""; }
        .bar[data-snap] > i { transition: none; }
        .edge {
          position: absolute; inset-inline-end: 0; top: -.22rem; width: .85rem; height: .85rem;
          background: var(--skill-light, var(--color-action)); clip-path: var(--sk-progress-head, circle(42%)); opacity: 0; pointer-events: none;
        }
        :host([sequence]) .prog { row-gap: .68rem; }
        :host([sequence]) .bar {
          height: .67rem; box-shadow: inset 0 1px 2px color-mix(in srgb, var(--color-action) 16%, transparent);
        }
        :host([sequence]) .bar > i {
          background: linear-gradient(95deg, color-mix(in srgb, var(--color-action) 75%, var(--color-ink-800)), var(--color-action) 72%, var(--skill-light, var(--color-action)));
        }
        .rush, .streak, .impact { display: none; pointer-events: none; }
        @media (prefers-reduced-motion: no-preference) {
          :host([sequence][active]) .bar[data-started] .rush {
            --skill-travel: .28; --skill-baseline: -50%;
            position: absolute; display: block; inset-inline-end: -.55rem; top: 50%; width: 3.8rem; height: 1.25rem;
            transform-origin: 85% 50%;
            background: linear-gradient(to right, transparent, var(--skill-energy, var(--color-action)), var(--skill-light, var(--color-action)));
            mask: var(--skill-cel, none) center / contain no-repeat;
            animation: var(--skill-flight-animation, sk-progress-rush) var(--skill-charge, 400ms) both;
          }
          :host([sequence]) .bar[data-complete] .streak {
            position: absolute; display: block; inset: -.55rem 0; overflow: hidden;
          }
          .streak::before,
          .streak::after {
            content: ""; position: absolute; inset: 0;
            animation: sk-progress-sweep var(--sk-progress-finish, 320ms) cubic-bezier(.3,.76,.45,1) both;
          }
          .streak::before {
            inset-block: .55rem; border-radius: 99px;
            background: linear-gradient(102deg, transparent 25%, color-mix(in srgb, var(--skill-light, #fff) 62%, transparent) 47%, transparent 70%);
          }
          .streak::after {
            animation-name: var(--skill-flight-animation, sk-progress-sweep);
            animation-timing-function: linear;
            background: linear-gradient(to right, transparent 27%, var(--skill-energy, var(--color-action)) 43%, var(--skill-light, var(--color-action)) 69%);
            mask: var(--skill-cel, none) center / min(58%, 8rem) 100% no-repeat;
          }
          :host([sequence]) .bar[data-complete] .impact {
            --skill-hit-x: 18%; --skill-hit-y: -50%;
            position: absolute; display: block; z-index: 1; inset-inline-end: .25rem; top: 50%; width: 1.55rem; height: 1.22rem;
            color: var(--skill-energy, var(--color-action)); transform-origin: 50% 50%;
            animation: var(--skill-impact-animation, sk-progress-impact) var(--sk-progress-finish, 320ms) both;
          }
          .impact::before, .impact::after {
            position: absolute; content: ""; border: 1.5px solid currentColor; border-radius: 50%;
          }
          .impact::before { inset: 0; transform: rotate(-18deg); }
          .impact::after {
            inset: 34% 21%; transform: rotate(-18deg);
            background: color-mix(in srgb, var(--skill-light, #fff) 42%, transparent);
          }
          .impact em {
            position: absolute; top: 50%; left: 50%; width: .9rem; height: .27rem; transform-origin: 0 50%;
            clip-path: polygon(0 48%, 78% 0, 100% 47%, 74% 100%);
            background: linear-gradient(to right, var(--skill-light, var(--color-action)), currentColor);
            transform: rotate(var(--ray)) translateX(.65rem);
          }
          .impact em:nth-child(1) { --ray: 22deg; }
          .impact em:nth-child(2) { --ray: 151deg; }
          .impact em:nth-child(3) { --ray: 198deg; }
          .impact em:nth-child(4) { --ray: 330deg; }
          @keyframes sk-progress-rush {
            0% { opacity: 0; transform: translate(-.55rem,-50%) scale(.42,.72); }
            16% { opacity: calc(var(--skill-intensity, .4) * .9); }
            38% {
              opacity: var(--skill-intensity, .4);
              transform: translate(0,calc(-50% + var(--skill-lift, 0px))) rotate(var(--skill-tilt, 0deg)) scale(var(--skill-scale, 1));
            }
            68% { opacity: calc(var(--skill-intensity, .4) * .58); }
            100% {
              opacity: 0;
              transform: translate(.4rem,calc(-50% + var(--skill-lift, 0px))) rotate(var(--skill-tilt, 0deg)) scale(calc(var(--skill-scale, 1) * 1.24),.72);
            }
          }
          @keyframes sk-progress-sweep {
            0%, 9% { opacity: 0; transform: translateX(-68%) scaleX(.72); }
            24% { opacity: var(--skill-intensity, .4); }
            46% { transform: translate(24%,var(--skill-lift, 0px)) rotate(var(--skill-tilt, 0deg)) scale(var(--skill-scale, 1)); }
            66%, 100% { opacity: 0; transform: translateX(59%) scaleX(calc(var(--skill-scale, 1) * 1.32)); }
          }
          @keyframes sk-progress-impact {
            0%, 49% { opacity: 0; transform: translate(18%,-50%) scale(.38); }
            64% { opacity: var(--skill-intensity, .4); transform: translate(18%,-50%) scale(var(--skill-scale, 1)); }
            82% { opacity: calc(var(--skill-intensity, .4) * .58); }
            100% { opacity: 0; transform: translate(18%,-50%) scale(calc(var(--skill-scale, 1) * 1.28)); }
          }
        }
        @media (prefers-reduced-motion: reduce) { .bar > i { transition: none; } .edge { display: none; } }
      `;

      get value() { return this.goal ?? 0; }
      set value(n) { this.setAttribute('value', String(n)); }
      get done() { return this.goal === 1; }

      render() {
        const label = esc(this.getAttribute('label') || 'Loading');
        return `<link rel="stylesheet" href="/sakuga-vfx/theme-choreography.css">
        <div class="prog" role="progressbar" part="progress" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <span class="name" aria-hidden="true">${label}</span><span class="pct" part="label" aria-hidden="true">0%</span>
          <div class="bar" part="bar" aria-hidden="true">
            <i><b class="edge"></b><b class="rush"></b></i><b class="streak"></b><b class="impact"><em></em><em></em><em></em><em></em></b>
          </div>
        </div>`;
      }

      setup() {
        this.box = this.$('.prog');
        this.name = this.$('.name');
        this.bar = this.$('.bar');
        this.fill = this.$('.bar > i');
        this.pct = this.$('.pct');
        this.edge = this.$('.edge');
        this.set(this.getAttribute('value'), true);
      }

      attributeChangedCallback(name, _, value) {
        if (!this.box) return;
        if (name === 'value') this.set(value);
        else if (name === 'label') {
          this.name.textContent = value || 'Loading';
          this.box.setAttribute('aria-label', value || 'Loading');
        } else if (value === null) {
          this.effect?.cancel();
        }
      }

      set(value, instant = false) {
        const next = clamp(Number(value) || 0);
        const previous = this.goal;
        this.goal = next;
        if (!this.box) {
          this.setAttribute('value', String(next));
          return;
        }
        const moving = !instant && !fx.calm && this.hasAttribute('active');
        const percent = Math.round(next * 100);
        this.box.setAttribute('aria-valuenow', String(percent));
        this.box.setAttribute('aria-valuetext', `${percent}%`);
        this.pct.textContent = `${percent}%`;
        this.bar.toggleAttribute('data-snap', instant || fx.calm);
        this.bar.toggleAttribute('data-started', next > 0 && next < 1);
        this.bar.toggleAttribute('data-complete', next === 1);
        this.fill.style.setProperty('--v', String(next));

        if (next !== previous) {
          this.effect?.cancel();
          if (moving && next > (previous ?? 0) && next < 1 && this.edge.animate) {
            this.effect = this.edge.animate([
              { opacity: 0, transform: 'scale(.67,.84)' },
              { opacity: .68, transform: 'translateY(var(--sk-progress-lift, -2px)) rotate(var(--sk-progress-turn, 0deg)) scale(1.12,.84)', offset: .4 },
              { opacity: 0, transform: 'scale(.86)' },
            ], { duration: 240, easing: 'ease-out' });
          }
          if (next === 1 && !instant) this.emit('sakuga:done');
        }
      }

      reset() { this.set(0, true); }

      disconnectedCallback() {
        this.effect?.cancel();
        super.disconnectedCallback();
      }
    }
    fx.define('sakuga-progress', SakugaProgress);
  }

  if (window.SakugaFX) component(window.SakugaFX);
  else window.addEventListener('edus-sakuga-ready', () => component(window.SakugaFX), { once: true });
})();
