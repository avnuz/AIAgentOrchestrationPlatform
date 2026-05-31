I have used Langchain for LLM Integration 
Instructions:

username: avani@example.com
password: Password@123

step 1: Pull by code using git pull 
step 2: create an venv for backend named venv_Backend and also for frontend named venv_Frontend(inside Frontend/Frontend)
step 3: activate venv_frontend using Frontend\Frontend\venv_frontend\Scripts\activate in one terminal. Also activate venv_backend using command: Backend\venv_Backend\Scripts\activate in different terminal
step 4: 
    1. Backend terminal -- run -- pip install -r requirements.txt
    2. Frontend terminal -- run below command
cd frontend
npm create vite@latest Frontend -- --template react
npm install
npm run dev / npm start


npm install axios react-router-dom
npm install reactflow
npm install tailwindcss

npm install socket.io-client
npm install zustand

step 5: OIn Backend Terminal, run ---
cd Backend
  uvicorn app.main:app --reload
step 6: if have ran npm run dev then You will get an endpoint and you can access it or else run npm run dev in Frontend terminal

Note: I have not completed all features since I was busy this week, i would like to request for some more days so that I can complete the aaplication. Please If it is possible to extend the time, please do extend it. I wanted to do build workflows and a2a using langraph, also RAG using langchain.