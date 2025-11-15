# 📬 Contact Form Component

A reusable and accessible **React** contact form component with input validation and submission feedback.  
Built with modular components to handle text inputs, radio buttons, checkboxes, and textarea, featuring real-time validation and customized error messages.

---

## 📸 Preview

![Contact Form Screenshot](/screenshot.jpg)

LIVE: [https://dzik0.github.io/contact-form](https://dzik0.github.io/contact-form)

---

## 🚀 Features

- ✅ **Validation for required fields**: First name, last name, email, query type, and terms acceptance.
- 🔍 **Email format validation** to ensure proper user input.
- 🎯 **Customizable query type selection** via radio buttons.
- 📝 **Flexible message input area** with textarea support.
- ☑️ **Consent checkbox** with validation.
- 🎉 Displays confirmation message upon successful submission.
- 💡 Modular, easily maintainable component structure.

---

## 🛠️ Tech Stack

- React (Functional Components & Hooks)
- TypeScript
- Tailwind CSS (utility-first styling)

---

## 📁 Component Structure

```
src/
├── FormComponents/
│   ├── InputComponents/
│   │   ├── ButtonElement.tsx
│   │   ├── InputRadioElement.tsx
│   │   ├── InputTextElement.tsx
│   │   ├── InputCheckboxElement.tsx
│   │   └── TextAreaElement.tsx
│   ├── FieldsetComponents/
│   │   ├── FieldSetElement.tsx
│   │   └── LegendComponent.tsx
│   ├── Containers/
│   │   ├── FormContainer.tsx
│   │   ├── InputTextContainer.tsx
│   │   └── RadioElementContainer.tsx
├── ContactForm.tsx
```

---

## 🧠 How It Works

- Uses React state to track input values and errors.
- Updates state on user input, including checkbox handling.
- Performs validation on submission, setting and displaying error messages for invalid inputs.
- If no errors, shows a friendly success message and logs the submitted data.

---

## 📦 Usage

To use in your React project:

1. Copy the `ContactForm` component and dependent subcomponents.
2. Import `ContactForm` and render it wherever needed.
3. Customize styles or extend validation logic as desired.

---

## 📦 Getting Started

1. Clone the repository:

```bash
git clone https://github.com/Dzik0/contact-form.git
cd contact-form
```

2. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

---

## 👨‍💻 Author

**Dzik0**  
GitHub: [https://github.com/Dzik0](https://github.com/Dzik0)

---

## 📝 License

Open source under the [MIT License](LICENSE).

---
