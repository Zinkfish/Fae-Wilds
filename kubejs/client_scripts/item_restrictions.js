// KubeJS, JEI
// Hide every component variant of the listed items.
RecipeViewerEvents.removeEntries('item', event => {
  event.remove(stack => global.isRemovedItem(stack))
})
