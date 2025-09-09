import ComponentCard from "./components/ComponentCard";
import ComponentDropdown from "./components/ComponentDropdown";
import ComponentAlerts from "./components/ComponentAlerts";
import ComponentSpinners from "./components/ComponentSpinners";
// import ComponentToast from "./components/ComponentToast";

export default function App() {
  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "800px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "60px",
        }}
      >
        <ComponentCard />
        <ComponentDropdown />
        <ComponentAlerts />
        <ComponentSpinners />
      </div>
    </div>
  );
}
