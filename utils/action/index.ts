export const Actions = {
    DEEP_LINK: 'DEEP_LINK',
    BOTTOM_SHEET: 'BOTTOM_SHEET',
    FULL_PAGE_MODAL: 'FULL_PAGE_MODAL',
  } as const;

export type Action = typeof Actions[keyof typeof Actions];