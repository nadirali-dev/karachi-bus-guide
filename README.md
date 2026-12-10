# Karachi Bus Guide 🚌

A simple website that helps people in Karachi find their bus and see every stop on the route, before they leave home.

**Live website:** https://karachi-bus-guide.vercel.app/

## Why I made this

Karachi's bus route information is spread across many PDFs, maps and old websites, and it is hard to read. This project puts it all in one clean place, so anyone can quickly find which bus to take and where it stops.

## What you can do

- Choose a bus type: People's Bus, Pink Bus (women only), Electric Bus, Green Line, Orange Line or Local Buses
- Open any route to see its start, end and every stop in order
- See the fare and daily timing (7:00 AM to 10:00 PM)
- See which routes are not running right now
- Search for a bus, route or destination

## Fares

| Service | Fare |
| --- | --- |
| People's Bus, Pink Bus, Electric Bus | Rs 80 up to 15 km, Rs 120 above 15 km |
| Green Line | Rs 55 per ticket |
| Orange Line | Rs 25 per ticket |

## Built with

HTML, CSS, JavaScript and React (using Vite). Hosted on Vercel.

## Run it on your computer

```
npm install
npm run dev
```

Then open the link shown in the terminal (usually http://localhost:5173).

## Adding or changing a bus

All route data is in one file, `src/Routes.js`. To add a bus, copy an existing entry, change the name and the list of stops, and save.

## Data sources

Sindh Mass Transit Authority, Think Transportation, and public Karachi bus route listings. Local bus routes can change, so please confirm at the bus stop.

## Made by

Nadir Ali,
Hafiz Ahmed Raza,
Muhammad Muhammad 
Front End Web Development midterm project.