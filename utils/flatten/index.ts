interface NestedVariantStyles {
    base?: string;
    hover?: string;
    focus?: string;
    active?: string;
    disabled?: string;
  }
  
// Utility function to flatten nested styles into CVA format
export const flattenVariantStyles = (styles: NestedVariantStyles): string => {
    const parts: string[] = [];
    
    if (styles.base) parts.push(styles.base);
    if (styles.hover) {
      const hoverClasses = styles.hover.split(' ').map(cls => {
        return cls.startsWith('hover:') ? cls : `hover:${cls}`;
      }).join(' ');
      parts.push(hoverClasses);
    }
    if (styles.focus) {
      const focusClasses = styles.focus.split(' ').map(cls => {
        return cls.startsWith('focus:') ? cls : `focus:${cls}`;
      }).join(' ');
      parts.push(focusClasses);
    }
    if (styles.active) {
      const activeClasses = styles.active.split(' ').map(cls => {
        return cls.startsWith('active:') ? cls : `active:${cls}`;
      }).join(' ');
      parts.push(activeClasses);
    }
    if (styles.disabled) {
      const disabledClasses = styles.disabled.split(' ').map(cls => {
        return cls.startsWith('disabled:') ? cls : `disabled:${cls}`;
      }).join(' ');
      parts.push(disabledClasses);
    }
    
    return parts.join(' ');
  };