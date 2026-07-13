/* @ds-bundle: {"format":4,"namespace":"B2BCBDOO_533669","components":[{"name":"ProductCard","sourcePath":"components/commerce/ProductCard.jsx"},{"name":"TierTable","sourcePath":"components/commerce/TierTable.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"Badge","sourcePath":"components/feedback/Badge.jsx"},{"name":"EmptyState","sourcePath":"components/feedback/EmptyState.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Chip","sourcePath":"components/forms/Chip.jsx"},{"name":"SearchInput","sourcePath":"components/forms/SearchInput.jsx"},{"name":"Stepper","sourcePath":"components/forms/Stepper.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"FeatureCard","sourcePath":"components/marketing/FeatureCard.jsx"},{"name":"Hero","sourcePath":"components/marketing/Hero.jsx"},{"name":"PromoBanner","sourcePath":"components/marketing/PromoBanner.jsx"},{"name":"SectionHead","sourcePath":"components/marketing/SectionHead.jsx"},{"name":"ServiceCard","sourcePath":"components/marketing/ServiceCard.jsx"},{"name":"Testimonial","sourcePath":"components/marketing/Testimonial.jsx"},{"name":"Footer","sourcePath":"components/navigation/Footer.jsx"},{"name":"Header","sourcePath":"components/navigation/Header.jsx"},{"name":"WhatsAppFloat","sourcePath":"components/navigation/WhatsAppFloat.jsx"},{"name":"AgeGate","sourcePath":"components/overlay/AgeGate.jsx"},{"name":"LegalDialog","sourcePath":"components/overlay/LegalDialog.jsx"},{"name":"ProductModal","sourcePath":"components/overlay/ProductModal.jsx"},{"name":"QuoteDrawer","sourcePath":"components/overlay/QuoteDrawer.jsx"}],"sourceHashes":{"components/commerce/ProductCard.jsx":"d9c1dfe744a8","components/commerce/TierTable.jsx":"05958ceafa07","components/feedback/Alert.jsx":"059923c60e6c","components/feedback/Badge.jsx":"c0c8f4d168b6","components/feedback/EmptyState.jsx":"81742a138340","components/forms/Button.jsx":"fcf980760739","components/forms/Chip.jsx":"5e7b8bb249fb","components/forms/SearchInput.jsx":"17cb6d7b14d2","components/forms/Stepper.jsx":"4c4856943851","components/forms/Switch.jsx":"0b2c8d4588cf","components/marketing/FeatureCard.jsx":"ea6a6adb7808","components/marketing/Hero.jsx":"35d5c414ede3","components/marketing/PromoBanner.jsx":"c2f7ab1c9c17","components/marketing/SectionHead.jsx":"493e9b465aa6","components/marketing/ServiceCard.jsx":"7f819d7f8708","components/marketing/Testimonial.jsx":"db77285a4f96","components/navigation/Footer.jsx":"0fe7b33d3c88","components/navigation/Header.jsx":"337dec9ef753","components/navigation/WhatsAppFloat.jsx":"8e94b712e316","components/overlay/AgeGate.jsx":"e93547794acb","components/overlay/LegalDialog.jsx":"14e4b25f24e5","components/overlay/ProductModal.jsx":"9361483bec3e","components/overlay/QuoteDrawer.jsx":"47b530e9e47a","ui_kits/storefront/Storefront.jsx":"bcfc2bfc1647"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.B2BCBDOO_533669 = window.B2BCBDOO_533669 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/commerce/TierTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Per-kg volume tier table. Tabular figures throughout; the active row (the
 * tier matching the current quantity) is highlighted in brand wash with a
 * bright-green left rule. "You save" values render in gold ink.
 */
function TierTable({
  tiers = [],
  activeIndex = -1,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("table", _extends({
    style: {
      width: "100%",
      borderCollapse: "collapse",
      fontFamily: "var(--font-sans)",
      fontFeatureSettings: "var(--font-tnum)",
      fontSize: "var(--text-sm)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, ["Quantity", "Price / kg", "You save"].map((h, i) => /*#__PURE__*/React.createElement("th", {
    key: h,
    style: {
      textAlign: i === 2 ? "right" : "left",
      fontSize: "var(--text-xs)",
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      color: "var(--color-ink-faint)",
      padding: "var(--space-2)",
      borderBottom: "1px solid var(--color-line)",
      fontWeight: "var(--weight-bold)"
    }
  }, h)))), /*#__PURE__*/React.createElement("tbody", null, tiers.map((t, i) => {
    const active = i === activeIndex;
    const cell = {
      padding: "var(--space-2)",
      borderBottom: "1px solid var(--color-line)",
      background: active ? "var(--color-brand-wash)" : "transparent",
      fontWeight: active ? "var(--weight-bold)" : "var(--weight-regular)",
      color: active ? "var(--color-brand)" : "var(--color-ink)"
    };
    return /*#__PURE__*/React.createElement("tr", {
      key: i
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        ...cell,
        borderLeft: active ? "3px solid var(--color-brand-strong)" : "none"
      }
    }, t.qty), /*#__PURE__*/React.createElement("td", {
      style: cell
    }, t.price), /*#__PURE__*/React.createElement("td", {
      style: {
        ...cell,
        textAlign: "right",
        color: t.save && t.save !== "—" ? "var(--color-accent-gold-ink)" : cell.color,
        fontWeight: t.save && t.save !== "—" ? "var(--weight-bold)" : cell.fontWeight
      }
    }, t.save || "—"));
  })));
}
Object.assign(__ds_scope, { TierTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/TierTable.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Coral alert strip — reserved for genuine warnings (quote holds, sell-outs).
 * Coral is never decorative.
 */
function Alert({
  icon = "⚠",
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      gap: "var(--space-3)",
      background: "var(--color-sale-coral-soft)",
      color: "var(--color-sale-coral-ink)",
      borderRadius: "var(--radius-btn)",
      padding: "var(--space-3) var(--space-4)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)",
      maxWidth: "480px",
      ...style
    },
    role: "alert"
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, icon), /*#__PURE__*/React.createElement("span", null, children));
}
Object.assign(__ds_scope, { Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Small status pill. Tones cover every labelled chip in the catalogue:
 * category, in/low stock, gold "save X%" offer, coral sale flag (SALE ONLY),
 * and the neutral attribute chip. Coral is reserved for `sale`.
 */
function Badge({
  tone = "neutral",
  uppercase = false,
  children,
  style,
  ...rest
}) {
  const tones = {
    category: {
      background: "var(--color-surface)",
      color: "var(--color-brand)"
    },
    "stock-in": {
      background: "var(--color-success-soft)",
      color: "var(--color-brand)"
    },
    "stock-low": {
      background: "var(--color-accent-gold-soft)",
      color: "var(--color-accent-gold-ink)"
    },
    offer: {
      background: "var(--color-accent-gold-soft)",
      color: "var(--color-accent-gold-ink)"
    },
    sale: {
      background: "var(--color-sale-coral)",
      color: "var(--color-ink-inverse)"
    },
    attr: {
      background: "var(--color-brand-wash)",
      color: "var(--color-brand)"
    },
    neutral: {
      background: "var(--color-brand-soft)",
      color: "var(--color-brand)"
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      padding: "0.25rem 0.7rem",
      borderRadius: "var(--radius-pill)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-xs)",
      fontWeight: tone === "sale" || tone === "offer" ? "var(--weight-black)" : "var(--weight-bold)",
      textTransform: uppercase ? "uppercase" : "none",
      letterSpacing: uppercase ? "0.05em" : "normal",
      lineHeight: 1.2,
      ...tones[tone],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Badge.jsx", error: String((e && e.message) || e) }); }

// components/feedback/EmptyState.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Empty state for catalogue grids / drawers. Brand-wash glyph tile, headline,
 * supporting line, optional action slot.
 */
function EmptyState({
  glyph = "🔍",
  title,
  children,
  action,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: "center",
      padding: "var(--space-6)",
      color: "var(--color-ink-muted)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "56px",
      height: "56px",
      margin: "0 auto var(--space-3)",
      borderRadius: "var(--radius-pill)",
      background: "var(--color-brand-wash)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "var(--text-lg)",
      color: "var(--color-brand)"
    }
  }, glyph), title && /*#__PURE__*/React.createElement("b", {
    style: {
      display: "block",
      color: "var(--color-ink)",
      marginBottom: "var(--space-1)"
    }
  }, title), children, action && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-4)"
    }
  }, action));
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Good Vibes button. Forest-green primary is the workhorse CTA; secondary is
 * the outlined "View COA / Download" action; whatsapp is the green hand-off;
 * quiet is tertiary. Coral is never a button colour.
 */
function Button({
  variant = "primary",
  size = "md",
  pill = false,
  circle = false,
  quoteCount = null,
  disabled = false,
  as = "button",
  children,
  style,
  ...rest
}) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "var(--space-2)",
    padding: circle ? 0 : size === "lg" ? "0.9rem 1.75rem" : "0.65rem 1.25rem",
    borderRadius: pill || circle ? "var(--radius-pill)" : "var(--radius-btn)",
    border: "1px solid transparent",
    fontFamily: "var(--font-sans)",
    fontWeight: "var(--weight-bold)",
    fontSize: size === "lg" ? "var(--text-base)" : "var(--text-sm)",
    lineHeight: 1,
    textDecoration: "none",
    cursor: disabled ? "default" : "pointer",
    opacity: disabled ? 0.45 : 1,
    pointerEvents: disabled ? "none" : "auto",
    transition: "background var(--motion-fast) var(--ease-out), transform var(--motion-fast) var(--ease-out), box-shadow var(--motion-fast) var(--ease-out)",
    position: quoteCount != null ? "relative" : undefined,
    ...(circle ? {
      width: "3rem",
      height: "3rem",
      fontSize: "var(--text-md)"
    } : null)
  };
  const variants = {
    primary: {
      background: "var(--color-brand)",
      color: "var(--color-ink-inverse)"
    },
    secondary: {
      background: "transparent",
      color: "var(--color-brand)",
      borderColor: "var(--color-brand)"
    },
    whatsapp: {
      background: "var(--color-whatsapp)",
      color: "var(--color-ink-inverse)"
    },
    quiet: {
      background: "transparent",
      color: "var(--color-ink-muted)"
    }
  };
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      ...base,
      ...variants[variant],
      ...style
    },
    disabled: as === "button" ? disabled : undefined
  }, rest), children, quoteCount != null && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "-0.5rem",
      right: "-0.5rem",
      minWidth: "1.35rem",
      height: "1.35rem",
      padding: "0 0.3rem",
      borderRadius: "var(--radius-pill)",
      background: "var(--color-accent-gold)",
      color: "var(--color-ink)",
      fontSize: "var(--text-xs)",
      fontWeight: "var(--weight-black)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontFeatureSettings: "var(--font-tnum)"
    }
  }, quoteCount));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/commerce/ProductCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Catalogue lot card. Media frame with category + stock/sale badges, wishlist
 * heart and video play; tabular per-kg price with was-price + gold offer badge;
 * tier hint; Details + Add-to-quote actions. Lifts on hover.
 */
function ProductCard({
  name,
  tagline,
  category,
  stock = "in",
  // "in" | "low" | "sale"
  stockLabel,
  price,
  wasPrice,
  offer,
  tierHint,
  saved = false,
  media,
  onDetails,
  onAdd,
  onToggleSave,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: "var(--color-surface)",
      border: "1px solid var(--color-line)",
      borderRadius: "var(--radius-card)",
      overflow: "hidden",
      fontFamily: "var(--font-sans)",
      boxShadow: hover ? "var(--shadow-lift)" : "none",
      transform: hover ? "translateY(-3px)" : "none",
      transition: "box-shadow var(--motion-base) var(--ease-out), transform var(--motion-base) var(--ease-out)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      aspectRatio: "4 / 3",
      background: "var(--color-brand-soft)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--color-brand)",
      fontWeight: "var(--weight-bold)",
      overflow: "hidden"
    }
  }, media || "[ lot photo ]", category && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "var(--space-3)",
      left: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "category"
  }, category)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "var(--space-3)",
      right: "var(--space-3)"
    }
  }, stock === "sale" ? /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "sale",
    uppercase: true
  }, stockLabel || "Sale") : /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: stock === "low" ? "stock-low" : "stock-in"
  }, stockLabel || (stock === "low" ? "Low stock" : "In stock"))), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Play lot video",
    style: {
      position: "absolute",
      bottom: "var(--space-3)",
      right: "var(--space-3)",
      width: "2.5rem",
      height: "2.5rem",
      borderRadius: "var(--radius-pill)",
      border: 0,
      background: "var(--color-surface)",
      color: "var(--color-brand)",
      fontSize: "var(--text-sm)",
      boxShadow: "var(--shadow-soft)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer"
    }
  }, "\u25B6"), /*#__PURE__*/React.createElement("button", {
    "aria-label": saved ? "Saved to wishlist" : "Save to wishlist",
    onClick: onToggleSave,
    style: {
      position: "absolute",
      bottom: "var(--space-3)",
      left: "var(--space-3)",
      width: "2.5rem",
      height: "2.5rem",
      borderRadius: "var(--radius-pill)",
      border: "1px solid var(--color-line)",
      background: "var(--color-surface)",
      color: saved ? "var(--color-sale-coral)" : "var(--color-ink-faint)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "transform var(--motion-fast) var(--ease-spring)"
    }
  }, "\u2665")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--text-md)",
      fontWeight: "var(--weight-bold)",
      color: "var(--color-ink)"
    }
  }, name), tagline && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "var(--space-1) 0 0",
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)"
    }
  }, tagline), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      flexWrap: "wrap",
      gap: "var(--space-2)",
      margin: "var(--space-2) 0 0"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFeatureSettings: "var(--font-tnum)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-brand)",
      fontSize: "var(--text-lg)"
    }
  }, price, " ", /*#__PURE__*/React.createElement("small", {
    style: {
      fontWeight: "var(--weight-semibold)",
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)"
    }
  }, "/ kg")), wasPrice && /*#__PURE__*/React.createElement("span", {
    style: {
      textDecoration: "line-through",
      color: "var(--color-ink-faint)",
      fontSize: "var(--text-sm)",
      fontFeatureSettings: "var(--font-tnum)"
    }
  }, wasPrice), offer && /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "offer"
  }, offer)), tierHint && /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)",
      margin: "var(--space-1) 0 var(--space-4)",
      fontFeatureSettings: "var(--font-tnum)"
    }
  }, tierHint), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-2)",
      marginTop: tierHint ? 0 : "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    style: {
      flex: 1
    },
    onClick: onDetails
  }, "Details"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    style: {
      flex: 1
    },
    onClick: onAdd
  }, "Add to quote"))));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/Chip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Filter chip used in the catalogue toolbar. Optional tabular count. Selected
 * state fills forest green; hover/focus outline in brand.
 */
function Chip({
  selected = false,
  count = null,
  disabled = false,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      padding: "0.4rem 0.9rem",
      borderRadius: "var(--radius-pill)",
      border: "1px solid " + (selected ? "var(--color-brand)" : "var(--color-line)"),
      background: selected ? "var(--color-brand)" : "var(--color-surface)",
      color: selected ? "var(--color-ink-inverse)" : "var(--color-ink-muted)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)",
      cursor: disabled ? "default" : "pointer",
      opacity: disabled ? 0.45 : 1,
      pointerEvents: disabled ? "none" : "auto",
      transition: "all var(--motion-fast) var(--ease-out)",
      ...style
    }
  }, rest), children, count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFeatureSettings: "var(--font-tnum)",
      color: selected ? "var(--color-ink-inverse)" : "var(--color-ink-faint)"
    }
  }, count));
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Chip.jsx", error: String((e && e.message) || e) }); }

// components/forms/SearchInput.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Search input with leading glyph. Focus ring + brand border on focus-within.
 */
function SearchInput({
  placeholder = "Search lots…",
  value,
  onChange,
  style,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      border: "1px solid " + (focused ? "var(--color-focus)" : "var(--color-line)"),
      borderRadius: "var(--radius-input)",
      padding: "0.5rem 0.9rem",
      background: "var(--color-surface)",
      minWidth: "220px",
      boxShadow: focused ? "var(--focus-ring)" : "none",
      transition: "border-color var(--motion-fast) var(--ease-out), box-shadow var(--motion-fast) var(--ease-out)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      color: "var(--color-ink-faint)"
    }
  }, "\uD83D\uDD0D"), /*#__PURE__*/React.createElement("input", _extends({
    type: "search",
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      border: 0,
      outline: 0,
      background: "none",
      width: "100%",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-base)",
      color: "var(--color-ink)"
    }
  }, rest)));
}
Object.assign(__ds_scope, { SearchInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SearchInput.jsx", error: String((e && e.message) || e) }); }

// components/forms/Stepper.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Quantity stepper for per-kg quotes. Tabular figures on the value. Optional
 * unit suffix (e.g. "kg"). Brand-green +/- controls.
 */
function Stepper({
  value = 1,
  unit = "",
  min = 0,
  onDecrease,
  onIncrease,
  style,
  ...rest
}) {
  const btn = {
    border: 0,
    background: "var(--color-surface)",
    color: "var(--color-brand)",
    width: "2.2rem",
    height: "2.2rem",
    fontFamily: "var(--font-sans)",
    fontWeight: "var(--weight-black)",
    fontSize: "var(--text-md)",
    cursor: "pointer",
    transition: "background var(--motion-fast) var(--ease-out)"
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      border: "1px solid var(--color-line)",
      borderRadius: "var(--radius-input)",
      overflow: "hidden",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Decrease",
    onClick: onDecrease,
    disabled: value <= min,
    style: {
      ...btn,
      opacity: value <= min ? 0.45 : 1
    }
  }, "\u2212"), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: "3.5rem",
      textAlign: "center",
      fontFeatureSettings: "var(--font-tnum)",
      fontWeight: "var(--weight-bold)",
      color: "var(--color-ink)"
    }
  }, value, unit ? " " + unit : ""), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Increase",
    onClick: onIncrease,
    style: btn
  }, "+"));
}
Object.assign(__ds_scope, { Stepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Stepper.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * "In stock only" style toggle switch. Track turns bright CTA green when on.
 */
function Switch({
  on = false,
  onChange,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--color-ink-muted)",
      cursor: "pointer",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    role: "switch",
    "aria-checked": on,
    onClick: onChange,
    style: {
      width: "44px",
      height: "24px",
      borderRadius: "var(--radius-pill)",
      background: on ? "var(--color-brand-strong)" : "var(--color-line)",
      position: "relative",
      flex: "none",
      transition: "background var(--motion-fast) var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "3px",
      left: on ? "23px" : "3px",
      width: "18px",
      height: "18px",
      borderRadius: "var(--radius-pill)",
      background: "var(--color-surface)",
      boxShadow: "var(--shadow-soft)",
      transition: "left var(--motion-fast) var(--ease-out)"
    }
  })), children);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/marketing/FeatureCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Centered feature card with a radial icon tile, headline and blurb. Lifts on
 * hover. Icon tile is an art placeholder — swap `icon` for a real asset.
 */
function FeatureCard({
  icon = "🌿",
  title,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: "var(--color-surface)",
      border: "1px solid var(--color-line)",
      borderRadius: "var(--radius-modal)",
      padding: "var(--space-6) var(--space-5)",
      textAlign: "center",
      boxShadow: hover ? "var(--shadow-lift)" : "var(--shadow-soft)",
      transform: hover ? "translateY(-4px)" : "none",
      transition: "transform var(--motion-base) var(--ease-out), box-shadow var(--motion-base) var(--ease-out)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "84px",
      height: "84px",
      margin: "0 auto var(--space-4)",
      borderRadius: "var(--radius-card)",
      background: "radial-gradient(circle at 30% 25%, var(--color-brand-soft), var(--color-brand-wash))",
      color: "var(--color-brand)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "var(--text-2xl)"
    }
  }, icon), /*#__PURE__*/React.createElement("h4", {
    style: {
      color: "var(--color-brand)",
      marginBottom: "var(--space-2)",
      fontWeight: "var(--weight-black)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)",
      maxWidth: "30ch",
      margin: "0 auto"
    }
  }, children));
}
Object.assign(__ds_scope, { FeatureCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/FeatureCard.jsx", error: String((e && e.message) || e) }); }

// components/marketing/Hero.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Mint-wash homepage hero. Eyebrow pill, headline with a gold accent phrase,
 * dual CTA, assurance row, and a media frame with a floating badge.
 */
function Hero({
  eyebrow = "🌿 EU wholesale · trade only",
  headline,
  accent,
  headlineTail,
  sub,
  primaryLabel = "Browse 12 live lots",
  onPrimary,
  onSecondary,
  assurances = ["COA on every lot", "EU compliant", "Volume pricing", "48h dispatch"],
  media,
  badge,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: "var(--color-bg-mint)",
      borderRadius: "var(--radius-modal)",
      padding: "var(--space-section) var(--space-gutter)",
      display: "grid",
      gridTemplateColumns: "1.1fr 0.9fr",
      gap: "var(--space-6)",
      alignItems: "center",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      padding: "0.35rem 0.9rem",
      borderRadius: "var(--radius-pill)",
      background: "var(--color-surface)",
      border: "1px solid var(--color-line)",
      color: "var(--color-brand)",
      fontSize: "var(--text-xs)",
      fontWeight: "var(--weight-bold)",
      textTransform: "uppercase",
      letterSpacing: "0.08em"
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--text-display)",
      lineHeight: "var(--leading-tight)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-brand)",
      margin: "var(--space-4) 0",
      letterSpacing: "-0.02em"
    }
  }, headline, " ", accent && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-accent-gold-ink)"
    }
  }, accent), " ", headlineTail), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-md)",
      maxWidth: "46ch",
      marginBottom: "var(--space-5)"
    }
  }, sub), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      marginBottom: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "lg",
    pill: true,
    onClick: onPrimary
  }, primaryLabel), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    circle: true,
    "aria-label": "Jump to catalogue",
    onClick: onSecondary
  }, "\u2197")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-4)",
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)"
    }
  }, assurances.map(a => /*#__PURE__*/React.createElement("span", {
    key: a,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      width: "8px",
      height: "8px",
      borderRadius: "var(--radius-pill)",
      background: "var(--color-brand-strong)"
    }
  }), a)))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: "4 / 3",
      borderRadius: "var(--radius-modal)",
      background: "var(--color-brand-soft)",
      border: "1px solid var(--color-line)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--color-brand)",
      fontWeight: "var(--weight-bold)",
      boxShadow: "var(--shadow-soft)",
      overflow: "hidden"
    }
  }, media || "[ hero image ]"), badge && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      bottom: "-1rem",
      left: "-1rem",
      background: "var(--color-surface)",
      borderRadius: "var(--radius-card)",
      boxShadow: "var(--shadow-lift)",
      padding: "var(--space-3) var(--space-4)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-bold)",
      color: "var(--color-brand)"
    }
  }, badge.title, /*#__PURE__*/React.createElement("small", {
    style: {
      display: "block",
      fontWeight: "var(--weight-regular)",
      color: "var(--color-ink-muted)"
    }
  }, badge.sub))));
}
Object.assign(__ds_scope, { Hero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/Hero.jsx", error: String((e && e.message) || e) }); }

// components/marketing/PromoBanner.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Forest-green promo banner with a gold code pill. First-order / volume offers.
 */
function PromoBanner({
  children,
  code,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-4)",
      background: "var(--color-brand)",
      color: "var(--color-ink-inverse)",
      borderRadius: "var(--radius-card)",
      padding: "var(--space-5) var(--space-6)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", null, children), code && /*#__PURE__*/React.createElement("span", {
    style: {
      background: "var(--color-accent-gold)",
      color: "var(--color-ink)",
      fontWeight: "var(--weight-black)",
      padding: "0.5rem 1.1rem",
      borderRadius: "var(--radius-pill)",
      fontFeatureSettings: "var(--font-tnum)"
    }
  }, code));
}
Object.assign(__ds_scope, { PromoBanner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/PromoBanner.jsx", error: String((e && e.message) || e) }); }

// components/marketing/SectionHead.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Section header: gold kicker, forest headline, muted intro. `center` for the
 * category-grid style; default is left-aligned.
 */
function SectionHead({
  kicker,
  title,
  intro,
  center = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      maxWidth: center ? "52ch" : "60ch",
      margin: center ? "0 auto" : 0,
      textAlign: center ? "center" : "left",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), kicker && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-accent-gold-ink)",
      fontWeight: "var(--weight-black)",
      fontSize: "var(--text-sm)",
      textTransform: "uppercase",
      letterSpacing: "0.1em"
    }
  }, kicker), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--text-2xl)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-brand)",
      lineHeight: "var(--leading-tight)",
      margin: "var(--space-2) 0 var(--space-3)"
    }
  }, title), intro && /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-ink-muted)",
      margin: 0
    }
  }, intro));
}
Object.assign(__ds_scope, { SectionHead });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/SectionHead.jsx", error: String((e && e.message) || e) }); }

// components/marketing/ServiceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Category card for the grow-type grid. Radial icon tile, label, small count.
 * Lifts + brand-soft border on hover.
 */
function ServiceCard({
  icon = "🌿",
  label,
  count,
  href = "#",
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "var(--space-3)",
      padding: "var(--space-5) var(--space-4)",
      textAlign: "center",
      textDecoration: "none",
      background: "var(--color-surface)",
      border: "1px solid " + (hover ? "var(--color-brand-soft)" : "var(--color-line)"),
      borderRadius: "var(--radius-card)",
      boxShadow: hover ? "var(--shadow-lift)" : "none",
      transform: hover ? "translateY(-4px)" : "none",
      transition: "transform var(--motion-base) var(--ease-out), box-shadow var(--motion-base) var(--ease-out), border-color var(--motion-base) var(--ease-out)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: "88px",
      height: "88px",
      borderRadius: "var(--radius-card)",
      background: "radial-gradient(circle at 30% 25%, var(--color-brand-soft), var(--color-brand-wash))",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "var(--text-2xl)"
    }
  }, icon), /*#__PURE__*/React.createElement("b", {
    style: {
      color: "var(--color-ink)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-bold)"
    }
  }, label), count && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-xs)"
    }
  }, count));
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// components/marketing/Testimonial.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Cream testimonial card. Quote plus an avatar cluster and attribution. Warm
 * cream wash sets it apart from white product cards.
 */
function Testimonial({
  quote,
  avatars = [],
  attribution,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: "var(--color-bg-cream)",
      borderRadius: "var(--radius-card)",
      padding: "var(--space-5)",
      maxWidth: "420px",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: "0 0 var(--space-4)",
      fontSize: "var(--text-md)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--color-ink)"
    }
  }, quote), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex"
    }
  }, avatars.map((a, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: "36px",
      height: "36px",
      borderRadius: "var(--radius-pill)",
      background: "var(--color-brand-soft)",
      border: "2px solid var(--color-surface)",
      color: "var(--color-brand)",
      fontSize: "var(--text-xs)",
      fontWeight: "var(--weight-bold)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginLeft: i === 0 ? 0 : "-10px"
    }
  }, a))), /*#__PURE__*/React.createElement("small", {
    style: {
      color: "var(--color-ink-muted)"
    }
  }, attribution)));
}
Object.assign(__ds_scope, { Testimonial });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/Testimonial.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Footer.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Forest-green footer band. Brand blurb + link columns + legal strip. This is
 * the only large green fill in the system (light theme otherwise). Gold column
 * headings, pale-green links.
 */
function Footer({
  brand = "Good Vibes",
  blurb = "EU wholesale CBD flower, priced per kilo. Trade-only, quote-based, shipped with documents.",
  columns = [],
  legal = ["© 2026 Good Vibes. Trade buyers only · 18+.", "Wholesale prices excl. VAT. No consumer sales."],
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("footer", _extends({
    style: {
      background: "var(--color-brand)",
      color: "var(--color-ink-inverse)",
      borderRadius: "var(--radius-modal)",
      padding: "var(--space-7) var(--space-6) var(--space-5)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr repeat(3, 1fr)",
      gap: "var(--space-6)",
      marginBottom: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: "38px",
      height: "38px",
      borderRadius: "var(--radius-btn)",
      background: "var(--color-surface)",
      color: "var(--color-brand)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "var(--weight-black)",
      fontSize: "var(--text-md)"
    }
  }, "GV"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: "var(--weight-black)",
      fontSize: "var(--text-md)",
      color: "var(--color-ink-inverse)"
    }
  }, brand)), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--green-200)",
      fontSize: "var(--text-sm)",
      marginTop: "var(--space-3)",
      maxWidth: "34ch"
    }
  }, blurb)), columns.map(col => /*#__PURE__*/React.createElement("div", {
    key: col.title
  }, /*#__PURE__*/React.createElement("h5", {
    style: {
      fontSize: "var(--text-xs)",
      textTransform: "uppercase",
      letterSpacing: "0.1em",
      color: "var(--gold-300)",
      marginBottom: "var(--space-3)"
    }
  }, col.title), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)"
    }
  }, col.links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--green-100)",
      textDecoration: "none",
      fontSize: "var(--text-sm)"
    }
  }, l))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--green-600)",
      paddingTop: "var(--space-4)",
      fontSize: "var(--text-xs)",
      color: "var(--green-200)",
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-4)",
      justifyContent: "space-between"
    }
  }, legal.map(l => /*#__PURE__*/React.createElement("span", {
    key: l
  }, l))));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Footer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Header.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Sticky storefront header: placeholder GV logo tile + wordmark, nav links,
 * and the quote button with gold count badge. White surface, soft shadow.
 */
function Header({
  brand = "Good Vibes",
  links = ["Catalogue", "How it works", "Compliance", "Contact"],
  quoteCount = null,
  onQuote,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      position: "sticky",
      top: 0,
      zIndex: "var(--z-header)",
      background: "var(--color-surface)",
      borderBottom: "1px solid var(--color-line)",
      boxShadow: "var(--shadow-soft)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-4)",
      padding: "var(--space-3) var(--space-gutter)"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: "38px",
      height: "38px",
      borderRadius: "var(--radius-btn)",
      background: "var(--color-brand)",
      color: "var(--color-ink-inverse)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "var(--weight-black)",
      fontSize: "var(--text-md)"
    }
  }, "GV"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: "var(--weight-black)",
      fontSize: "var(--text-md)",
      color: "var(--color-brand)",
      letterSpacing: "-0.01em"
    }
  }, brand)), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: "var(--space-5)"
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      color: "var(--color-ink-muted)",
      textDecoration: "none",
      fontWeight: "var(--weight-semibold)",
      fontSize: "var(--text-sm)"
    }
  }, l))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    quoteCount: quoteCount,
    onClick: onQuote
  }, "Your quote")));
}
Object.assign(__ds_scope, { Header });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Header.jsx", error: String((e && e.message) || e) }); }

// components/navigation/WhatsAppFloat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Floating WhatsApp action — the quote hand-off entry point. Fixed
 * bottom-right in product (z-float). Springs on hover.
 */
function WhatsAppFloat({
  label = "Chat on WhatsApp",
  fixed = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: "3.5rem",
      height: "3.5rem",
      borderRadius: "var(--radius-pill)",
      border: 0,
      background: hover ? "var(--color-whatsapp-hover)" : "var(--color-whatsapp)",
      color: "var(--color-ink-inverse)",
      fontSize: "var(--text-lg)",
      boxShadow: "var(--shadow-lift)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transform: hover ? "scale(1.08)" : "none",
      transition: "transform var(--motion-fast) var(--ease-spring), background var(--motion-fast) var(--ease-out)",
      ...(fixed ? {
        position: "fixed",
        bottom: "var(--space-5)",
        right: "var(--space-5)",
        zIndex: "var(--z-float)"
      } : null),
      ...style
    }
  }, rest), "\u2706");
}
Object.assign(__ds_scope, { WhatsAppFloat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/WhatsAppFloat.jsx", error: String((e && e.message) || e) }); }

// components/overlay/AgeGate.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * 18+ trade age gate. Blocks entry until the buyer confirms they're a business
 * buyer aged 18+. Centered card on the light canvas.
 */
function AgeGate({
  brand = "Good Vibes",
  title = "Trade buyers only",
  body = "This catalogue is reserved for registered business buyers aged 18 or over. Prices are wholesale, per kilo, excl. VAT.",
  confirmLabel = "I'm 18+ and buying for a business",
  leaveLabel = "Leave the site",
  onConfirm,
  onLeave,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      maxWidth: "440px",
      background: "var(--color-surface)",
      borderRadius: "var(--radius-modal)",
      boxShadow: "var(--shadow-lift)",
      padding: "var(--space-6)",
      textAlign: "center",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: "38px",
      height: "38px",
      borderRadius: "var(--radius-btn)",
      background: "var(--color-brand)",
      color: "var(--color-ink-inverse)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "var(--weight-black)",
      fontSize: "var(--text-md)",
      margin: "0 auto var(--space-4)"
    }
  }, "GV"), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 var(--space-2)",
      fontSize: "var(--text-xl)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-brand)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)",
      marginBottom: "var(--space-5)"
    }
  }, body), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "lg",
    onClick: onConfirm
  }, confirmLabel), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "quiet",
    onClick: onLeave
  }, leaveLabel)));
}
Object.assign(__ds_scope, { AgeGate });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/AgeGate.jsx", error: String((e && e.message) || e) }); }

// components/overlay/LegalDialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Legal notice dialog — compliance copy (EU hemp regs, per-batch COAs, no
 * consumer offer). No therapeutic or health claims.
 */
function LegalDialog({
  title = "Legal notice",
  paragraphs = ["Good Vibes supplies CBD flower to registered businesses within the EU. All products comply with applicable EU regulations on hemp-derived goods.", "Certificates of analysis are provided per batch. Nothing on this site constitutes an offer to consumers."],
  closeLabel = "Close",
  onClose,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      maxWidth: "560px",
      background: "var(--color-surface)",
      borderRadius: "var(--radius-modal)",
      boxShadow: "var(--shadow-lift)",
      padding: "var(--space-6)",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 var(--space-3)",
      color: "var(--color-brand)",
      fontWeight: "var(--weight-black)"
    }
  }, title), paragraphs.map((p, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)",
      marginBottom: "var(--space-3)"
    }
  }, p)), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    onClick: onClose
  }, closeLabel));
}
Object.assign(__ds_scope, { LegalDialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/LegalDialog.jsx", error: String((e && e.message) || e) }); }

// components/overlay/ProductModal.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Product detail modal. Split media / body, attribute chips, from-price, the
 * per-kg tier table, a quantity stepper and an add-to-quote CTA with live line
 * subtotal. No card checkout — everything funnels to the quote.
 */
function ProductModal({
  name,
  fromPrice,
  attrs = [],
  description,
  tiers = [],
  activeTierIndex = 0,
  qty = 5,
  unit = "kg",
  lineSubtotal,
  media,
  onDecrease,
  onIncrease,
  onAdd,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      maxWidth: "860px",
      background: "var(--color-surface)",
      borderRadius: "var(--radius-modal)",
      boxShadow: "var(--shadow-lift)",
      overflow: "hidden",
      display: "grid",
      gridTemplateColumns: "1fr 1.2fr",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--color-brand-soft)",
      minHeight: "320px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--color-brand)",
      fontWeight: "var(--weight-bold)",
      overflow: "hidden"
    }
  }, media || "[ lot media ]"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-6)"
    }
  }, attrs.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-2)",
      marginBottom: "var(--space-4)"
    }
  }, attrs.map((a, i) => /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    key: i,
    tone: "attr"
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      color: "var(--color-ink-muted)",
      fontWeight: "var(--weight-semibold)"
    }
  }, a.label), " ", a.value))), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--text-xl)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-brand)"
    }
  }, name), fromPrice && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFeatureSettings: "var(--font-tnum)",
      fontSize: "var(--text-lg)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-ink)",
      margin: "var(--space-2) 0"
    }
  }, "from ", fromPrice, " ", /*#__PURE__*/React.createElement("small", {
    style: {
      color: "var(--color-ink-muted)",
      fontWeight: "var(--weight-semibold)",
      fontSize: "var(--text-sm)"
    }
  }, "/ kg \xB7 excl. VAT")), description && /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)",
      marginBottom: "var(--space-4)"
    }
  }, description), /*#__PURE__*/React.createElement(__ds_scope.TierTable, {
    tiers: tiers,
    activeIndex: activeTierIndex,
    style: {
      marginBottom: "var(--space-4)"
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Stepper, {
    value: qty,
    unit: unit,
    min: 1,
    onDecrease: onDecrease,
    onIncrease: onIncrease
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      marginTop: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "lg",
    onClick: onAdd
  }, "Add to quote"), lineSubtotal && /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      fontFeatureSettings: "var(--font-tnum)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-brand)",
      textAlign: "right"
    }
  }, lineSubtotal, /*#__PURE__*/React.createElement("small", {
    style: {
      display: "block",
      fontWeight: "var(--weight-regular)",
      color: "var(--color-ink-muted)"
    }
  }, "line subtotal")))));
}
Object.assign(__ds_scope, { ProductModal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/ProductModal.jsx", error: String((e && e.message) || e) }); }

// components/overlay/QuoteDrawer.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Quote drawer — the cart analogue. Line items with per-kg maths, estimated
 * total, and a WhatsApp hand-off (no card checkout). Empty state included.
 */
function QuoteDrawer({
  items = [],
  total,
  onClose,
  onChangeQty,
  onRemove,
  onSend,
  onBrowse,
  style,
  ...rest
}) {
  const empty = items.length === 0;
  return /*#__PURE__*/React.createElement("aside", _extends({
    style: {
      width: "380px",
      background: "var(--color-surface)",
      borderRadius: "var(--radius-modal)",
      boxShadow: "var(--shadow-lift)",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "var(--space-4) var(--space-5)",
      borderBottom: "1px solid var(--color-line)"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--text-md)",
      fontWeight: "var(--weight-black)",
      color: "var(--color-brand)"
    }
  }, "Your quote", empty ? "" : ` · ${items.length} lot${items.length > 1 ? "s" : ""}`), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      border: 0,
      background: "none",
      color: "var(--color-ink-faint)",
      fontSize: "var(--text-md)",
      cursor: "pointer"
    }
  }, "\u2715")), empty ? /*#__PURE__*/React.createElement(__ds_scope.EmptyState, {
    glyph: "\uD83C\uDF3F",
    title: "Your quote is empty",
    action: /*#__PURE__*/React.createElement(__ds_scope.Button, {
      variant: "secondary",
      onClick: onBrowse
    }, "Browse the catalogue")
  }, "Add lots in kilos and we'll price the whole quote over WhatsApp.") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-4) var(--space-5)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)"
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "52px",
      height: "52px",
      borderRadius: "var(--radius-btn)",
      background: "var(--color-brand-soft)",
      flex: "none"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      display: "block",
      fontSize: "var(--text-sm)"
    }
  }, it.name), /*#__PURE__*/React.createElement("small", {
    style: {
      color: "var(--color-ink-muted)",
      fontFeatureSettings: "var(--font-tnum)"
    }
  }, it.qty, " kg \xD7 ", it.unitPrice, "/kg = ", it.lineTotal)), /*#__PURE__*/React.createElement(__ds_scope.Stepper, {
    value: it.qty,
    min: 1,
    onDecrease: () => onChangeQty && onChangeQty(i, -1),
    onIncrease: () => onChangeQty && onChangeQty(i, 1)
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => onRemove && onRemove(i),
    "aria-label": "Remove",
    style: {
      border: 0,
      background: "none",
      color: "var(--color-ink-faint)",
      cursor: "pointer"
    }
  }, "\u2715"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      paddingTop: "var(--space-3)",
      borderTop: "1px solid var(--color-line)",
      fontWeight: "var(--weight-black)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "Estimated total"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFeatureSettings: "var(--font-tnum)",
      fontSize: "var(--text-lg)",
      color: "var(--color-brand)"
    }
  }, total))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-4) var(--space-5) var(--space-5)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "whatsapp",
    size: "lg",
    onClick: onSend
  }, "Send quote on WhatsApp"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-xs)",
      color: "var(--color-ink-faint)"
    }
  }, "No card checkout. Our team confirms availability, volume pricing and shipping over WhatsApp."))));
}
Object.assign(__ds_scope, { QuoteDrawer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/QuoteDrawer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/storefront/Storefront.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* global React */
const {
  useState
} = React;
const NS = window.B2BCBDOO_533669;
const {
  Header,
  Footer,
  WhatsAppFloat,
  Hero,
  SectionHead,
  ProductCard,
  ServiceCard,
  FeatureCard,
  PromoBanner,
  Testimonial,
  Chip,
  Switch,
  SearchInput,
  ProductModal,
  QuoteDrawer,
  AgeGate,
  Badge,
  Alert
} = NS;
const LOTS = [{
  name: "Harlequin №7",
  tagline: "Balanced, citrus-forward greenhouse",
  category: "Greenhouse",
  stock: "in",
  stockLabel: "In stock",
  price: "€380",
  wasPrice: "€420",
  offer: "save 10%",
  tierHint: "at 10 kg + · from €355/kg at 25 kg",
  unit: 380
}, {
  name: "Gorilla Glue CBD",
  tagline: "Dense, resinous top-shelf indoor",
  category: "Indoor",
  stock: "low",
  stockLabel: "Low — 6 kg left",
  price: "€540",
  wasPrice: "€610",
  offer: "save 11%",
  tierHint: "at 5 kg + · premium indoor",
  unit: 540
}, {
  name: "Lemon Haze GH",
  tagline: "Bright, zesty sun-grown",
  category: "Outdoor",
  stock: "in",
  stockLabel: "In stock",
  price: "€310",
  wasPrice: "€340",
  offer: "save 9%",
  tierHint: "at 10 kg + · best value per kilo",
  unit: 310
}, {
  name: "Amnesia CBD",
  tagline: "Clearance lot — moving fast",
  category: "Greenhouse",
  stock: "sale",
  stockLabel: "Sale · last 8 kg",
  price: "€260",
  wasPrice: "€330",
  offer: "save 21%",
  tierHint: "while stocks last",
  unit: 260
}];
const TIERS = [{
  qty: "1–4 kg",
  price: "€420",
  save: "—"
}, {
  qty: "5–9 kg",
  price: "€399",
  save: "save 5%"
}, {
  qty: "10–24 kg",
  price: "€380",
  save: "save 10%"
}, {
  qty: "25 kg +",
  price: "€355",
  save: "save 15%"
}];
const CATS = ["All", "Greenhouse", "Indoor", "Outdoor"];
const euro = n => "€" + n.toLocaleString("en-US");
function Storefront() {
  const [entered, setEntered] = useState(false);
  const [filter, setFilter] = useState("All");
  const [inStock, setInStock] = useState(false);
  const [modalLot, setModalLot] = useState(null);
  const [modalQty, setModalQty] = useState(5);
  const [drawer, setDrawer] = useState(false);
  const [items, setItems] = useState([]);
  const [sent, setSent] = useState(false);
  const shown = LOTS.filter(l => (filter === "All" || l.category === filter) && (!inStock || l.stock !== "sale"));
  const addLine = (lot, qty) => {
    setItems(prev => {
      const i = prev.findIndex(p => p.name === lot.name);
      if (i >= 0) {
        const c = [...prev];
        c[i] = {
          ...c[i],
          qty: c[i].qty + qty
        };
        return c;
      }
      return [...prev, {
        name: lot.name,
        qty,
        unit: lot.unit
      }];
    });
  };
  const total = items.reduce((s, it) => s + it.qty * it.unit, 0);
  const drawerItems = items.map(it => ({
    name: it.name,
    qty: it.qty,
    unitPrice: euro(it.unit),
    lineTotal: euro(it.qty * it.unit)
  }));
  const openLot = lot => {
    setModalLot(lot);
    setModalQty(5);
  };
  const changeQty = (idx, delta) => setItems(prev => prev.map((it, i) => i === idx ? {
    ...it,
    qty: Math.max(1, it.qty + delta)
  } : it));
  const activeTier = modalQty >= 25 ? 3 : modalQty >= 10 ? 2 : modalQty >= 5 ? 1 : 0;
  if (!entered) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "var(--color-bg-mint)",
        padding: "var(--space-6)"
      }
    }, /*#__PURE__*/React.createElement(AgeGate, {
      onConfirm: () => setEntered(true),
      onLeave: () => setEntered(false)
    }));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--color-bg)",
      minHeight: "100vh"
    }
  }, /*#__PURE__*/React.createElement(Header, {
    quoteCount: items.length || null,
    onQuote: () => setDrawer(true)
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-6) var(--space-gutter) var(--space-8)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement(Hero, {
    headline: "Premium CBD flower,",
    accent: "priced per kilo,",
    headlineTail: "ready to ship.",
    sub: "Browse live lots, build your quote in kilos, and get volume pricing straight over WhatsApp. Every lot ships with its COA.",
    primaryLabel: "Browse 12 live lots",
    onPrimary: () => document.getElementById("catalogue").scrollIntoView({
      behavior: "smooth"
    }),
    badge: {
      title: "12 lots live",
      sub: "updated this morning"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(FeatureCard, {
    icon: "\uD83C\uDF3F",
    title: "COA on every lot"
  }, "Each batch ships with its certificate of analysis."), /*#__PURE__*/React.createElement(FeatureCard, {
    icon: "\u2696\uFE0F",
    title: "Priced per kilo"
  }, "Volume tiers unlock better per-kg pricing as your quote grows."), /*#__PURE__*/React.createElement(FeatureCard, {
    icon: "\uD83D\uDE9A",
    title: "48h dispatch"
  }, "Quotes confirmed and shipped fast, with documents.")), /*#__PURE__*/React.createElement("section", {
    id: "catalogue",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    kicker: "The catalogue",
    title: "This week's lots, straight from the farm",
    intro: "Greenhouse and indoor CBD flower, batch-tested and photographed as-is. Prices per kilo \u2014 tiers unlock as your quote grows."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: "var(--space-3)",
      background: "var(--color-surface)",
      border: "1px solid var(--color-line)",
      borderRadius: "var(--radius-card)",
      padding: "var(--space-3) var(--space-4)"
    }
  }, CATS.map(c => /*#__PURE__*/React.createElement(Chip, {
    key: c,
    selected: filter === c,
    count: c === "All" ? LOTS.length : LOTS.filter(l => l.category === c).length,
    onClick: () => setFilter(c)
  }, c)), /*#__PURE__*/React.createElement(Switch, {
    on: inStock,
    onChange: () => setInStock(!inStock)
  }, "Hide sale lots"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto"
    }
  }, /*#__PURE__*/React.createElement(SearchInput, null))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "var(--space-5)"
    }
  }, shown.map(lot => /*#__PURE__*/React.createElement(ProductCard, _extends({
    key: lot.name
  }, lot, {
    onDetails: () => openLot(lot),
    onAdd: () => {
      addLine(lot, 5);
      setDrawer(true);
    }
  }))))), /*#__PURE__*/React.createElement("section", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    center: true,
    kicker: "Sorted your way",
    title: "A catalogue of botanicals, sorted your way",
    intro: "Choose from live wholesale lots across every grow type \u2014 each batch tested and photographed."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(ServiceCard, {
    icon: "\uD83C\uDF3F",
    label: "Greenhouse",
    count: "5 lots live"
  }), /*#__PURE__*/React.createElement(ServiceCard, {
    icon: "\uD83D\uDCA1",
    label: "Indoor",
    count: "4 lots live"
  }), /*#__PURE__*/React.createElement(ServiceCard, {
    icon: "\u2600\uFE0F",
    label: "Outdoor",
    count: "2 lots live"
  }), /*#__PURE__*/React.createElement(ServiceCard, {
    icon: "\u2702\uFE0F",
    label: "Trim",
    count: "Bulk only"
  }))), /*#__PURE__*/React.createElement(PromoBanner, {
    code: "GOODSTART5"
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      fontSize: "var(--text-lg)"
    }
  }, "First wholesale order? ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-accent-gold)"
    }
  }, "Save 5%"), " on 10 kg+"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", null, "Mention the code when our team confirms your quote.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-5)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Testimonial, {
    quote: "Consistent quality across reorders and the COA is always ready before the truck is. Our shelves are never empty.",
    avatars: ["MB", "JR", "+3"],
    attribution: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, "Marc B."), " \u2014 CBD shop chain, Lyon")
  }), /*#__PURE__*/React.createElement(Alert, null, "Lot GH-0724 sells out fast \u2014 quotes are held for 24 hours only."))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-gutter) var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(Footer, {
    columns: [{
      title: "Catalogue",
      links: ["Greenhouse", "Indoor", "Outdoor", "All lots"]
    }, {
      title: "Company",
      links: ["How it works", "Compliance", "Reviews", "Contact"]
    }, {
      title: "Legal",
      links: ["Terms of sale", "Privacy", "Legal notice"]
    }]
  })), /*#__PURE__*/React.createElement(WhatsAppFloat, {
    fixed: true,
    onClick: () => setDrawer(true)
  }), modalLot && /*#__PURE__*/React.createElement("div", {
    onClick: () => setModalLot(null),
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(20,35,27,0.45)",
      zIndex: "var(--z-modal)",
      display: "grid",
      placeItems: "center",
      padding: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement(ProductModal, {
    name: `${modalLot.name} — ${modalLot.category}`,
    fromPrice: modalLot.price,
    attrs: [{
      label: "Colour",
      value: "deep green"
    }, {
      label: "Smell",
      value: "citrus & pine"
    }, {
      label: "Size",
      value: "medium-dense"
    }],
    description: "Batch GH-0724. Slow-dried, hand-trimmed flower. COA available for download on every order.",
    tiers: TIERS,
    activeTierIndex: activeTier,
    qty: modalQty,
    lineSubtotal: euro(modalQty * modalLot.unit),
    onDecrease: () => setModalQty(q => Math.max(1, q - 1)),
    onIncrease: () => setModalQty(q => q + 1),
    onAdd: () => {
      addLine(modalLot, modalQty);
      setModalLot(null);
      setDrawer(true);
    }
  }))), drawer && /*#__PURE__*/React.createElement("div", {
    onClick: () => setDrawer(false),
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(20,35,27,0.45)",
      zIndex: "var(--z-drawer)",
      display: "flex",
      justifyContent: "flex-end",
      padding: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      height: "100%",
      display: "flex"
    }
  }, sent ? /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 380,
      background: "var(--color-surface)",
      borderRadius: "var(--radius-modal)",
      boxShadow: "var(--shadow-lift)",
      padding: "var(--space-6)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      alignItems: "center",
      textAlign: "center",
      alignSelf: "center",
      fontFamily: "var(--font-sans)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: "var(--radius-pill)",
      background: "var(--color-brand-wash)",
      display: "grid",
      placeItems: "center",
      fontSize: "var(--text-2xl)"
    }
  }, "\uD83C\uDF3F"), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      color: "var(--color-brand)",
      fontWeight: "var(--weight-black)"
    }
  }, "Quote sent to WhatsApp"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: "var(--color-ink-muted)",
      fontSize: "var(--text-sm)"
    }
  }, "Our team will confirm availability, volume pricing and shipping shortly. No card needed."), /*#__PURE__*/React.createElement(Badge, {
    tone: "stock-in"
  }, "Estimated ", euro(total)), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setSent(false);
      setItems([]);
      setDrawer(false);
    },
    style: {
      marginTop: "var(--space-2)",
      border: 0,
      background: "none",
      color: "var(--color-ink-muted)",
      cursor: "pointer",
      fontFamily: "var(--font-sans)"
    }
  }, "Start a new quote")) : /*#__PURE__*/React.createElement(QuoteDrawer, {
    items: drawerItems,
    total: euro(total),
    onClose: () => setDrawer(false),
    onChangeQty: changeQty,
    onRemove: i => setItems(prev => prev.filter((_, x) => x !== i)),
    onSend: () => items.length && setSent(true),
    onBrowse: () => setDrawer(false)
  }))));
}
window.Storefront = Storefront;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/storefront/Storefront.jsx", error: String((e && e.message) || e) }); }

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.TierTable = __ds_scope.TierTable;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.SearchInput = __ds_scope.SearchInput;

__ds_ns.Stepper = __ds_scope.Stepper;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.FeatureCard = __ds_scope.FeatureCard;

__ds_ns.Hero = __ds_scope.Hero;

__ds_ns.PromoBanner = __ds_scope.PromoBanner;

__ds_ns.SectionHead = __ds_scope.SectionHead;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.Testimonial = __ds_scope.Testimonial;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.Header = __ds_scope.Header;

__ds_ns.WhatsAppFloat = __ds_scope.WhatsAppFloat;

__ds_ns.AgeGate = __ds_scope.AgeGate;

__ds_ns.LegalDialog = __ds_scope.LegalDialog;

__ds_ns.ProductModal = __ds_scope.ProductModal;

__ds_ns.QuoteDrawer = __ds_scope.QuoteDrawer;

})();
