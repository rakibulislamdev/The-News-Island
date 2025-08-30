# News Application Project

This project has been created based on the module content demonstrated. It is slightly different from other projects because, in this project, you need to create both a **backend API** and work on the **UI**. However, one important point to note is that **you do not need to connect the UI with your backend API**.

---

## Project Requirements

1. **API Endpoint to Get All News**

   - A `data.json` file has been provided in the template folder. This file contains some news data.
   - You need to create an API endpoint `/api/news` that returns all the news data when a GET request is made.
   - **Note:** You do not need to connect this API with the UI.

2. **API Endpoint to Get News by ID**

   - You also need to create another API endpoint `/api/news/{id}`.
   - When a GET request is made with a specific `id`, it should return the news object corresponding to that ID.
   - **Note:** You do not need to connect this API with the UI.

3. **Update News (PATCH Request)**

   - The `/api/news/{id}` endpoint should also accept a PATCH request.
   - This should allow updating the `title` and `description` properties of a news item.
   - The response should return the **updated news object** with the modified `title` or `description`.
   - **Error Handling:** If someone tries to update fields other than `title` or `description`, an error should be returned.
   - **Note:** You do not need to connect this API with the UI.

4. **Delete News (DELETE Request)**

   - The `/api/news/{id}` endpoint should also accept a DELETE request.
   - The specified news item should be deleted.
   - **Note:** You do not need to connect this API with the UI.

5. **Dynamic Import of Data**

   - You must dynamically import the `data.json` file and display the news in a **news card** format in the UI.
   - Since fetch is not covered in this module, you can use `import()` to dynamically load the JSON data.
   - **Dynamic import is important.**

6. **News Details Modal**

   - Clicking on any news card should open a **News Details Modal**.
   - The URL should reflect the news ID as `/news/:newsId`.
   - Implement **Parallel Routing** and **Intercepting Routing** so that navigating by clicking a card opens the modal, and if the page is reloaded, it should display as a standalone page.

7. **Not Found Page**

   - If the user navigates to a route that does not exist, a common **Not Found** page should be displayed.
   - If a news details route is accessed with an ID that does not exist, the page should display the message:  
     `"This News with {newsId} id was not found!"`
   - You need to create a common Not Found page and a separate Not Found page for individual news items.

8. **Multi-language Support**
   - The application should support **two languages**: English and Bangla.
   - You need to create two separate JSON files for the languages.
   - The application should automatically select the language based on the browser’s default language preference.
   - **Note:** You do not need to translate the `data.json` content. Only hard-coded text such as Navbar, Footer, Comments, etc., needs to support multi-language.

---

## Summary

- Implement **two API endpoints** (`/api/news` and `/api/news/{id}`) with GET, PATCH, and DELETE support.
- Dynamically import `data.json` in the UI and display news in cards.
- Implement **News Details Modal** with proper routing.
- Create **Not Found pages** for invalid routes and invalid news IDs.
- Add **multi-language support** for hard-coded UI text.
- Ensure proper error handling in all API endpoints.

---

This project tests your understanding of **Next.js dynamic imports, API routes, routing, modals, error handling, and multi-language support**.
