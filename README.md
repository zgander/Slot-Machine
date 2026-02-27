## Slot Machine

A simple browser-based slot-machine style game built with vanilla JavaScript, HTML, and CSS.

### Features

- **Deposit balance**: Enter your starting balance.
- **Choose lines**: Pick how many lines (1–3) you want to bet on.
- **Place a bet & spin**: Enter a bet amount, and spin the reels.
- **Win calculation**: If all three symbols match, your winnings are added to your balance based on the bet and number of lines.

### How to Run

- **Browser-based game**:
  - Open `index.html` directly in your browser.
  - Ensure that all the files are in the same directory with the file hierarchy maintained properly.

There is no server required as everything runs client-side in the browser.

### Gameplay Instructions

- **1. Set balance**: In the “Current Balance” field, enter an amount and click **Deposit**.
- **2. Choose lines**: Enter a number between 1 and 3 in the “lines” field and click **Select**.
- **3. Place bet & spin**:
  - Enter a positive bet amount that does not exceed your current balance.
  - Click **Spin** to start the reels.
- **4. Outcome**:
  - If all three reels show the same symbol, your bet wins and your balance is updated.
  - Otherwise, the bet fails and the bet amount is deducted from your balance.

### Input Validation

- **Deposit**: Must be a positive number.
- **Lines**: Must be between 1 and 3 (inclusive).
- **Bet amount**: Must be a positive number and cannot exceed the current balance.
If any input is invalid, an alert message is shown and the corresponding field is cleared.

### Project Structure

- `index.html` – Main HTML page, UI layout, and script inclusion.
- `style.css` – Styling for the layout, typography, inputs, buttons, and slot machine.
- `proj.js` – Game logic: handling deposits, line selection, bets, spinning reels, and determining outcomes.
- `assets` – Slot symbol .png files used for the reel images.

# Slot-Machine
