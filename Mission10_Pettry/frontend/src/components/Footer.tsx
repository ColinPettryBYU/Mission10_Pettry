// Footer component with copyright info
function Footer() {
  return (
    <footer
      style={{
        textAlign: 'center',
        padding: '15px',
        backgroundColor: '#2c3e50',
        color: 'white',
        marginTop: '20px',
      }}
    >
      <p>Bowling League Database &copy; {new Date().getFullYear()}</p>
    </footer>
  );
}

export default Footer;
