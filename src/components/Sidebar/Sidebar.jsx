import React, { useState } from 'react';
import { styled } from 'styled-components';
import { white, grey, black } from '../../colors';
import getPalette from '../../tokens/getPalette';
import { DarkModeScope, useDarkMode } from '../ThemeProvider/darkMode';
import NavItem from './components/NavItem';
import BottomNav from './components/BottomNav';
import Badge from './components/Badge';
import { HamburgerIcon, SwitchIcon } from './components/icons';

// ─── Styled components ────────────────────────────────────────────────────────

const Root = styled.nav`
  ${({ $scope }) => $scope}
  display: flex;
  flex-direction: column;
  width: ${({ $collapsed }) => ($collapsed ? '7.5rem' : '28.5rem')};
  min-height: 100vh;
  background: ${({ $bg }) => $bg};
  border-right: 1px solid ${({ $border }) => $border};
  transition: width 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  box-sizing: border-box;
  overflow: hidden;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: ${({ $collapsed }) => ($collapsed ? '1.875rem 0' : '1.875rem 1.5rem')};
  justify-content: ${({ $collapsed }) => ($collapsed ? 'center' : 'flex-start')};
  border-bottom: 1px solid ${({ $divider }) => $divider};
  min-height: 6.75rem;
  box-sizing: border-box;
`;

const LogoWrapper = styled.div`
  flex-shrink: 0;
  width: 3.375rem;
  height: 3.375rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StoreInfo = styled.div`
  flex: 1;
  overflow: hidden;
`;

const StoreName = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${({ $color }) => $color};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const StoreUrl = styled.div`
  font-size: 1.25rem;
  color: ${({ $color }) => $color};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const IconButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ $color }) => $color};
  padding: 0.125rem;
  flex-shrink: 0;
  ${({ $marginRight }) => $marginRight && `margin-right: ${$marginRight}rem;`}
`;

const SwitchStoreRow = styled.div`
  padding: 0.9375rem 1.5rem;
  border-bottom: 1px solid ${({ $divider }) => $divider};
`;

const SwitchButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.375rem;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ $color }) => $color};
  font-size: 1.3125rem;
  font-weight: 500;
  padding: 0.375rem 0;
`;

const NavList = styled.ul`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 1.5rem 1.125rem;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  list-style: none;
  margin: 0;
`;

// ─── Colors ───────────────────────────────────────────────────────────────────

const getColors = (isDark, palette) => {
  const neutral = {
    bg: isDark ? black.m800 : white,
    border: isDark ? black.m700 : grey.m200,
    text: isDark ? grey.m100 : grey.m800,
    subText: grey.m500,
    activeBg: isDark ? grey.m700 : grey.m100,
    activeText: isDark ? white : grey.m900,
    activeIcon: isDark ? white : grey.m900,
    hoverBg: isDark ? black.m700 : grey.m50,
    divider: isDark ? black.m700 : grey.m200,
    badgeBg: isDark ? grey.m600 : grey.m900,
    badgeText: white,
  };
  if (!palette) return neutral;

  // Text stays neutral so it is readable with every palette, including yellow and lime.
  // Light mode icons do too: they are all that is left when the sidebar is collapsed.
  const accent = isDark
    ? { activeBg: grey.m800, activeIcon: palette.m200 }
    : {
        border: palette.m100,
        divider: palette.m100,
        activeBg: palette.m100,
        hoverBg: palette.m50,
      };
  return { ...neutral, ...accent, badgeBg: palette.m200, badgeText: grey.m900 };
};

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Sidebar
 *
 * Props:
 *   logo             – ReactNode    — logo icon/image shown at top
 *   storeName        – string       — primary store name
 *   storeUrl         – string       — store URL shown below name
 *   onSwitchStore    – () => void   — called when "Switch stores" is clicked
 *   navItems         – NavItem[]    — main navigation items
 *   activeId         – string       — id of the currently active item
 *   onNavChange      – (id) => void
 *   bottomItems      – BottomItem[] — icon-only items pinned to the bottom
 *   collapsed        – boolean      — icon-only collapsed mode
 *   onCollapseToggle – () => void
 *   hoverExpand      – boolean      — stays collapsed, expands on hover
 *   showStoreInfo    – boolean      — shows full store header; default shows large hamburger + logo only
 *   theme            – string | object — palette name or object for the accent; neutral when omitted
 *   isDark           – boolean      — dark colors; follows the ThemeProvider when omitted
 *
 * NavItem:  { id, label, icon, badge?, children?: { id, label, badge? }[], onAdd? }
 * BottomItem: { id, icon, onClick? }
 */
const Sidebar = ({
  logo,
  storeName = 'Untitled UI',
  storeUrl = 'store.untitleui.com',
  onSwitchStore,
  navItems = [],
  activeId,
  onNavChange,
  bottomItems = [],
  collapsed = false,
  onCollapseToggle,
  hoverExpand = false,
  showStoreInfo = false,
  theme,
  isDark: isDarkProp,
  ...rest
}) => {
  const [expandedIds, setExpandedIds] = useState({});
  const [hoveredId, setHoveredId] = useState(null);
  const [isHoverExpanded, setIsHoverExpanded] = useState(false);

  const effectiveCollapsed = hoverExpand ? !isHoverExpanded : collapsed;
  // `theme` used to hold the mode, so 'light' and 'dark' are still accepted there.
  const themeIsDark = { light: false, dark: true }[theme];
  const { isDark, scope } = useDarkMode(isDarkProp ?? themeIsDark);

  const c = getColors(isDark, getPalette(theme));

  const handleRootMouseEnter = () => setIsHoverExpanded(true);
  const handleRootMouseLeave = () => setIsHoverExpanded(false);
  const handleClearHover = () => setHoveredId(null);

  const handleNavClick = (id) => {
    if (onNavChange) onNavChange(id);
    if (hoverExpand) setIsHoverExpanded(false);
  };

  const isActive = (id) => activeId === id;

  const toggleExpand = (id, e) => {
    e.stopPropagation();
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <DarkModeScope value={isDark}>
      <Root
        $scope={scope}
        aria-label='Sidebar navigation'
        $collapsed={effectiveCollapsed}
        $bg={c.bg}
        $border={c.border}
        onMouseEnter={hoverExpand ? handleRootMouseEnter : undefined}
        onMouseLeave={hoverExpand ? handleRootMouseLeave : undefined}
        {...rest}
      >
        {/* Header */}
        <Header $collapsed={effectiveCollapsed} $divider={c.divider}>
          {showStoreInfo ? (
            <>
              {logo && <LogoWrapper>{logo}</LogoWrapper>}
              {!effectiveCollapsed && (
                <StoreInfo>
                  <StoreName $color={c.text}>{storeName}</StoreName>
                  <StoreUrl $color={c.subText}>{storeUrl}</StoreUrl>
                </StoreInfo>
              )}
              {onCollapseToggle && (
                <IconButton
                  onClick={onCollapseToggle}
                  $color={c.subText}
                  aria-label={effectiveCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                  aria-expanded={!effectiveCollapsed}
                >
                  <HamburgerIcon />
                </IconButton>
              )}
            </>
          ) : (
            <>
              {onCollapseToggle && (
                <IconButton
                  onClick={onCollapseToggle}
                  $color={c.subText}
                  $marginRight={0.25}
                  aria-label={effectiveCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                  aria-expanded={!effectiveCollapsed}
                >
                  <HamburgerIcon size={20} />
                </IconButton>
              )}
              {logo && (!effectiveCollapsed || hoverExpand) && (
                <LogoWrapper aria-label={storeName || undefined}>{logo}</LogoWrapper>
              )}
              {!effectiveCollapsed && storeName && (
                <StoreName $color={c.text}>{storeName}</StoreName>
              )}
            </>
          )}
        </Header>

        {/* Switch stores */}
        {!effectiveCollapsed && onSwitchStore && (
          <SwitchStoreRow $divider={c.divider}>
            <SwitchButton onClick={onSwitchStore} $color={c.subText}>
              <SwitchIcon />
              Switch stores
            </SwitchButton>
          </SwitchStoreRow>
        )}

        {/* Nav items */}
        <NavList>
          {navItems.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              collapsed={effectiveCollapsed}
              isActive={isActive}
              isHovered={hoveredId === item.id}
              isExpanded={!!expandedIds[item.id]}
              hoveredId={hoveredId}
              colors={c}
              onNavClick={handleNavClick}
              onHover={setHoveredId}
              onClearHover={handleClearHover}
              onToggleExpand={toggleExpand}
            />
          ))}
        </NavList>

        {/* Bottom items */}
        <BottomNav
          items={bottomItems}
          collapsed={effectiveCollapsed}
          isActive={isActive}
          hoveredId={hoveredId}
          colors={c}
          onHover={setHoveredId}
          onClearHover={handleClearHover}
        />
      </Root>
    </DarkModeScope>
  );
};

export default Sidebar;
