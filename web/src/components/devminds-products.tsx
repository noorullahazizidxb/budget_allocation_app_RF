import "./devminds-products.css";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { fadeUp, pressable, revealOnScroll, stagger } from "@/lib/motion";
import { DEVMINDS_PRODUCTS, LOGO_HEIGHT, productLogoSrc, type DevmindsProduct, type ProductSlug } from "@/seo/devminds-products";

interface DevmindsProductsProps {
  /** The product this app is; its tile stays in place, marked as the current page. */
  current: ProductSlug;
}

/** Every product fits in exactly two rows on desktop, whatever the product count. */
const DESKTOP_ROWS = 2;
const gridStyle = { "--dmp-cols": Math.ceil(DEVMINDS_PRODUCTS.length / DESKTOP_ROWS) } as CSSProperties;

/**
 * Both themed icons are in the markup and CSS shows the one matching the `.dark`
 * class, which index.html sets before first paint, so the theme never flashes.
 */
function ProductIcon({ product }: { product: DevmindsProduct }) {
  return (
    <span className="dmp-icon" aria-hidden="true">
      {(["icon-light", "icon-dark"] as const).map((variant) => (
        <img
          key={variant}
          className={`dmp-img ${variant === "icon-light" ? "dmp-light" : "dmp-dark"}`}
          src={productLogoSrc(product.slug, variant)}
          alt=""
          width={product.logoWidths[variant]}
          height={LOGO_HEIGHT}
          loading="lazy"
          decoding="async"
        />
      ))}
    </span>
  );
}

/** Other products open in a new tab (the footer's existing convention); this app's own tile stays in the tab. */
function linkProps(product: DevmindsProduct, isCurrent: boolean) {
  if (isCurrent) return { "aria-current": "page" as const };
  return {
    target: "_blank",
    rel: "noopener",
    "aria-label": `${product.name}: ${product.descriptor} (opens in new tab)`,
  };
}

/** "More from DevMinds" footer section: every DevMinds product as a compact tile, in two rows. */
export function DevmindsProducts({ current }: DevmindsProductsProps) {
  return (
    <nav className="dmp" aria-labelledby="dmp-title">
      <h2 id="dmp-title" className="dmp-title">More from DevMinds</h2>
      <motion.ul className="dmp-grid" style={gridStyle} variants={stagger(0.03)} {...revealOnScroll}>
        {DEVMINDS_PRODUCTS.map((product) => (
          <motion.li key={product.slug} className="dmp-item" variants={fadeUp}>
            <motion.a className="dmp-card" href={product.url} {...linkProps(product, product.slug === current)} {...pressable}>
              <ProductIcon product={product} />
              <span className="dmp-name">{product.name}</span>
              <span className="dmp-desc">{product.descriptor}</span>
            </motion.a>
          </motion.li>
        ))}
      </motion.ul>
    </nav>
  );
}
