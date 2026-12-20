<h1>Georgian alphabet learning web application</h1>
Key Features:  

- Next.js & server actions  

- Auth using Clerk  

- Gamification elements:  

    - Hearts system  

    - Points / XP system  

    - Streaks  

    - Badges with cultural elements and small informations  

    - Leaderboard  
    
    - Quests/Milestones  

    - Shop system to exchange points with hearts (very simple for now)  

- Letter drawing practice with backend ML via Flask (hosted separately)  

- Practice old (completed) lessons to regain hearts  

- Landing/marketing page  

- Admin dashboard - React Admin  

- DrizzleORM  

- PostgresDB using NeonDB  

- Deployment on Vercel  

- Mobile responsiveness

- Future Work: Setting up a subscription system for buying unlimited hearts, adding ML models for Nuskhuri and Asomtavruli scripts  


### Prerequisites

**Node 22.x**
### We used 22.17.0 in particular


### The following installs packages based on the dependencies 
### which are listed in the package.json file:

```shell
npm i
```
### restart of the editor might be needed if it shows false errors

### Setup .env file in root directory for ML API URL, database URL, clerk...
### Our values:
```js
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_Y29tcG9zZWQtcG9sZWNhdC0wLmNsZXJrLmFjY291bnRzLmRldiQ
CLERK_SECRET_KEY=sk_test_QaKvCDf1CcAjqnM6HZ8IvPqQxq9HzLK1BGh6amuLkR
DATABASE_URL="postgresql://neondb_owner:npg_sP2wCe0ORNGZ@ep-fancy-cell-a82dub7h-pooler.eastus2.azure.neon.tech/neondb?sslmode=require"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_ML_API_URL="http://192.168.100.5:5000"
```
### Add admins by adding clerk user id(s) in admin.ts 

### In case a new database is set up:
### Setup Drizzle ORM

```shell
npm run db:push

```

### seed.ts is a small script to seed the database with some sample data for showcasing
### The following will run this script:
```shell
npm run db:seed

```

### Start the app in dev mode:

```shell
npm run dev
```

### For production:

```shell
npm run build
npm start
```