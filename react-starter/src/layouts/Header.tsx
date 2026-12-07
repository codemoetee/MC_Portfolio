import { Component } from "react";
import "../styles/header.css";
import { House, UserRound, FolderKanban, Mail } from "lucide-react";

interface HeaderProps {
  imageSrc: string;
}

class Header extends Component<HeaderProps> {
  imageSrc: string;

  constructor(props: HeaderProps) {
    super(props);
    this.imageSrc = props.imageSrc;
  }

  private readonly navigationItemIcons = [
    { label: "Home", href: "#home", icon: House },
    { label: "About", href: "#about", icon: UserRound },
    { label: "Projects", href: "#projects", icon: FolderKanban },
    { label: "Contact", href: "#contact", icon: Mail },
  ];

  render() {
    return (
      <header className="header">
        <div className="header_image">
          <img src={this.imageSrc} alt="Header Image" />
        </div>
        <nav className="header_nav">
          {this.navigationItemIcons.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-label={item.label}
              title={item.label}
            >
              <item.icon />
            </a>
          ))}
        </nav>
      </header>
    );
  }
}

export default Header;