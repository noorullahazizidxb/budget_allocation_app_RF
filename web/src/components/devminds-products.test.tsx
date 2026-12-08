import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DEVMINDS_PRODUCTS } from '@/seo/devminds-products';
import { DevmindsProducts } from './devminds-products';

const renderFooter = () => render(<DevmindsProducts current="budget-manager" />);

describe('DevmindsProducts', () => {
  it('renders one tile link per product, in registry order', () => {
    renderFooter();
    const nav = screen.getByRole('navigation', { name: 'More from DevMinds' });
    const hrefs = within(nav).getAllByRole('link').map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(DEVMINDS_PRODUCTS.map((p) => p.url));
  });

  it('lays the 16 tiles out as 8 desktop columns, i.e. exactly two rows', () => {
    renderFooter();
    const list = screen.getByRole('list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(16);
    expect(list.style.getPropertyValue('--dmp-cols')).toBe('8');
  });

  it('marks the current app instead of removing it, and opens other apps safely in a new tab', () => {
    renderFooter();
    const links = screen.getAllByRole('link');
    const current = links.filter((a) => a.getAttribute('aria-current') === 'page');
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveAttribute('href', 'https://budget-manager.devminds.net/');
    expect(current[0]).not.toHaveAttribute('target');
    for (const a of links.filter((l) => l !== current[0])) {
      expect(a).toHaveAttribute('target', '_blank');
      expect(a.getAttribute('rel')).toContain('noopener');
    }
  });

  it('reserves icon space and lazy-loads every icon, and every icon file ships', () => {
    const { container } = renderFooter();
    const imgs = Array.from(container.querySelectorAll('img'));
    expect(imgs).toHaveLength(32);
    for (const img of imgs) {
      expect(img).toHaveAttribute('width');
      expect(img).toHaveAttribute('height', '32');
      expect(img).toHaveAttribute('loading', 'lazy');
      expect(existsSync(resolve(__dirname, '../../public', `.${img.getAttribute('src')}`))).toBe(true);
    }
  });
});
