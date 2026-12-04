# CampusMate: Smart Study Planner

A React Native (Expo) app that helps university students organize assignments, quizzes and exams and create an editable daily study plan.

**Status:** static screens with dummy data. There is no logic or backend yet; Supabase will be added later.

## Screens
- Dashboard
- My Tasks
- Add/Edit Task
- Study Planner
- Progress

## Run it
```bash
npm install
npx expo start
```
Then scan the QR code with the Expo Go app on your phone.

## Project structure
```
App.js                  app entry
src/navigation/         bottom tabs and stack navigation
src/screens/            the five screens
src/components/         shared UI pieces (cards, buttons, badges)
src/data/dummyData.js   sample data used by every screen
src/theme.js            colors and spacing
```

## Preview the empty screens
In `src/data/dummyData.js`, set `EMPTY_DEMO = true` to see the empty states, then set it back to `false`.

## Next steps
- Replace `src/data/dummyData.js` with data from Supabase (see the TODO comments).
- Add the scheduling logic, manual schedule editing and progress calculations.
