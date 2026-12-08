import { House, UserRound, FolderKanban, Mail } from "lucide-react";
import { Component, type ReactNode } from "react";
import "../styles/navbar.css";

export type Justified =
  "left_justified" | "right_justified" | "center_justified";

const icons = {
    House,
    UserRound,
    FolderKanban,
    Mail
}

export interface ButtonData {
  text: string;
  href?: string;
  icon?: keyof typeof icons;
}

export interface LabelProps {
  text: string;
  justified?: Justified;
}

export interface NavBarProps {
  buttons: Partial<Record<Justified, ButtonData[]>>;
  label?: LabelProps;
}

class NavBar extends Component<NavBarProps> {
  buttons: Partial<Record<Justified, ButtonData[]>>;
  label?: LabelProps;

  constructor(props: NavBarProps) {
    super(props);
    this.buttons = props.buttons;
    this.label = props.label;
  }

  private renderItem(item: ButtonData): ReactNode {
    const Icon = item.icon ? icons[item.icon] : undefined;
    return (
      <>
        {Icon ? (
          <a
            key={item.href}
            href={item.href}
            aria-label={item.text}
            title={item.text}
          >
            <Icon />
          </a>
        ) : (
          <a
            key={item.href}
            href={item.href}
            aria-label={item.text}
            title={item.text}
          >
            {item.text}
          </a>
        )}
      </>
    );
  }

  private renderItems(): ReactNode {
    return Object.entries(this.props.buttons).map(([justified, items]) => (
      <div className="nav_bar_buttons" data-justified={justified}>
        {items.map((item) => this.renderItem(item))}
      </div>
    ));
  }

  render() {
    return (
      <nav className="header_nav">
        {this.label && (
          <div className="nav_bar_label" data-justified={this.label.justified ?? "center_justified"}>
            <h1>{this.label.text}</h1>
          </div>
        )}
        {this.renderItems()}
      </nav>
    );
  }
}

export default NavBar;
