# Concert Notificatorfier
A cli tool that checks your list of favorite artists for upcoming concerts so that you don't miss out on them.
## The Problem
I often find out about concerts by artists I like when they're already sold out or when the tour is over. Checking each artist one by one on ticketmaster is tedious enough that I don't go out of my way to regularly do it. This project aims to fix that by making the search a simple one line command that does the search for artists I like and shows me their upcoming events.
### How It Works
The user lists the artsts they like in settings.json. When App.js runs it loads settings.json and reads the keywords. Then for each one it loads the respective event data. Then prints the name, date, city, and state of the upcoming events.
(Ticketmaster rejected my API key request so it's currently running on static JSON examples that I had claude make using the examples in their docs)
### Tech stack
- **Language:** JavaScript (ES modules)
- **Runtime:** Node.js (v18 or newer)
- **Libraries:** only Node's built-in `fs/promises` module. Express is installed for the planned web version but is not used yet.
- **External data:** Ticketmaster Discovery API (Event Search). The current version uses sample JSONs
- **Data storage:** JSON files. `settings.json` holds the user's artists, and `events-*.json` hold the sample event data.

### Setup
1. Install Node.js
2. Clone the repo:
```
git clone https://github.com/alpingold/CS193finalProject.git
cd CS193finalProject
```
3. (optionally) install the dependencies. The current CLI doesn't need any
```
npm install
```
4. Run the program:
```
node App.js
```
NO API key currently needed.
### Example
**Input** (`settings.json`):
```json
{
    "keywords": ["The Nova Lines", "Kestrel"],
    "zipcode": "47906"
}
```
 
**Output:**
```
Results for:  The Nova Lines
The Nova Lines - Afterglow Tour
2027-03-14
Indianapolis
Indiana
The Nova Lines - Afterglow Tour
2027-03-16
Chicago
Illinois
The Nova Lines - Afterglow Tour
2027-04-02
San Francisco
California
 
 
Results for:  Kestrel
Kestrel
2027-05-08
West Lafayette
Indiana
Kestrel Fields: A Tribute to Kestrel
2027-02-20
Indianapolis
Indiana
Kestrel
2027-05-12
Cincinnati
Ohio
```
### Future Plans + RoadMap
- [x] Identify the problem and write a problem statement
- [x] Scope the MVP with an Eisenhower matrix
- [x] Draw the system diagram
- [x] Choose the tech stack
- [x] Set up the repo, `package.json`, and `.gitignore` (with `.env` for the API key)
- [x] Read and parse a sample Ticketmaster event response
- [x] Print name, date, city, and state for each event
- [x] Handle artists with no upcoming events
- [x] Loop over a user-defined list of artists from `settings.json`
- [ ] Handle artists with no sample data without crashing
- [ ] Filter out cancelled events and tribute-act false positives
- [ ] Connect to the live Ticketmaster API, or switch to another event API
- [ ] Filter events by location (ZIP code + radius)
- [ ] Express server and web page with a search button
- [ ] Add and remove artists from the app instead of editing `settings.json`
- [ ] Scheduled checks and notifications for new shows
- [ ] Calendar integration
