FAVOURITE STUDENT LIST
==========================

A simple React application for viewing students and managing a personal favourites list.

FEATURES
--------
- View students in a three-column table.
- Add individual students to favourites.
- Disable the Add to Favourite button for students already selected.
- View favourite students in a separate page with automatic serial numbering.
- Remove individual students from favourites.
- Re-enable the Add to Favourite button when a student is removed.
- Optional background images and Tailwind CSS styling.

TECHNOLOGIES
------------
- React
- JavaScript (JSX)
- React Context API and useState
- React Router DOM
- Tailwind CSS

HOW IT WORKS
------------
StudentcontextProvider shares the student list, favourites state, and add/remove functions.
Studentlist displays students and allows them to be added to favourites.
Favstudentlist displays selected students and lets users remove them.
Header provides navigation between the two pages.

GETTING STARTED
---------------
1. Clone or download this repository.
2. Open the project folder in a terminal.
3. Run: npm install
4. Run: npm run dev
5. Open the local URL displayed in the terminal.

Note: The commands above assume a Vite-based React project. If your project uses a different setup, use its configured start script.

NOTES
-----
- Favourites are stored in React state and reset when the page is refreshed.
- Background images must be included in the project if referenced by components.

PROJECT PURPOSE
---------------
A beginner-friendly practice project demonstrating React Context, state updates, array methods (map, some, filter), conditional button disabling, and client-side routing.
