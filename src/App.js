import React from "react";
import TabsWidget from "./TabsWidget";
import GalleryWidget from "./GalleryWidget";

const App = () => {
  const styles = {
    appContainer: {
      display: "flex",
      minHeight: "100vh",
      backgroundColor: "#1e2126",
      padding: "2rem",
      boxSizing: "border-box",
    },
    leftEmpty: {
      flex: 1, 
    },
    rightWidgets: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: "2rem", 
    },
    widgetWrapper: {
      width: "100%",
      maxWidth: "600px", 
      alignSelf: "flex-end",
    },
    "@media (max-width: 768px)": {
      appContainer: {
        flexDirection: "column",
      },
      leftEmpty: {
        display: "none",
      },
      rightWidgets: {
        width: "100%",
        alignItems: "center",
      },
    },
  };

  return (
    <div style={styles.appContainer}>
      <div style={styles.leftEmpty}></div>

      <div style={styles.rightWidgets}>
        <div style={styles.widgetWrapper}>
          <TabsWidget />
        </div>
        <div style={styles.widgetWrapper}>
          <GalleryWidget />
        </div>
      </div>
    </div>
  );
};

export default App;
