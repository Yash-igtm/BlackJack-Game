# BlackJack-Game
A browser-based Blackjack game written in plain HTML, CSS, and JavaScript. No frameworks, no build step.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page layout: message line, card list, sum, buttons, and player info |
| `indexblackjack.css` | Colors, fonts, background, and button styles |
| `indexblackjack.js` | Card drawing, sum calculation, and round state |
| `blackjackbackground.jpg` | Background image, loaded by the CSS |
Keep all four files in the same folder. The CSS loads the background by relative path, so moving the image breaks it.

## Running the Game

1. Download or clone the folder.
2. Open `index.html` in a browser.

No server or installation is needed.

## How to Play

1. Click **Start Game** to show your current hand.
2. Click **New Card** to draw one card and add it to your sum.
3. Read the message line after each draw:
   - Sum below 21: keep drawing or stop.
   - Sum of exactly 21: blackjack. Drawing stops.
   - Sum above 21: bust. Drawing stops.

Your chip balance starts at 150$ and is displayed on the page.

## How It Works

### Drawing a card

`getrandomcard()` returns a whole number from 1 to 13 with equal probability:

javascript
function getrandomcard() {
    return Math.floor(Math.random() * 13) + 1
}

Each drawn value is added directly to `sum`:

draw → 7    cards: [4, 7]      sum: 11
draw → 13   cards: [4, 7, 13]  sum: 24   → bust

### Game state

| Variable | Meaning |
|---|---|
| `cards` | Array of every card drawn this round |
| `sum` | Total of the values in `cards` |
| `isalive` | `false` once the sum exceeds 21 |
| `hasblackjack` | `true` once the sum equals 21 |

**New Card** only draws when `isalive` is `true` and `hasblackjack` is `false`.

### Rendering

`rendergame()` rewrites the card list, sum, player info, and message on every change. The card line is reset to `"Cards : "` before the loop rebuilds it, so cards are never shown twice.

## Known Limitations

- Face cards are not 10. Values 11, 12, and 13 add 11, 12, and 13 to the sum.
- Aces are not 1 or 11. An Ace is counted as a plain 1.
- **Start Game** only redisplays the current hand. It does not start a new round.
- There is no dealer, no Stand action, and no betting. Chips never change.
- `#messageEL` in the CSS does not match the element id `message-el`, so the message color is not applied.

## Roadmap

- Use a 52-card deck with suits, with 2–10 at face value, J/Q/K at 10, and Ace at 1 or 11.
- Add **Stand** and a dealer hand that draws until reaching 17.
- Reset `cards`, `sum`, `isalive`, and `hasblackjack` in **Start Game** to begin a new round.
- Add betting that changes the chip balance.

## Author
Yash Raj Rai
