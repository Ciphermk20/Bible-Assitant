You can check it out here https://delicate-tartufo-922602.netlify.app/

# Live Bible Assistant

A fully offline, voice-activated Bible presentation tool designed for church services. This application listens for natural speech commands (e.g., "Turn to John chapter 3 verse 16"), parses the input, and instantly displays the scripture on a clean, pitch-black interface perfect for projection.

## Key Features

* **Voice Control:** Uses the Web Speech API to recognize Bible book names, chapters, and verses in real-time.
* **Robust Parsing:** Built-in phonetic mapping to handle mispronounced book names and filler words (e.g., "mating" for "Matthew" or "axe" for "Acts").
* **Fully Offline Database:** Uses a 4.5MB XML database containing the complete NIV Bible, ensuring no internet is required during a service.
* **Dynamic Range Support:** Handles single verses (e.g., "John 3:16") and verse ranges (e.g., "John 3:1 to 7").
* **Clean UI:** Designed with a high-contrast, black-background interface specifically for projector use in dark church environments.

## Technical Architecture

* **Frontend:** HTML5, CSS (Tailwind), and vanilla JavaScript.
* **Voice Engine:** Web Speech API.
* **Database:** XML-based Bible storage.
* **Deployment:** Designed to be hosted as a Progressive Web App (PWA) via Netlify or GitHub Pages, and "installed" as a standalone window via Google Chrome for a native app feel.

## Getting Started

### Prerequisites
* A modern web browser (Google Chrome is recommended for the best speech recognition performance).
* Visual Studio Code (for development).

### Installation (via Live Server)
1.  Clone this repository.
2.  Open the folder in Visual Studio Code.
3.  Install the **Live Server** extension.
4.  Open `index.html` and click **"Go Live"** at the bottom right of VS Code.

### Deployment for Production
1.  Drag and drop your project folder onto [Netlify Drop](https://app.netlify.com/drop).
2.  Once deployed, open your live link in **Google Chrome**.
3.  In Chrome, click the three dots (menu) -> **"Save and share"** -> **"Install page as app..."**.
4.  Launch the app from your desktop shortcut for a native, standalone experience.

## Usage
1.  Click the **"Start Listening"** button.
2.  Speak clearly: *"Turn to John chapter 3 verse 16"*.
3.  The text will appear instantly on the screen.
4.  To stop, click **"Stop Listening"**.

## Customization
You can update the phonetic mappings in `index.html`:
* **`BIBLE_BOOKS`**: Add new phonetic spellings if the AI mishears a specific book.
* **`BOOK_NUMBERS`**: Map book names to their respective ID in your XML database.
* **`fillerWords`**: Add or remove words the app should ignore (e.g., "turn to", "chapter").
