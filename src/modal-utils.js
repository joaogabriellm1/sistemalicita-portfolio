const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function createLayerStack() {
  const layers = [];
  return {
    add(onClose) {
      const entry = { onClose };
      layers.push(entry);
      return () => {
        const index = layers.indexOf(entry);
        if (index >= 0) layers.splice(index, 1);
      };
    },
    isTop(entry) {
      return layers[layers.length - 1] === entry;
    },
    closeTop() {
      const top = layers[layers.length - 1];
      if (!top) return false;
      top.onClose();
      return true;
    },
    get size() { return layers.length; },
  };
}

export function getFocusableElements(container) {
  if (!container?.querySelectorAll) return [];
  return [...container.querySelectorAll(focusableSelector)]
    .filter((element) => element.offsetParent !== null || element === container.ownerDocument?.activeElement);
}

export function tabWrapTarget(event, elements, activeElement) {
  if (event?.key !== 'Tab' || !elements?.length) return null;
  const first = elements[0];
  const last = elements[elements.length - 1];
  if (event.shiftKey && activeElement === first) {
    event.preventDefault();
    return last;
  }
  if (!event.shiftKey && activeElement === last) {
    event.preventDefault();
    return first;
  }
  return null;
}
