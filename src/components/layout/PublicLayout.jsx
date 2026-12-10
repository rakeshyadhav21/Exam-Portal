import Navbar from "./Navbar";
import Footer from "./Footer";

const PublicLayout = ({
  children,
  navbarProps = {},
  footerProps = {},
  showFooter = true,
}) => (
  <div className="flex min-h-screen flex-col bg-white">
    <Navbar {...navbarProps} />
    <main className="flex-1">{children}</main>
    {showFooter && <Footer {...footerProps} />}
  </div>
);

export default PublicLayout;
