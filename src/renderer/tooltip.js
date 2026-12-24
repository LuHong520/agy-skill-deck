// 独立 Tooltip：挂载在横向滚动容器之外，fixed 定位，pointer-events:none。
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export class TooltipController {
  constructor(shadowRoot, { delayMs = 180 } = {}) {
    this.shadowRoot = shadowRoot;
    this.delayMs = Math.max(0, Number(delayMs) || 180);
    this.timer = null;
    this.pendingTile = null;
    this.visibleTile = null;
    this.el = null;
  }

  mount() {
    if (this.el) return;
    const el = document.createElement('div');
    el.className = 'asd-tooltip';
    el.setAttribute('role', 'tooltip');
    el.dataset.side = 'right';
    el.hidden = true;
    el.innerHTML = [
      '<span class="asd-tooltip-arrow" aria-hidden="true"></span>',
      '<div class="asd-tooltip-head">',
      '<div class="asd-tooltip-title"></div>',
      '<div class="asd-tooltip-meta" hidden></div>',
      '</div>',
      '<div class="asd-tooltip-desc"></div>',
    ].join('');
    this.shadowRoot.appendChild(el);
    this.el = el;
  }

  setTheme(theme) {
    if (this.el) this.el.dataset.theme = theme === 'dark' ? 'dark' : 'light';
  }

  /** 鼠标进入图块后延迟显示；相同图块重复进入不重置计时。 */
  request(tile, skill, metaText = '') {
    if (!tile || !skill || !this.el) return;
    if (this.visibleTile === tile) return;
    if (this.pendingTile?.tile === tile && this.timer) return;
    this.hide();
    this.pendingTile = { tile, skill, metaText };
    this.timer = setTimeout(() => {
      this.timer = null;
      const pending = this.pendingTile;
      this.pendingTile = null;
      if (!pending || !pending.tile.isConnected) return;
      this.show(pending.tile, pending.skill, pending.metaText);
    }, this.delayMs);
  }

  /** 移开、滚动、点击或切换视图时立即隐藏。 */
  hide() {
    if (this.timer) { clearTimeout(this.timer); this.timer = null; }
    this.pendingTile = null;
    this.visibleTile = null;
    if (this.el) this.el.hidden = true;
  }

  show(tile, skill, metaText = '') {
    if (!this.el || !tile?.isConnected) return;
    const titleEl = this.el.querySelector('.asd-tooltip-title');
    const metaEl = this.el.querySelector('.asd-tooltip-meta');
    const descEl = this.el.querySelector('.asd-tooltip-desc');
    titleEl.textContent = skill.name || skill.id;
    if (metaEl) {
      metaEl.textContent = metaText || '';
      metaEl.hidden = !metaText;
    }
    descEl.textContent = skill.description || '';
    descEl.hidden = !skill.description;
    this.el.hidden = false;
    this.el.style.visibility = 'hidden';
    this.el.style.left = '0px';
    this.el.style.top = '0px';
    this.el.style.maxWidth = '';

    const rect = tile.getBoundingClientRect();
    const margin = 8;
    const gap = 10;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    let width = this.el.offsetWidth;
    let height = this.el.offsetHeight;
    const preferredRight = rect.right + gap;
    const canRight = preferredRight + width <= viewportWidth - margin;
    const side = canRight ? 'right' : 'left';
    let left = side === 'right' ? preferredRight : rect.left - gap - width;

    // 两侧都放不下时限制最大宽度并夹在视口内，宁可换行也不越界。
    if (left < margin) {
      const available = Math.max(150, Math.min(300, viewportWidth - margin * 2));
      this.el.style.maxWidth = `${available}px`;
      width = this.el.offsetWidth;
      height = this.el.offsetHeight;
      left = side === 'right' ? Math.min(preferredRight, viewportWidth - margin - width) : Math.max(margin, rect.left - gap - width);
      left = clamp(left, margin, Math.max(margin, viewportWidth - margin - width));
    }
    left = clamp(left, margin, Math.max(margin, viewportWidth - margin - width));
    let top = rect.top + rect.height / 2 - height / 2;
    top = clamp(top, margin, Math.max(margin, viewportHeight - margin - height));

    this.el.dataset.side = side;
    this.el.style.left = `${Math.round(left)}px`;
    this.el.style.top = `${Math.round(top)}px`;
    const arrow = this.el.querySelector('.asd-tooltip-arrow');
    const arrowTop = clamp(rect.top + rect.height / 2 - top - 4, 11, Math.max(11, height - 11));
    arrow.style.top = `${Math.round(arrowTop)}px`;
    this.el.style.visibility = '';
    this.visibleTile = tile;
  }
}
