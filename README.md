# Neuro Interactive Smart Home Game - NeuroTech 

## Project Overview
 Neuro is 3D first person simulation educational game designed to promote energy-efficiency behavior through interactive learnings 
 User can navigate through different rooms such as bedroom, bathroom, porch and do the challenges which is on energy effiency in the game
 The goal of this game is to promote engery efficiency.

  ## Requirements
- **Python version**: 3.10.x (tested on 3.10.12)
- python --version
- pip installed 
- OS: Windows or macOS

## Installation & Setup
This project runs using **Python 3.10**. Please follow the steps below.

1. **Make sure Python 3.10 is installed**
   Check with:
   ```bash
   python --version

2.  **Open Command Prompt**

3. **Navigate to the project folder,ug-software-engineering-template-24-25-NeuroTech**

4. **Create a Virtual Environment windows **
   
   ```windows
   python -m venv neurotech_env

4. **Create a Virtual Environment Mac**
   
   ```Mac user
   python -m venv neurotech_env
6. ** Activate the Virtual Environment for windows users**
   
   ```window user
   .\neurotech_env\Scripts\Activate.ps1

6. ** Activate the Virtual Environment for Mac user**
   
   ```Mac user
   source neurotech_env/bin/activate

7. **  Install Required Packages**
   
   ```All Users
   pip install -r requirements.txt
8. **  if still problem, Install these Required Packages**
   
   ```All Users
     pip install eventlet
     pip install flask
     pip install flask-socketio
     pip install paho-mqtt

9. **Navigate to the project folder**
   
   ```bash
   cd project
   python app.py
1. **Sever should be on, Navigate to following website **
   
   ```bash
   http://localhost:5000
   
2. **If other website don't work, use this **
   
   ```bash
   http://127.0.0.1:5000
 

## Testing Interaction through Mqtt Explorer

1. ** To test the Porch, input this  **
   
   ```bash
    {
   "house": "middle",
   "room": "living",
   "component": "pir",
   "value": 1,
   "msg": "PIR on"
    }

2. ** To test the Living room, input this  **
   
   ```bash
   {
   "house": "middle",
   "room": "living",
   "component": "pir",
   "value": 1,
   "msg": "PIR on"
   }

3. ** To test the Bedroom room, input this  **
   
   ```bash
   {
   "house": "middle",
   "room": "bedroom",
   "component": "button",
   "value": -1,
   "msg": "TV on via bedroom button"
    }       

## Team Members
  **Pawandeep Singh**,
  **Elian Fernandez Cayapa**,
  **Anan Osman**


