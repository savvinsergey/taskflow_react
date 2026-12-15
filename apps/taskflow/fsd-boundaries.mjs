import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./src/', import.meta.url));
const layers = ['app', 'pages', 'widgets', 'features', 'entities', 'shared'];

function locate(file) {
  const parts = path.relative(root, file).split(path.sep);
  const layer = parts[0];
  // shared/ui/Button and shared/lib/hooks each have their own public API.
  const depth = layer === 'shared' ? 3 : 2;
  return {
    layer,
    rank: layers.indexOf(layer),
    module: parts.slice(0, depth).join('/'),
    internal: parts.length > depth,
  };
}

export default {
  meta: { type: 'problem', schema: [] },
  create(context) {
    const from = locate(context.filename);
    function check(node) {
      const source = node.source?.value;
      if (typeof source !== 'string' || !source.startsWith('.')) return;
      const to = locate(path.resolve(path.dirname(context.filename), source));
      if (to.rank < 0 || from.module === to.module) return;

      let message;
      if (from.rank > to.rank) {
        message = `Запрещён импорт из ${to.layer} в ${from.layer}.`;
      } else if (from.layer === to.layer && !['app', 'shared'].includes(from.layer)) {
        message = `Слайс ${from.module} не может импортировать ${to.module}.`;
      } else if (to.internal && to.layer !== 'app') {
        message = `Используй публичный API ${to.module}.`;
      }
      if (message) context.report({ node: node.source, message });
    }

    return {
      ImportDeclaration: check,
      ExportNamedDeclaration: check,
      ExportAllDeclaration: check,
      ImportExpression: check,
    };
  },
};
