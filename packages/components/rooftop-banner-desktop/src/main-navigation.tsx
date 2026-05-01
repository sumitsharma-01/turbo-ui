import React, { useState, useRef } from "react";
import type { MainNavigationProps, SearchItem } from "./types";
import { ChipButton } from "@cspl/chip-button";
import IconButton from "@cspl/icon-button";
import { cn } from "@/utils/cn";
import {
  mainNavigationContainerVariants,
  mainNavigationVariants,
  accountButtonVariants,
  accountAvatarVariants,
  accountIconVariants,
  callButtonVariants,
} from "./main-navigation.styles";
import SearchInput from "@cspl/search-input";
import { SearchDropdown } from "./search-dropdown";
import { MegaMenu } from "./mega-menu";
import { ActivityPanel } from "./activity-panel";
import { Popover } from "@cspl/popover";
import { Modes } from "@/utils/mode";
import { Actions } from "@/utils/action";

export const MainNavigation: React.FC<
  MainNavigationProps & { theme: typeof Modes.Dark | typeof Modes.Light }
> = ({
  logo,
  logoRedirection,
  showSearch = true,
  showLogin = true,
  searchPlaceholder = "Search",
  activity,
  activityPanel,
  isLoggedIn = false,
  loginRedirection,
  userName,
  accountRedirection,
  accountPopoverData,
  searchSections = [],
  theme,
  call,
  hotLinks = [],
  actions,
}) => {
  const [searchValue, setSearchValue] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isActivityPanelOpen, setIsActivityPanelOpen] = useState(false);
  const [hasInteractedWithActivity, setHasInteractedWithActivity] =
    useState(false);
  const [isAccountPopoverOpen, setIsAccountPopoverOpen] = useState(false);
  const [isCallPopupOpen, setIsCallPopupOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const activityButtonRef = useRef<HTMLDivElement>(null);
  const accountButtonRef = useRef<HTMLDivElement>(null);
  const callButtonRef = useRef<HTMLDivElement>(null);

  // State for mega menu when hotLinks are displayed
  const [activeMegaMenuIndex, setActiveMegaMenuIndex] = useState<number | null>(
    null,
  );
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);

  // Check if activity panel is open (preview or expanded)
  // Only auto-open on initial render if there are items (for preview mode)
  const hasItems = !!(activityPanel?.items && activityPanel.items.length > 0);
  const isActivityPanelOpenState = hasInteractedWithActivity
    ? isActivityPanelOpen
    : hasItems;

  // Report activity panel state to parent
  React.useEffect(() => {
    if (activityPanel) {
      actions?.onActivityPanelStateChange?.(isActivityPanelOpenState);
    } else {
      actions?.onActivityPanelStateChange?.(false);
    }
  }, [isActivityPanelOpenState, activityPanel, actions]);

  const handleLinkMouseEnter = (idx: number, hasMegaMenu: boolean) => {
    // Don't open mega menu if activity panel is open
    if (isActivityPanelOpenState && activityPanel) {
      return;
    }

    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    if (hasMegaMenu) {
      setActiveMegaMenuIndex(idx);
    } else {
      setActiveMegaMenuIndex(null);
    }
  };

  const handleLinkMouseLeave = () => {
    const timeout = setTimeout(() => {
      setActiveMegaMenuIndex(null);
    }, 200);
    setHoverTimeout(timeout);
  };

  const handleMegaMenuMouseEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
  };

  const handleMegaMenuMouseLeave = () => {
    setActiveMegaMenuIndex(null);
  };

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    actions?.onSearchChange?.(value);
  };

  const handleSearchClear = () => {
    setSearchValue("");
    actions?.onSearchChange?.("");
  };

  const handleSearchFocus = () => {
    setIsDropdownOpen(true);
  };

  const hasCallableNumber = Boolean(call?.number?.trim());
  const shouldOpenCallPopup = Boolean(call?.popup && !hasCallableNumber);
  const isCallPopoverControlled = call?.popup?.open !== undefined;
  const isCallPopoverOpen = call?.popup?.open ?? isCallPopupOpen;

  const handleCallPopoverClose = () => {
    call?.popup?.onClose?.();
    if (!isCallPopoverControlled) {
      setIsCallPopupOpen(false);
    }
  };

  const handleCallClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    actions?.onPhoneCallClick?.(call?.number, e);
  };

  // Handle item click from search sections
  const handleSearchItemClick = (item: SearchItem) => {
    setSearchValue(item.label);
    setIsDropdownOpen(false);
  };

  // Handle Enter key press in search input
  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && searchValue.trim()) {
      const searchItem: SearchItem = { label: searchValue.trim() };
      actions?.onSearchItemClick?.("search", searchItem);
      actions?.onEnterClick?.(searchValue.trim());
      // Note: Dropdown stays open on Enter - it only closes when clicking an item
    }
  };

  // Extract deepLinkUrl for logo (similar to notch-tabs pattern)
  const logoDeepLinkUrl =
    logoRedirection?.action === Actions.DEEP_LINK
      ? ((logoRedirection?.data as unknown as { url?: string })?.url ??
        undefined)
      : undefined;
  const LogoContainer: React.ElementType = logoDeepLinkUrl ? "a" : "div";

  const handleActivityClick = () => {
    // If onActivityClick is provided, call it and don't open the popover
    if (actions?.onActivityClick) {
      actions.onActivityClick();
      return;
    }

    if (!activityPanel) return;

    // Mark as interacted on first click (one-way flag)
    if (!hasInteractedWithActivity) {
      setHasInteractedWithActivity(true);
      setIsActivityPanelOpen(true);
      return;
    }

    // Toggle panel open/closed after first interaction
    setIsActivityPanelOpen((prev) => !prev);
  };

  // Extract deepLinkUrl for activity button (similar to logo pattern)
  const activityDeepLinkUrl =
    !activityPanel && activity?.redirection?.action === Actions.DEEP_LINK
      ? ((activity.redirection?.data as unknown as { url?: string })?.url ??
        undefined)
      : undefined;
  const ActivityContainer: React.ElementType = activityDeepLinkUrl
    ? "a"
    : "div";

  // Extract deepLinkUrl for account (similar to notch-tabs pattern)
  const accountDeepLinkUrl =
    accountRedirection?.action === Actions.DEEP_LINK
      ? ((accountRedirection?.data as unknown as { url?: string })?.url ??
        undefined)
      : undefined;
  const AccountContainer: React.ElementType = accountDeepLinkUrl ? "a" : "div";

  // Handle login click with all 3 action types
  const handleLoginClick = (e: React.MouseEvent) => {
    actions?.onLoginClick?.();
    if (
      loginRedirection?.action === Actions.DEEP_LINK &&
      loginRedirection?.data?.url
    ) {
      window.location.href = loginRedirection.data.url as string;
    } else if (
      loginRedirection?.action === Actions.BOTTOM_SHEET ||
      loginRedirection?.action === Actions.FULL_PAGE_MODAL
    ) {
      e.preventDefault();
    }
  };

  // Extract deepLinkUrl for login button
  const loginDeepLinkUrl =
    loginRedirection?.action === Actions.DEEP_LINK
      ? ((loginRedirection?.data as unknown as { url?: string })?.url ??
        undefined)
      : undefined;

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      className={cn("relative", mainNavigationContainerVariants({ theme }))}
      data-testid="main-navigation-container"
    >
      <div
        className={mainNavigationVariants({ theme })}
        data-testid="main-navigation"
      >
        <LogoContainer
          className="cursor-pointer h-400"
          {...(logoDeepLinkUrl ? { href: logoDeepLinkUrl } : {})}
          data-testid="main-nav-logo"
        >
          <img
            src={logo?.url || logo?.fallbackUrl}
            alt={logo?.alt || "logo"}
            className="h-400 w-auto"
          />
        </LogoContainer>

        {/* Search with Dropdown - shown when showSearch is true */}
        {showSearch ? (
          <div
            ref={searchContainerRef}
            className="relative flex-1"
            onKeyDown={handleSearchKeyDown}
          >
            <div
              className="mx-auto max-w-[800px]"
              onClick={() => {
                handleSearchFocus();
                actions?.onSearchClick?.();
              }}
            >
              <SearchInput
                placeholder={searchPlaceholder}
                value={searchValue}
                onChange={handleSearchChange}
                theme="light"
                size="small"
                className="rounded-3xl!"
                data-testid="main-nav-search"
                rightIcon={
                  searchValue
                    ? "close-line text-xl font-bold! text-slate-500"
                    : undefined
                }
                rightIconClick={searchValue ? handleSearchClear : undefined}
              />
            </div>
            <SearchDropdown
              isOpen={isDropdownOpen}
              sections={searchSections.map((section) => ({
                ...section,
                ctaClick: () => {
                  section.ctaClick?.();
                  actions?.onSearchClearAll?.(
                    section.type ?? section.title ?? "unknown",
                  );
                },
                onItemClick: (item, index) => {
                  handleSearchItemClick(item);
                  section.onItemClick?.(item, index);
                  actions?.onSearchItemClick?.(
                    section.type ?? section.title ?? "unknown",
                    item,
                  );
                },
              }))}
            />
          </div>
        ) : (
          /* Hot Links - shown when showSearch is false */
          hotLinks.length > 0 && (
            <div className="flex-1" data-testid="main-nav-hotlinks">
              <div className="flex items-center gap-6">
                {hotLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url || "#"}
                    className={`text-fs-150 font-medium cursor-pointer flex items-center gap-1 ${
                      theme === Modes.Light
                        ? "text-slate-900"
                        : "text-white-500"
                    }`}
                    onClick={(e) => {
                      // Prevent default if there's a mega menu, onClick handler, or empty URL
                      if (link?.megaMenu || link?.onClick || !link.url) {
                        e.preventDefault();
                        link?.onClick?.();
                      }
                      // If no mega menu and no onClick and has valid URL, allow default navigation
                    }}
                    onMouseEnter={() =>
                      handleLinkMouseEnter(
                        idx,
                        !!(link?.megaMenu && link.megaMenu.length > 0),
                      )
                    }
                    onMouseLeave={handleLinkMouseLeave}
                    data-testid={`main-nav-hotlink-${idx}`}
                  >
                    {link?.label}
                    {link?.megaMenu && link.megaMenu.length > 0 && (
                      <i
                        className={`chevron-right-outline text-sm ${idx === activeMegaMenuIndex ? "-rotate-90" : "rotate-90"}`}
                      ></i>
                    )}
                  </a>
                ))}
              </div>
            </div>
          )
        )}
        <div className="flex gap-3 items-center">
          {/* Activity Button - hidden when showSearch is false */}
          {showSearch && activity?.icon && (
            <div
              ref={activityButtonRef}
              className={`relative rounded-full ${theme === Modes.Light ? "bg-white-500" : ""}`}
            >
              {activityPanel ? (
                <div className="relative">
                  <IconButton
                    icon={activity.icon}
                    onClick={handleActivityClick}
                    aria-label="Activity"
                    data-testid="main-nav-activity"
                    size="lg"
                    theme={theme === Modes.Light ? Modes.Light : "brand"}
                    showBorder={theme === Modes.Dark}
                  />
                  {/* Red dot notification badge - show when there are items and panel is closed */}
                  {activityPanel?.items &&
                    activityPanel.items.length > 0 &&
                    hasInteractedWithActivity &&
                    !isActivityPanelOpen && (
                      <div
                        className="absolute top-0 right-0 w-3 h-3 bg-red-700 rounded-full border border-white-500"
                        data-testid="activity-notification-badge"
                      />
                    )}
                </div>
              ) : activityDeepLinkUrl ? (
                <ActivityContainer
                  href={activityDeepLinkUrl}
                  onClick={handleActivityClick}
                  data-testid="main-nav-activity"
                  className="cursor-pointer"
                >
                  <IconButton
                    icon={activity.icon}
                    aria-label="Activity"
                    size="lg"
                    theme={theme === Modes.Light ? Modes.Light : "brand"}
                    showBorder={theme === Modes.Dark}
                  />
                </ActivityContainer>
              ) : (
                <IconButton
                  icon={activity.icon}
                  onClick={handleActivityClick}
                  aria-label="Activity"
                  data-testid="main-nav-activity"
                  size="lg"
                  theme={theme === Modes.Light ? Modes.Light : "brand"}
                  showBorder={theme === Modes.Dark}
                />
              )}
              {/* Activity Panel - always show, displays empty state when no items */}
              {activityPanel && (
                <ActivityPanel
                  isOpen={
                    hasInteractedWithActivity ? isActivityPanelOpen : hasItems
                  }
                  title={activityPanel.title}
                  items={activityPanel.items || []}
                  viewAllCta={activityPanel.viewAllCta}
                  emptyStateText={activityPanel.emptyStateText}
                  showPreview={!hasInteractedWithActivity && hasItems}
                  excludeFromClickOutside={activityButtonRef}
                  popoverButtons={activityPanel.popoverButtons}
                  onClose={() => {
                    setHasInteractedWithActivity(true);
                    setIsActivityPanelOpen(false);
                  }}
                  onItemClick={actions?.onActivityPanelItemClick}
                  onViewAllClick={actions?.onActivityPanelViewAllClick}
                  onPreviewDismissed={() => {
                    setHasInteractedWithActivity(true);
                    setIsActivityPanelOpen(true);
                  }}
                />
              )}
            </div>
          )}

          {/* Call Button - shown when locationEnabled is false */}
          {call && (
            <div ref={callButtonRef} className="relative">
              {hasCallableNumber ? (
                <a
                  className={callButtonVariants({ theme })}
                  href={`tel:${call.number?.replace(/\s+/g, "")}`}
                  data-testid="main-nav-call"
                  onClick={handleCallClick}
                >
                  <ChipButton
                    cta={{
                      text: call.label,
                      variant:
                        theme === Modes.Dark ? "translucent" : "tertiary",
                      size: "medium",
                      leadingIcon: call.leftIcon,
                    }}
                  />
                </a>
              ) : (
                <ChipButton
                  data-testid="main-nav-call"
                  cta={{
                    text: call.label,
                    variant: theme === Modes.Dark ? "translucent" : "tertiary",
                    size: "medium",
                    leadingIcon: call.leftIcon,
                  }}
                  onClick={(e) => {
                    actions?.onPhoneCallClick?.(call?.number, e as never);
                    if (shouldOpenCallPopup && !isCallPopoverControlled) {
                      setIsCallPopupOpen((prev) => !prev);
                    }
                  }}
                />
              )}

              {shouldOpenCallPopup && call?.popup && (
                <Popover
                  isOpen={isCallPopoverOpen}
                  onClose={handleCallPopoverClose}
                  excludeFromClickOutside={callButtonRef}
                  position="right"
                  anchorPosition="right"
                  widthClass="w-90"
                  minHeightClass="min-h-0"
                  header={call.popup.header}
                  footer={call.popup.footer}
                  testId="call-popover"
                >
                  {call.popup.children}
                </Popover>
              )}
            </div>
          )}

          {/* Login Button or Account Button */}
          {showLogin &&
            (!isLoggedIn ? (
              <div
                className={`w-fit shrink-0 ${theme === Modes.Light ? "bg-brand-blue-500 rounded-full" : ""}`}
              >
                {loginDeepLinkUrl ? (
                  <a href={loginDeepLinkUrl} data-testid="main-nav-login">
                    <ChipButton
                      cta={{
                        text: "Login",
                        variant:
                          theme === Modes.Light ? "translucent" : "white",
                        size: "medium",
                        leadingIcon: "ownership-filled",
                      }}
                      onClick={handleLoginClick}
                    />
                  </a>
                ) : (
                  <ChipButton
                    cta={{
                      text: "Login",
                      variant: theme === Modes.Light ? "translucent" : "white",
                      size: "medium",
                      leadingIcon: "ownership-filled",
                    }}
                    onClick={handleLoginClick}
                    data-testid="main-nav-login"
                  />
                )}
              </div>
            ) : (
              <div ref={accountButtonRef} className="relative">
                <AccountContainer
                  className={accountButtonVariants({ theme })}
                  {...(accountDeepLinkUrl ? { href: accountDeepLinkUrl } : {})}
                  onClick={() => {
                    actions?.onAccountClick?.();
                    // Open popover if no redirection URL and popover data is provided
                    if (!accountDeepLinkUrl && accountPopoverData) {
                      setIsAccountPopoverOpen((prev) => !prev);
                    }
                  }}
                  data-testid="main-nav-account"
                  title={userName}
                >
                  <span className={accountAvatarVariants({ theme })}>
                    {userName?.slice(0, 1)?.toUpperCase()}
                  </span>
                  <i className={accountIconVariants({ theme })}></i>
                </AccountContainer>

                {/* Account Popover - show when no redirection URL and popover data is provided */}
                {!accountDeepLinkUrl && accountPopoverData && (
                  <Popover
                    isOpen={isAccountPopoverOpen}
                    onClose={() => setIsAccountPopoverOpen(false)}
                    excludeFromClickOutside={accountButtonRef}
                    position="right"
                    anchorPosition="right"
                    widthClass="w-72"
                    minHeightClass="min-h-0"
                    header={{
                      title: userName ? `Hi ${userName}` : "",
                      subtitle: accountPopoverData.userEmail,
                      actionType: accountPopoverData.header?.linkText
                        ? "link"
                        : undefined,
                      linkText: accountPopoverData.header?.linkText,
                      onActionClick: () => {
                        accountPopoverData.header?.onLinkClick?.();
                        if (
                          accountPopoverData.header?.linkRedirection?.action ===
                            Actions.DEEP_LINK &&
                          accountPopoverData.header?.linkRedirection?.data
                        ) {
                          const url = (
                            accountPopoverData.header.linkRedirection.data as {
                              url?: string;
                            }
                          )?.url;
                          if (url) {
                            window.location.href = url;
                          }
                        }
                      },
                    }}
                    footer={
                      accountPopoverData.footer?.logoutText
                        ? {
                            primaryButton: {
                              text: accountPopoverData.footer.logoutText,
                              onClick: () => {
                                accountPopoverData.footer?.onLogoutClick?.();
                                if (
                                  accountPopoverData.footer?.logoutRedirection
                                    ?.action === Actions.DEEP_LINK &&
                                  accountPopoverData.footer?.logoutRedirection
                                    ?.data
                                ) {
                                  const url = (
                                    accountPopoverData.footer.logoutRedirection
                                      .data as { url?: string }
                                  )?.url;
                                  if (url) {
                                    window.location.href = url;
                                  }
                                }
                              },
                            },
                          }
                        : undefined
                    }
                    testId="account-popover"
                  >
                    {accountPopoverData.children}
                  </Popover>
                )}
              </div>
            ))}
        </div>
      </div>

      {/* Mega Menu - rendered outside the nav bar but inside the relative container */}
      {!showSearch &&
        activeMegaMenuIndex !== null &&
        activeMegaMenuIndex >= 0 &&
        hotLinks[activeMegaMenuIndex] &&
        hotLinks[activeMegaMenuIndex]?.megaMenu &&
        hotLinks[activeMegaMenuIndex].megaMenu!.length > 0 && (
          <MegaMenu
            sections={hotLinks[activeMegaMenuIndex].megaMenu!}
            isOpen={true}
            onMouseEnter={handleMegaMenuMouseEnter}
            onMouseLeave={handleMegaMenuMouseLeave}
          />
        )}
    </div>
  );
};
