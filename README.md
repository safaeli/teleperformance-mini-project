# AI Receipt Extractor 🧾✨

A full-stack Next.js application that uses **Gemini 2.5 Flash** to extract structured data from receipt images.

## 🚀 Features
- **Multimodal AI:** Analyzes image uploads in real-time.
- **Smart Extraction:** Automatically identifies Merchant, Date, Total, and Currency.
- **Review & Edit:** Users can manually verify and correct data before submission.
- **Modern UI:** Built with Tailwind CSS and React.

## 🧠 AI Details
- **Model Used:** `gemini-2.5-flash` (via Google Generative AI SDK)
- **Prompt Logic:** > "Extract: Merchant Name, Date, Total Amount, and Currency. Return ONLY a raw JSON object. Format: {'merchant': 'string', 'date': 'string', 'total': 'string', 'currency': 'string'}"

## 🛠️ Installation & Setup

1. **Clone the repo:**
   ```bash
   git clone [YOUR_GITHUB_URL_HERE]
   cd