// 读取插件自带的只读资源：预设槽位、默认图标映射、线性图标路径库。
import fs from 'node:fs';
import path from 'node:path';

export function loadAssets(pluginRoot) {
  const assetsDir = path.join(pluginRoot, 'assets');
  const preset = JSON.parse(fs.readFileSync(path.join(assetsDir, 'preset-skills.json'), 'utf8'));
  const icons = JSON.parse(fs.readFileSync(path.join(assetsDir, 'lucide-icons.json'), 'utf8'));
  return {
    preset,
    icons,
    validIconNames: new Set(Object.keys(icons.skillIcons || {})),
  };
}
