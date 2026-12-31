// KubeJS, Create Deco
// Replace minting by press and keep the nine-to-one coin stack conversions.
ServerEvents.recipes(event => {
  let currency = global.faeCurrency
  Object.keys(currency.metals).forEach(metal => {
    let coin = 'createdeco:' + metal + '_coin'
    let permit = 'kubejs:' + metal + '_mint_permit'
    let stack = coin + 'stack'
    event.shapeless(stack, [coin, coin, coin, coin, coin, coin, coin, coin, coin]).id(stack)
    event.shapeless(Item.of(coin, 9), [stack]).id(coin)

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
