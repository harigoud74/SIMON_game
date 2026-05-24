# SIMON Game 🎮

A simple and interactive **Simon Game** built using **HTML, CSS, and JavaScript**.  
The game tests the player's memory by generating a sequence of colors that must be repeated in the correct order.

---

## 🚀 Features

- Random color sequence generation
- Increasing difficulty with each level
- Flash animation effects
- Score and highest score tracking
- Game over effects
- Hidden "Hack Mode" 😎
- Responsive and clean UI

---

## 🛠️ Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript (Vanilla JS)**

---

## 📂 Project Structure

```bash
📁 Simon-Game
│── simom.html
│── simom.css
│── simom.js
│── README.md
```

---

## 🎯 How to Play

1. Open the game in your browser.
2. Press any key to start the game.
3. Watch the flashing color carefully.
4. Click the buttons in the same order.
5. Each level adds a new color to the sequence.
6. If you click the wrong color, the game ends.

---

## 🎮 Game Controls

| Action | Control |
|--------|---------|
| Start Game | Press Any Key |
| Select Color | Click Color Buttons |
| Hack Mode | Enter `hari` and click `hack btn` |

---

## 🧠 Game Logic

### Sequence Generation
The game randomly selects a color from:

```javascript
["yellow", "red", "blue", "green"]
```

### User Input Check
The player's sequence is compared with the generated sequence step-by-step.

### Level System
- Correct sequence → Next Level
- Wrong sequence → Game Over

---

## 💻 Installation & Run

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/simon-game.git
```

### 2. Open the Project

Open `simom.html` in your browser.

---

## 🔥 Hidden Hack Feature

The game contains a hidden hacker mode.

### Steps:
1. Type:

```text
hari
```

2. Click **hack btn**

3. Highest score becomes:

```text
999
```

---

## 📸 Preview

### Game Interface
- Four colored buttons
- Level display
- Highest score tracker
- Hack input field

---

## ⚠️ Known Issues

- Random generator currently uses:

```javascript
Math.floor(Math.random()*3)
```

This only selects 3 colors instead of 4.

### Fix:

Replace with:

```javascript
Math.floor(Math.random()*4)
```

---

## ✨ Future Improvements

- Add sound effects
- Mobile responsiveness
- Difficulty modes
- Local storage for high score
- Restart button
- Better animations

---

## 📜 License

This project is open-source and free to use.

---

## 👨‍💻 Author

Created by **Hari Prasadgoud**.