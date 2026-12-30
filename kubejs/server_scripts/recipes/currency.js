// KubeJS, Create Deco
// Keep the original recipe names so the mint replaces each pressing recipe.
ServerEvents.recipes(event => {
  let currency = global.faeCurrency

  function bundle(single, stack, count, packId, unpackId) {
    if (!Number.isInteger(count) || count < 2 || count > 9) {
      throw new Error('Bundle size for ' + stack + ' must be between 2 and 9')
    }
    let inputs = []
    for (let i = 0; i < count; i++) inputs.push(single)
    event.shapeless(stack, inputs).id(packId)
    event.shapeless(Item.of(single, count), [stack]).id(unpackId)
  }

  bundle('kubejs:adventure_coin', 'kubejs:adventure_coin_stack', currency.coinsPerStack,
    'kubejsstudio:adventure_coin_stack', 'faewilds:unpack_coin_stack')
  bundle('kubejs:adventure_coin_stack', 'kubejs:adventure_coin_pouch', currency.stacksPerPouch,
    'kubejsstudio:adventure_coin_pouch', 'faewilds:unpack_coin_pouch')

  Object.keys(currency.metals).forEach(metal => {
    let coin = 'createdeco:' + metal + '_coin'
    let permit = 'kubejs:' + metal + '_mint_permit'
    bundle(coin, coin + 'stack', 9, coin + 'stack', coin)
    let mint = event.shaped(Item.of(coin, currency.mintedCoins), [
      'NNN',
      'NPN',
      'NNN'
    ], {
      N: '#c:nuggets/' + metal,
      P: permit
    }).id('createdeco:pressing/coins/' + metal + '_coin')
    if (!currency.consumePermit) mint.keepIngredient(permit)
  })
})
