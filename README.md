<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# صانع الكاروسيل الإبداعي | Creative Carousel Maker

An interactive React application for creating beautiful carousel slides with AI-powered content generation.

View your app in AI Studio: https://ai.studio/apps/drive/1uUCrVto92FzYCFnjE6ODCgSlFVL8A1HZ

## Run Locally

**Prerequisites:** Node.js 18+

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set the `GEMINI_API_KEY` in `.env` file to your Gemini API key:
   ```bash
   GEMINI_API_KEY=your_api_key_here
   ```

3. Run the app:
   ```bash
   npm run dev
   ```

## Build for Production

```bash
npm run build
```

## Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Set your environment variables in Vercel dashboard:
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add `GEMINI_API_KEY` with your API key

### Option 2: Deploy via GitHub

1. Push your code to GitHub

2. Go to [Vercel](https://vercel.com)

3. Import your GitHub repository

4. Add environment variable `GEMINI_API_KEY` in Vercel dashboard

5. Vercel will automatically build and deploy your app

### Option 3: Deploy via Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/new)

2. Click "Add New Project"

3. Import your Git repository or drag and drop your project folder

4. Configure build settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

5. Add environment variable `GEMINI_API_KEY`

6. Click "Deploy"

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Gemini API key from Google AI Studio | Yes |

## Technologies

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Gemini AI** - AI content generation
- **html-to-image** - Image export
- **Lucide React** - Icons
- **Custom CSS** - Styling

## Project Structure

```
├── components/         # React components
├── services/          # API services (Gemini)
├── styles.css         # Main stylesheet with friendly class names
├── App.tsx            # Main application component
├── index.tsx          # Entry point
└── vercel.json        # Vercel deployment configuration
```

## License

MIT
