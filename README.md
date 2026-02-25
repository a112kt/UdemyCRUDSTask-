# 📚 Book Store App (CRUDS)

A simple **React Native** application to manage books with full **CRUDS operations**: Create, Read, Update, Delete,search  
The app uses **TypeScript**, **React Native**, and a mock API for handling data.

---

## 🧰 Features

- ✅ Display list of books  
- ✅ Add a new book (Title, Author, Cover Image URL, Price)  
- ✅ Edit existing book  
- ✅ Delete book  
- ✅ Modal form for adding and editing books  
- ✅ Controlled inputs with proper state management  
- ✅ Responsive layout using `react-native-size-matters`  

---

## 📂 Project Structure


BookStore/
│
├─ src/
│ ├─ api/
│ │ └─ index.ts # API functions: getPosts, addPost, deletePost, UpdatePost
│ ├─ components/
│ │ ├─ PostCard.tsx # Display each book item
│ │ ├─ Input.tsx # Controlled input component
│ │ ├─ AddButton.tsx # Floating Add button
│ │ └─ SaveButton.tsx # Save button for modal form
│
├─ App.tsx # Main app component
├─ package.json
├─ tsconfig.json
└─ README.md






Open the app on your simulator or physical device.

Tap the Add Button (+) to open the modal.

Fill in Title, Author, Cover URL, Price and tap Save.

To edit, tap the Edit button on a book.

To delete, tap the Delete button on a book.

🔧 Technologies Used

React Native

TypeScript

Expo

react-native-safe-area-context

react-native-size-matters

@expo/vector-icons

📌 Notes

All inputs are controlled components using React useState.

CRUDS operations are handled via a simple mock API.

The modal automatically clears the form after adding/updating a book.


## 📱 Running the App on Your Device (Expo)

You can run the Book Store app easily on your physical device using the **Expo Go** app.

### Steps:

1. Install **Expo Go** on your phone:
   - [Expo Go for Android](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [Expo Go for iOS](https://apps.apple.com/app/expo-go/id982107779)

2. Start the project on your computer:

```bash
npm start
# or
yarn start

This will open the Expo Dev Tools in your browser.

Connect your device to the same Wi-Fi network as your computer.

Open the Expo Go app on your phone and scan the QR code shown in Expo Dev Tools.

The app will load instantly on your device.

⚡ Notes:

Any changes you make in App.tsx or components will hot reload on your device.

Make sure your firewall allows your computer and device to communicate on the same network.

If QR scanning fails, you can also open the tunnel link provided in Expo Dev Tools.

```
💻 Author


Ashrakat Raafat

📧 Email: ashrakatraafat85@gmail.com
