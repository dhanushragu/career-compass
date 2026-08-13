import "./Settings.css";
import { useState } from "react";

const Settings = () => {

  const [settings,setSettings] = useState({

    email:true,
    assessment:true,
    newsletter:false,
    darkMode:false

  });

  const handleChange = (key)=>{

    setSettings({

      ...settings,
      [key]:!settings[key]

    });

  };

  return(

    <main className="section">

      <div className="container">

        <span className="page-badge">

          Settings

        </span>

        <h1 className="section-title">

          Account Settings

        </h1>

        <div className="settings-card">

          <div className="setting-row">

            <div>

              <h3>Email Notifications</h3>

              <p>Receive important updates</p>

            </div>

            <input
              type="checkbox"
              checked={settings.email}
              onChange={()=>handleChange("email")}
            />

          </div>

          <div className="setting-row">

            <div>

              <h3>Assessment Reminder</h3>

              <p>Get reminder notifications</p>

            </div>

            <input
              type="checkbox"
              checked={settings.assessment}
              onChange={()=>handleChange("assessment")}
            />

          </div>

          <div className="setting-row">

            <div>

              <h3>Newsletter</h3>

              <p>Receive weekly career tips</p>

            </div>

            <input
              type="checkbox"
              checked={settings.newsletter}
              onChange={()=>handleChange("newsletter")}
            />

          </div>

          <div className="setting-row">

            <div>

              <h3>Dark Mode</h3>

              <p>Coming Soon</p>

            </div>

            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={()=>handleChange("darkMode")}
            />

          </div>

        </div>

      </div>

    </main>

  );

};

export default Settings;