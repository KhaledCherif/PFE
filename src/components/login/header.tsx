import "../../assets/scss/login/header.scss";

const Header = () => {
  return (
    <div className="footer-section">
      <div className="footer-content"> {/* New container for horizontal alignment */}
        <img 
          src="/img/Sans-titre-55_Plan-de-travail-1.png" 
          alt="University Title" 
          className="university-title" 
        />
        <div className="logo-set">
          <img 
            src="/img/Logo-IIT-blanc-e1683896820653.webp" 
            alt="IIT Logo" 
            className="logo" 
          />
          <img 
            src="/img/isa-BLANC.webp" 
            alt="ISA Logo" 
            className="logo" 
          />
          <img 
            src="/img/cropped-ISB-bLANC-e1704454432144.webp" 
            alt="ISB Logo" 
            className="logo" 
          />
          <img 
            src="/img/Nau-executif-300x140.webp" 
            alt="NAU Executive Logo" 
            className="logo" 
          />
          
        </div>
      </div>
    </div>
  );
};

export default Header;
