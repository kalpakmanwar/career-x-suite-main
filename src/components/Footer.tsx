const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          <div className="text-xl font-semibold text-foreground">
            Built by <span className="text-primary">Kalpak Manwar</span>
          </div>
          <div className="flex justify-center items-center space-x-6 text-muted-foreground">
            <a 
              href="mailto:kalpakm11@gmail.com" 
              className="hover:text-primary transition-colors flex items-center space-x-2"
            >
              <span>📧</span>
              <span>kalpakm11@gmail.com</span>
            </a>
            <a 
              href="tel:+918767309198" 
              className="hover:text-primary transition-colors flex items-center space-x-2"
            >
              <span>📱</span>
              <span>+91 87673 09198</span>
            </a>
          </div>
          <div className="text-sm text-muted-foreground pt-4">
            © 2025 CareerX - AI Career Readiness Platform. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;