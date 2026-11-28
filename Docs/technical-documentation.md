# Technical Documentation – Assignment 4

## 1. Project Overview

This project is the final version of my personal portfolio website. It combines the functionality developed in previous assignments with a professional design, improved performance, and additional interactive features.

## 2. Technologies Used

- **HTML5:** Website structure and content.
- **CSS3:** Styling, animations, responsive design, and theme management.
- **JavaScript:** Interactive features, application logic, and API integration.
- **GitHub REST API:** Retrieves public repositories and statistics.
- **localStorage:** Stores the user's theme preference.
- **GitHub Pages:** Hosts the website publicly.

## 3. Main Technical Features

### Project Search, Filtering, and Sorting

A JavaScript state object manages the selected category, search input, and sorting option. These features work together to display matching projects and update the project counter dynamically.

### GitHub API Integration

The website uses `fetch()` and `async/await` to retrieve public repositories. It calculates repository statistics, total stars, and the number of distinct primary programming languages using JavaScript.

The refresh button allows users to reload repository information.

### State Management

The website uses `localStorage` to save the selected light or dark theme. A centralized JavaScript object manages project search, filtering, and sorting preferences during the session.

### Contact Form Validation

The contact form validates the name, email address, and message length. It includes a live character counter and displays appropriate feedback. The form is a demonstration and does not send actual emails.

### Error Handling

The GitHub API integration uses `try`, `catch`, and `finally` to handle failed requests. It also includes a 10-second timeout, loading messages, and rate-limit feedback.

## 4. Performance and Responsive Design

The website uses several techniques to improve performance and maintainability:

- CSS variables to reduce repeated styling.
- DocumentFragment for efficient repository card rendering.
- A maximum of six displayed GitHub repository cards.
- Lightweight code without external frameworks.
- CSS Grid, Flexbox, and media queries for responsive layouts.
- Reduced-motion support for accessibility.

## 5. Testing and Verification

The main testing areas include:

- Project search, filtering, and sorting.
- GitHub API integration and statistics.
- Dark mode persistence.
- Contact form validation and character counter.
- Mobile navigation and responsive layouts.
- Browser compatibility and Lighthouse performance.

## 6. Deployment

The website is deployed using GitHub Pages from the main branch of the Assignment 4 repository.

**Live Website:**

https://m7md-alibrahim.github.io/201934750-Mohammed-Alibrahim-Assignment-4/

## 7. Limitations and Future Improvements

The contact form currently operates without a backend. GitHub statistics are calculated from a maximum of 100 retrieved repositories.

Future improvements could include a functional email service, additional projects, and API pagination.

## 8. Conclusion

Assignment 4 combines the knowledge gained throughout the previous assignments into a professional, interactive, responsive, and publicly accessible portfolio website.
