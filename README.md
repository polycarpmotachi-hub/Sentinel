Task ID: 4aedb150-2087-4a7b-a489-96378e8bf0c1

# Sentinel: Secure TypeScript Dashboard

**Sentinel** is a high-performance, dark-mode cybersecurity dashboard built with **React**, **TypeScript**, and **Vite**. This project implements **Clean Architecture** principles to manage complex application states and enforces a robust security model through centralized authentication and protected routing.

---

## 🚀 Key Features

* **Premium Glassmorphic UI:** A modern, cybersecurity-inspired interface featuring a global dark-mode theme.
* **Dynamic Security Feed:** A real-time dashboard that simulates live security events and data visualization.
* **Robust Authentication:** Secure login interface powered by a centralized `AuthContext` and enforced via `react-router-dom` protected routes.
* **Clean Architecture:** Separation of concerns between UI components, state management, and business logic for maximum scalability.
* **End-to-End Testing:** Fully integrated testing suite using **Playwright** to ensure UI stability and functional integrity.

---

## 🛠️ Tech Stack

* **Frontend:** React 18, TypeScript, Vite
* **Styling:** CSS3 (Custom Glassmorphism & Responsive Design)
* **Routing:** React Router v6
* **Testing:** Playwright (@playwright/test)
* **State Management:** React Context API (AuthContext)

---

## 🧪 Testing & Validation

The project utilizes Playwright for comprehensive end-to-end (E2E) testing. The test suite validates critical user flows, including:

1.  **Authentication Flow:** Validation of login error handling and successful redirection.
2.  **Dashboard Integrity:** Verification of statistics loading and live event generation logic.
3.  **Route Protection:** Ensuring non-authenticated users are restricted from sensitive views.

To run the tests locally:
```bash
yarn test
```
> **Status:** All 6 E2E scenarios are currently passing, ensuring a regression-free environment.

---

## 🔐 Demo Credentials
To login to the local dashboard during development or testing, use the following default credentials:
- **Email:** `admin@sentinel.com`
- **Password:** `password123`

---

## 📦 Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/polycarpmotachi-hub/Sentinel.git
    ```
2.  **Install dependencies:**
    ```bash
    yarn install
    ```
3.  **Run the development server:**
    ```bash
    yarn dev
    ```
4. **Run the tests:**
    ```bash
    yarn test
    ```
5. **Show the test report:**
    ```bash
    yarn playwright show-report
    ```

![Terminal](assets/sl-term.png)

![Sentinel](assets/sl.png)

![Invalid creds](assets/sl-inv.png)

![Dashboard](assets/sl-dash.png)

![Playwright Tests](assets/sl-tests.png)

![Playwright Report](assets/sl-report.png)