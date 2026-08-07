export const studentLibraryData = {
  books: [
    { id: 'b-1', title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Fiction', rack: 'A-12', available: 4, total: 6 },
    { id: 'b-2', title: 'Principles of Physics', author: 'Halliday & Resnick', category: 'Science', rack: 'B-04', available: 2, total: 3 },
    { id: 'b-3', title: 'Organic Chemistry', author: 'Paula Yurkanis Bruice', category: 'Science', rack: 'B-08', available: 5, total: 5 },
    { id: 'b-4', title: '1984', author: 'George Orwell', category: 'Fiction', rack: 'A-15', available: 1, total: 4 },
    { id: 'b-5', title: 'Mathematics for Grade 10', author: 'Smart High Press', category: 'Mathematics', rack: 'C-01', available: 8, total: 10 },
    { id: 'b-6', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Literature', rack: 'A-09', available: 0, total: 3 },
    { id: 'b-7', title: 'World History: Modern Era', author: 'Smith & Carter', category: 'History', rack: 'D-02', available: 3, total: 4 },
    { id: 'b-8', title: 'Introduction to Computing', author: 'J. Glenn Brookshear', category: 'Computing', rack: 'E-06', available: 2, total: 2 },
  ],
  borrowed: [],
  libraryRules: [
    'Books may be borrowed for up to 14 days.',
    'A maximum of 3 books can be borrowed at a time.',
    'Return books to the front desk before the due date.',
  ],
};
