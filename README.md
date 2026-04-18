# JsonPowerDB Employee Form

A simple Employee Form web application that performs CRUD operations using [JsonPowerDB (JPDB)](https://login2explore.com/jpdb/) — a real-time, high-performance NoSQL database.

## Features

- Add a new employee record
- Fetch an existing employee by ID
- Update employee details
- Delete an employee record
- Form state management (Save / Update / Delete buttons activate based on context)

## Tech Stack

- HTML5, CSS3, Bootstrap 3
- JavaScript (jQuery)
- JsonPowerDB via `jpdb-commons.js`
- Login2Xplore API — `http://api.login2explore.com:5577`

## Project Structure

```
JsonPowerDB-Employee-Form/
│── index.html   # Employee form UI
│── style.css    # Styling
│── script.js    # JPDB CRUD logic
│── README.md
```

## JPDB Helper Methods Used

| Method | Purpose |
|--------|---------|
| `createPUTRequest` | Insert a new record |
| `createFIND_RECORDRequest` | Find a record by field value |
| `createUPDATERecordRequest` | Update an existing record |
| `createREMOVERecordRequest` | Delete a record |

## Setup & Run

1. Clone the repository:
   ```
   git clone https://github.com/DeepanshuKumar399/JsonPowerDB-Employee-Form.git
   ```

2. Open the project folder:
   ```
   cd JsonPowerDB-Employee-Form
   ```

3. Replace the `TOKEN` in `script.js` with your connection token from the [Login2Xplore dashboard](https://login2explore.com/jpdb/).

4. Open `index.html` in your browser:
   ```
   start index.html
   ```

## How It Works

- Enter an **Employee ID** and tab out (blur event)
- If the ID **does not exist** → form unlocks for a new entry → click **Save**
- If the ID **exists** → form fills with existing data → click **Update** or **Delete**
- Click **Reset** to clear the form at any time

## Database Configuration

| Setting | Value |
|---------|-------|
| Database | `EMPLOYEE-DB` |
| Relation | `EMPLOYEE-TABLE` |
| Primary Key | `empId` |

## Screenshots

> Add screenshots of your form here.

## License

This project is open source and available under the [MIT License](LICENSE).
