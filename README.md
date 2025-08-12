# Contact Form with Regex Validation
A simple, responsive, and user-friendly contact form built using **HTML, CSS, and JavaScript** with **Regex-based real-time validation**.

##  Features
- **Live Regex Validation** for:
  - **Name** → Only letters allowed (no numbers or special characters)  
    **Pattern:** `^[A-Za-z\s]+$`
  - **Email** → Must match valid format with correct domain (e.g., `gmail.com`, `yahoo.com`)  
    **Pattern:** `^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com|outlook\.com)$`
  - **Message** → Minimum length of 10 characters (checked with `.length` in JS).
- **Error Messages** shown instantly under each field.
- **Clean & Responsive** design.
- **Optimized JavaScript** for smooth performance.
- **Form Reset** after successful submission.

##  Technologies Used
- **HTML5** – Structure
- **CSS3** – Styling & Responsiveness
- **JavaScript (ES6)** – Validation logic with Regex patterns.

##  How It Works
1. User types input → Regex validation runs in real-time.
2. If all fields are valid → Form can be submitted.
3. Invalid inputs → Error message appears instantly.
