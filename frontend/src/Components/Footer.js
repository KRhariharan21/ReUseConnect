import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2026 ReUseConnect</p>
      <p>Promoting sustainable reuse and responsible e-waste sharing</p>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#2e7d32",
    color: "white",
    textAlign: "center",
    padding: "15px",
    marginTop: "40px"
  }
};

export default Footer;
