# Section A: Logical Thinking & System Design

---

## **1. Three pieces of data to store for each book**

**Core Data Categories:**

1. **Book Metadata**  
   - `book_id` (Unique identifier — ISBN or internal library ID)  
   - `title`  
   - `author`  
   - `category`  
   - `ISBN` (for additional uniqueness)  
   - `status` (Available / Borrowed / Lost)  

2. **Borrower Information**  
   - `borrower_id` (User who checked out the book)  
   - `checkout_date`  
   - `due_date`  

3. **System Tracking**  
   - `last_borrowed_date` (For analytics)  
   - `total_borrows` (Count of times the book has been borrowed)  

**Reasoning:**  
These three categories cover identification, searchability, and tracking functionality.  
- **Book Identifier:** Ensures each book can be uniquely referenced.  
- **Basic Book Details:** Help with identification and search.  
- **Status & Borrower Info:** Allow the system to track current usage and availability.  

---

## **2. How to prevent the same book from being borrowed twice**

**Approach: Implement a status check system**
1. Maintain a `status` field in the book record (`Available` / `Borrowed`).  
2. Before processing a borrow request:  
   - Check if `status` = `Available`.  
   - If yes → update to `Borrowed` after transaction completes and store borrower details.  
   - If no → reject the request or place the user on a waitlist.  
3. Implement **database constraints** (e.g., unique constraints or transactions) to prevent simultaneous updates.  

**Reasoning:**  
This creates a simple but effective lock mechanism to prevent double-booking, maintain data integrity, and prevent race conditions.

---

## **3. Scaling to 10,000 books and 1,000 users — what needs to change**

**Database Optimization:**
- Use a relational database (MySQL/PostgreSQL) instead of spreadsheets.
- Add indexes on frequently searched fields (`book_id`, `title`, `author`, `borrower_id`) for faster lookups.
- Partition tables if needed (e.g., separating `books` and `borrow_records`).

**Search & Performance:**
- Implement pagination (e.g., fetch 50 books at a time) for displaying results (book listings) in the UI.
- Add efficient search and filtering capabilities.
- Use caching (e.g., Redis) for frequently accessed (popular) books.

**Load Handling:**
- Consider a queue system for high-demand checkouts.
- Limit concurrent borrow transactions per user.

**Backup & Reliability:**
- Schedule regular database backups.
- Secure user data handling
- Use replication for fault tolerance.

**Reasoning:**  
As data and user traffic increase, there is a need to focus on efficient performance and scalable organization. The above suggestions — such as indexing, caching, and proper architecture — will help ensure the system remains responsive, reliable, and secure.

---

## **4. Store book info and borrowing record together or separately — why**

**Recommendation:** Store **separately** (Normalized Database Design)

**Structure:**
- **Books Table:** `book_id`, `title`, `author`, `ISBN`, `category`, `status`
- **BorrowRecords Table:** `record_id`, `book_id`, `borrower_id`, `checkout_date`, `due_date`, `return_date`

**Why Separate?**
- **Data Normalization:** Avoid duplicating book details in every borrow record.  
- **Scalability:** Easier to query borrow history and track multiple borrow events for the same book.  
- **Flexibility:** Allows for multiple copies of the same title to be managed individually.  
- **Efficiency:** Saves storage and reduces redundancy.  
- **Maintainability:** Updating book info happens in one place.

**Reasoning:**  
Separation follows database normalization principles, ensures better scalability, provides better data management and simplifies historical tracking without bloating the main books table.
