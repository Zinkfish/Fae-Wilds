// BloomingNature, KubeJS
// The original nested gardener file was inactive. Enable only to replace all gardener offers.
const REPLACE_GARDENER_OFFERS = false

if (REPLACE_GARDENER_OFFERS) {
  let $Cost = Java.loadClass('net.minecraft.world.item.trading.ItemCost')
  let $Offer = Java.loadClass('net.minecraft.world.item.trading.MerchantOffer')
  NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$EntityInteract', event => {
    let gardener = event.getTarget()
    if (!gardener.server || gardener.type != 'bloomingnature:wandering_gardener') return
    let offers = gardener.getOffers()
    if (offers.size() == 1 && offers.get(0).getCostA().id == 'kubejs:adventure_coin'
        && offers.get(0).getResult().id == 'minecraft:diamond') return
    let coin = new $Cost(Item.of('kubejs:adventure_coin').getItem(), 1)
    let replacement = new $Offer(coin, Item.of('minecraft:diamond'), 12, 0, 0.05)
    offers.clear()
    offers.add(replacement)
  })
}
