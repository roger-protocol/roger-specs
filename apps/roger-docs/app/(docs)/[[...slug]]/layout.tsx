import { getSection, source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/spacious';
import { baseOptions } from '@/lib/layout.shared';
import { getLayoutTabs } from 'fumadocs-ui/layouts/shared';
import { CSSProperties } from 'react';

export default async function Layout({ children, params }: LayoutProps<'/[[...slug]]'>) {

  const tabs = getLayoutTabs(source.getPageTree(), {
      transform(option, node) {
        const meta = source.getNodeMeta(node);
        if (!meta || !node.icon) return option;
        const color = `var(--${getSection(meta.path)}-color, var(--color-fd-foreground))`;

        return {
          ...option,
          icon: (
            <div className="text-(--tab-color)" style={{ '--tab-color': color } as CSSProperties}>
              {node.icon}
            </div>
          ),
        };
      },
    });

  return (
      <DocsLayout tree={source.getPageTree()} {...baseOptions()} tabs={tabs}>
        {children}
      </DocsLayout>
  );
}
