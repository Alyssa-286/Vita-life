This folder contains a copy of the Blood-Donation app (frontend + minimal backend)
to be added to the `Vita-life` repository as a separate branch (`add/blooddon-merge`).

Required next steps (local):

1) Ensure the `merged_blooddon` folder contains the frontend `src/` and `public/` assets.
   - If you want the same background image included, copy `public/background.jpg` from the
     root project into `merged_blooddon/public/background.jpg` so the branch is self-contained.

2) Create the branch and push (run locally):

```powershell
cd "a:\react projects\blood-don\vita-life"
git checkout -b add/blooddon-merge
git add merged_blooddon
git commit -m "Add Blood-Donation app copy for integration"
git push origin add/blooddon-merge
```

3) Install and run servers to smoke-test:

Frontend (CRA copy):
```powershell
cd "a:\react projects\blood-don\vita-life\merged_blooddon"
npm install
npm start
```

Backend (in-memory test server):
```powershell
cd "a:\react projects\blood-don\vita-life\merged_blooddon\backend"
npm install
node index.js
# server will listen on http://localhost:5000
```

If you want me to instead merge the UI into the existing `vita-life/frontend` (Vite)
and the backend controllers/models into `vita-life/backend` (MongoDB), tell me and I'll
perform that merge and resolve obvious conflicts before you push.

