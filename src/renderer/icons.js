// 线性图标：使用内置 Lucide 风格路径库，不引入外部网络资源。
import iconData from '../../assets/lucide-icons.json';

export const ICON_NAMES = Object.freeze(Object.keys(iconData.skillIcons));
export const ICON_SET = new Set(ICON_NAMES);
export const ICON_ENTRIES = Object.freeze(
  ICON_NAMES.map((name) => ({ name, label: iconData.skillIcons[name].label || name }))
);

function pathFor(name) {
  return iconData.skillIcons[name]?.path || iconData.uiIcons[name] || iconData.skillIcons.sparkles.path;
}

/** 返回受控的 SVG 字符串；name 只从内置字典取值，用户输入不会进入路径。 */
export function iconSvg(name, size = 16, className = '') {
  const path = pathFor(name);
  const cls = className ? ` class="${className}"` : '';
  return `<svg${cls} xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${path}"/></svg>`;
}

export function uiIconSvg(name, size = 14, className = '') {
  const path = iconData.uiIcons[name] || iconData.skillIcons.sparkles.path;
  const cls = className ? ` class="${className}"` : '';
  return `<svg${cls} xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${path}"/></svg>`;
}

export function iconLabel(name) {
  return iconData.skillIcons[name]?.label || name;
}
