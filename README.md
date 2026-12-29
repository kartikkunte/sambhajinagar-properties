# Sambhajinagar Properties - Property Listing Website

A web application to browse flats, plots and row houses in Chhatrapati
Sambhajinagar, filter them by type and area, and submit an enquiry.

## Features
- Property listing with price, area, type and size
- Filter by property type (Flat / Plot / Row House)
- Search by area name
- Enquiry form with server-side validation (name and phone required)
- REST API endpoints: `GET /api/properties`, `POST /api/enquiry`

## Tech Stack
- Front-end: HTML, CSS, JavaScript (Fetch API)
- Back-end: Node.js (built-in `http` module, no external packages)

## How to Run
```bash
node server.js
```
Then open http://localhost:3000 in the browser.

## Author
Kartik Kunte - Chhatrapati Sambhajinagar
