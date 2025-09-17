# Frontend Testing Guide

## Quick Start

1. **Start the backend server** (in a separate terminal):

   ```bash
   cd backend
   npm run dev
   ```

2. **Start the frontend development server**:

   ```bash
   cd frontend
   npm run dev
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:5173
   ```

## Testing the Application

### 1. **UI Testing**

- ✅ Modern gradient design loads
- ✅ Header with logo and GitHub link
- ✅ Responsive layout on different screen sizes
- ✅ Input textarea with character/word count
- ✅ Sample text buttons work
- ✅ Loading states show properly

### 2. **Functionality Testing**

#### Test Case 1: AI-like Text

```
Input: "Furthermore, it is important to note that artificial intelligence technologies have demonstrated significant potential in various applications. Moreover, these systems can process large amounts of data efficiently."

Expected: High confidence AI detection
```

#### Test Case 2: Human-like Text

```
Input: "Honestly, I was kinda surprised when I saw the results - like, who would've thought that would work? Anyway, my friend told me about this last week."

Expected: High confidence Human detection
```

#### Test Case 3: Error Handling

```
Input: (empty text)
Expected: Error message about missing text
```

### 3. **Visual Elements to Verify**

- [ ] Gradient background from blue to green
- [ ] Glassmorphism header effect
- [ ] Smooth animations on result display
- [ ] Confidence meter with appropriate colors
- [ ] Icons from Lucide React display correctly
- [ ] Responsive design on mobile/tablet/desktop

### 4. **API Integration Testing**

- [ ] Backend connection works
- [ ] Loading spinner shows during analysis
- [ ] Results display with confidence meter
- [ ] Error messages display properly
- [ ] Network error handling

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check
```

## Expected User Flow

1. User sees beautiful landing page with gradient background
2. User can enter text or use sample texts
3. Click "Analyze Text" button
4. Loading spinner appears with smooth animation
5. Results show with confidence meter and explanation
6. User can clear and try again

## Browser Console

Check for any errors in the browser console:

- No TypeScript errors
- No missing imports
- No Tailwind CSS class errors
- Clean API requests/responses
