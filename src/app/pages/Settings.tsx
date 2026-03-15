import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Bell, Globe, Shield, Moon, Vibrate, Volume2 } from "lucide-react";

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className="w-12 h-6 rounded-full transition-all duration-300 relative"
      style={{ background: on ? "#058c42" : "#04471c" }}
    >
      <div
        className="absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300"
        style={{
          background: on ? "#16db65" : "#4a7a5a",
          left: on ? "calc(100% - 22px)" : "2px",
          boxShadow: on ? "0 0 8px rgba(22,219,101,0.5)" : "none",
        }}
      />
    </button>
  );
}

function SettingItem({
  icon: Icon,
  label,
  sublabel,
  toggle,
  value,
  onToggle,
  children,
}: {
  icon: React.ElementType;
  label: string;
  sublabel?: string;
  toggle?: boolean;
  value?: boolean;
  onToggle?: () => void;
  children?: React.ReactNode;
}) {
  return (
    <div
      className="flex items-center gap-4 px-4 py-3.5 rounded-xl"
      style={{ background: "#0d2818", border: "1px solid #04471c" }}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: "rgba(5,140,66,0.12)" }}
      >
        <Icon size={17} style={{ color: "#16db65" }} />
      </div>
      <div className="flex-1 min-w-0">
        <p style={{ color: "white", fontSize: 14, fontWeight: 500 }}>{label}</p>
        {sublabel && <p style={{ color: "#4a7a5a", fontSize: 12 }}>{sublabel}</p>}
      </div>
      {toggle && onToggle && <Toggle on={value ?? false} onChange={onToggle} />}
      {children}
    </div>
  );
}

const LANGUAGES = ["English", "العربية", "Français"] as const;

export default function Settings() {
  const navigate = useNavigate();

  const [settings, setSettings] = useState({
    matchNotifications: true,
    resultAlerts: true,
    tournamentAlerts: false,
    sound: true,
    vibration: true,
    darkMode: true,
  });

  const toggle = (key: keyof typeof settings) =>
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));

  const [language, setLanguage] = useState<typeof LANGUAGES[number]>("English");

  return (
    <div className="min-h-screen" style={{ background: "#020202" }}>
      {/* Header */}
      <div
        className="px-5 pt-12 pb-5"
        style={{ background: "linear-gradient(180deg, #0d2818 0%, #020202 100%)" }}
      >
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-4"
          style={{ color: "#6b9e7a" }}
        >
          <ArrowLeft size={18} />
          <span style={{ fontSize: 14 }}>Back</span>
        </button>
        <h1 className="text-white" style={{ fontSize: 26, fontWeight: 800 }}>
          Settings
        </h1>
        <p style={{ color: "#6b9e7a", fontSize: 14 }}>Customize your experience</p>
      </div>

      <div className="px-5 pb-8 space-y-5">
        {/* Notifications */}
        <div>
          <p className="mb-2" style={{ color: "#4a7a5a", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
            Notifications
          </p>
          <div className="space-y-2">
            <SettingItem
              icon={Bell}
              label="Match Alerts"
              sublabel="Get notified when a match is scheduled"
              toggle
              value={settings.matchNotifications}
              onToggle={() => toggle("matchNotifications")}
            />
            <SettingItem
              icon={Bell}
              label="Result Alerts"
              sublabel="Notifications when match results are posted"
              toggle
              value={settings.resultAlerts}
              onToggle={() => toggle("resultAlerts")}
            />
            <SettingItem
              icon={Bell}
              label="Tournament Alerts"
              sublabel="New tournaments and updates"
              toggle
              value={settings.tournamentAlerts}
              onToggle={() => toggle("tournamentAlerts")}
            />
          </div>
        </div>

        {/* App */}
        <div>
          <p className="mb-2" style={{ color: "#4a7a5a", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
            App
          </p>
          <div className="space-y-2">
            <SettingItem
              icon={Volume2}
              label="Sound Effects"
              sublabel="Play sounds for actions"
              toggle
              value={settings.sound}
              onToggle={() => toggle("sound")}
            />
            <SettingItem
              icon={Vibrate}
              label="Vibration"
              sublabel="Haptic feedback on interactions"
              toggle
              value={settings.vibration}
              onToggle={() => toggle("vibration")}
            />
            <SettingItem
              icon={Moon}
              label="Dark Mode"
              sublabel="Always on for e-tartan"
              toggle
              value={settings.darkMode}
              onToggle={() => toggle("darkMode")}
            />
          </div>
        </div>

        {/* Language */}
        <div>
          <p className="mb-2" style={{ color: "#4a7a5a", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
            Language
          </p>
          <div
            className="rounded-2xl p-4"
            style={{ background: "#0d2818", border: "1px solid #04471c" }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(5,140,66,0.12)" }}>
                <Globe size={17} style={{ color: "#16db65" }} />
              </div>
              <p style={{ color: "white", fontSize: 14, fontWeight: 500 }}>Language</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className="px-4 py-2 rounded-xl transition-all"
                  style={{
                    background: language === lang ? "linear-gradient(135deg, #04471c, #058c42)" : "#020202",
                    color: language === lang ? "#16db65" : "#6b9e7a",
                    border: language === lang ? "1px solid rgba(22,219,101,0.3)" : "1px solid #04471c",
                    fontSize: 14,
                  }}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Privacy */}
        <div>
          <p className="mb-2" style={{ color: "#4a7a5a", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
            Privacy
          </p>
          <div className="space-y-2">
            <SettingItem
              icon={Shield}
              label="Privacy Policy"
              sublabel="Read our privacy policy"
            />
            <SettingItem
              icon={Shield}
              label="Terms of Service"
              sublabel="View terms and conditions"
            />
          </div>
        </div>

        {/* App version */}
        <div className="text-center py-4">
          <p style={{ color: "#4a7a5a", fontSize: 13 }}>e-tartan v1.0.0</p>
          <p style={{ color: "#04471c", fontSize: 12, marginTop: 4 }}>Made for eFootball players</p>
        </div>
      </div>
    </div>
  );
}
