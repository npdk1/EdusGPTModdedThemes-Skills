export function MenuGlyph({ expanded }: { expanded: boolean }) {
  return (
    <span className="menu-glyph" data-expanded={expanded} aria-hidden="true">
      <span /><span /><span />
    </span>
  );
}
