// KubeJS, JEI, Universal Enchantment Info, Immersive Enchanting
// Hide selected book variants and their generated lookup pages.
if (global.hiddenEnchantments.length) {
  let pending = false
  let jei = Java.loadClass('io.github.suel_ki.uei.compat.jei.JEIPlugin')
  let info = Java.loadClass('io.github.suel_ki.uei.compat.jei.EnchantmentRecipeCategory')
  let recipes = Java.loadClass('mezz.jei.api.constants.RecipeTypes')

  RecipeViewerEvents.removeEntries('item', event => {
    event.remove(stack => global.hideEnchantedBook(stack))
    pending = true
  })

  // JEI finishes registering its recipe categories after the ingredient event.
  ClientEvents.tick(event => {
    if (!pending || !Client.player || !jei.runtime()) return
    pending = false
    let manager = jei.runtime().getRecipeManager()
    let hide = (type, matches) => {
      let pages = manager.createRecipeLookup(type).get().filter(matches).toList()
      if (!pages.isEmpty()) manager.hideRecipes(type, pages)
    }
    let hiddenInput = stacks => stacks.stream().anyMatch(stack => global.hasHiddenEnchant(stack))
    hide(info.TYPE, page => global.hiddenEnchantments.includes(String(page.id())))
    hide(recipes.ANVIL, page => hiddenInput(page.getRightInputs()))
    hide(recipes.GRINDSTONE, page => hiddenInput(page.getTopInputs()))
  })
}
