import { Component, type ReactNode } from "react";
import "../styles/header.css";
import { ArrowRight, FolderKanban, Mail, type LucideIcon } from "lucide-react";

export type HeaderTag = "p" | "h1" | "a";
const icons: Partial<Record<string, LucideIcon>> = {
  FolderKanban,
  ArrowRight,
  Mail,
};

export interface HeaderChildData {
  className?: string;
  text: string;
  href?: string;
  icon?: string;
}

export type HeaderChildren = Partial<Record<HeaderTag, HeaderChildData[]>>;

export interface HeaderProps {
  imageSrc: string;
  children?: HeaderChildren[];
}

class Header extends Component<HeaderProps> {
  imageSrc: string;
  children?: HeaderChildren[];

  constructor(props: HeaderProps) {
    super(props);
    this.imageSrc = props.imageSrc;
    this.children = props.children;
  }

  private renderChildren(): ReactNode {
    return this.children?.map((group, groupIndex) =>
      Object.entries(group).map(([tag, items]) => {
        if (tag !== "p" && tag !== "h1" && tag !== "a") {
          return null;
        }

        const Tag = tag;

        const elements = items?.map((item, index) => {
          const Icon = item.icon ? icons[item.icon] : undefined;

          return (
            <Tag
              key={index}
              className={item.className}
              {...(tag === "a" ? { href: item.href } : {})}
            >
              {Icon && <Icon size={18} aria-hidden="true" />}
              {item.text}
            </Tag>
          );
        });

        return (
          <div
            key={`${groupIndex}-${tag}`}
            className={tag === "a" ? "header_buttons" : "header_content_group"}
          >
            {elements}
          </div>
        );
      }),
    );
  }

  render() {
    return (
      <header className="header">
        <img className="header_image" src={this.imageSrc} alt="Header Image" />
        <div className="header_overlay" />

        {this.props.children?.length ? (
          <div className="header_content">{this.renderChildren()}</div>
        ) : null}
      </header>
    );
  }
}

export default Header;
