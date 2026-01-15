# Student Registration System

A web-based student registration system for managing student records with add, edit, and delete functionality.

## 🔗 GitHub Repository

**Link**: [YOUR_GITHUB_REPOSITORY_LINK_HERE]

## Features

- **Add Student Records**: Register new students with name, ID, email, and contact number
- **Edit Records**: Update existing student information
- **Delete Records**: Remove student records from the system
- **Data Persistence**: Uses localStorage to save data (persists after page refresh)
- **Input Validation**: 
  - Student Name: Only alphabetic characters
  - Student ID: Only numeric values
  - Email: Valid email format required
  - Contact Number: Minimum 10 digits required
- **Responsive Design**: Works on mobile (≤640px), tablet (641px-1024px), and desktop (≥1025px)
- **Dynamic Scrollbar**: Appears automatically when table has more than 4 student records

## Technologies Used

- **HTML5**: Structure and semantic markup
- **CSS3**: Styling and responsive design
- **JavaScript**: DOM manipulation and data management
- **LocalStorage API**: Client-side data persistence

## Project Structure

```
student-registration-system/
│
├── index.html          # Main HTML file with form and table
├── style.css           # CSS styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## Installation & Usage

1. Clone the repository:
   ```bash
   git clone YOUR_GITHUB_REPOSITORY_LINK_HERE
   ```

2. Navigate to project folder:
   ```bash
   cd student-registration-system
   ```

3. Open `index.html` in your web browser

## How to Use

1. **Add a Student**:
   - Fill in all fields (Name, Student ID, Email, Contact)
   - Click "Add Student" button
   - Student appears in the table

2. **Edit a Student**:
   - Click "Edit" button next to the student record
   - Form will populate with existing data
   - Modify the fields
   - Click "Add Student" to update

3. **Delete a Student**:
   - Click "Delete" button next to the student record
   - Record is removed immediately

## Input Validation Rules

| Field | Validation Rule | Example |
|-------|----------------|---------|
| Student Name | Only letters and spaces | John Doe |
| Student ID | Only numbers | 12345 |
| Email ID | Valid email format | student@example.com |
| Contact Number | Minimum 10 digits | 9876543210 |

## Responsive Breakpoints

- **Mobile**: ≤ 640px (Form and table stack vertically)
- **Tablet**: 641px - 1024px (Form and table stack vertically)
- **Desktop**: ≥ 1025px (Form and table side by side)

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Key Features Implementation

✅ Add, Edit, Delete functionality  
✅ localStorage for data persistence  
✅ Input validation (name, ID, email, contact)  
✅ Empty field prevention  
✅ Dynamic scrollbar (appears when >4 students)  
✅ Fully responsive design  

## Assignment Requirements Met

- [x] Basic HTML structure with proper tags
- [x] Header with title and description
- [x] Form with all required input fields
- [x] Display section with student records
- [x] CSS styling with responsive design
- [x] JavaScript functionality (Add, Edit, Delete)
- [x] LocalStorage implementation
- [x] Input validation for all fields
- [x] Empty row prevention
- [x] Dynamic scrollbar
- [x] Organized file structure
- [x] GitHub repository with separate commits

## GitHub Commits

This project has been committed to GitHub with separate commits for each file:
- HTML commit
- CSS commit  
- JavaScript commit
- README commit

## Author

**Saad Shams**  
- GitHub: [Saad-Shams-dev](https://github.com/Saad-Shams-dev/Student-Registration-System.git)
- Email: saadshams163@gmail.com

## License

This project is created for educational purposes as part of an academic assignment.

---

**Last Updated**: January 2026

