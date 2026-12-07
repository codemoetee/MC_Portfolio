import { Component, type ReactNode } from "react";
import "../styles/BodySection.css";

export interface BodySectionItem {
  title: string;
  role?: string;
  description?: string;
  imageSrc?: string;
  href?: string;
  hrefPrettyText?: string;
}

export interface BodySectionData {
  id: string;
  title: string;
  description?: string;
  items?: BodySectionItem[];
}

export interface BodySectionProps {
  data: BodySectionData;
  children?: ReactNode;
}

// class BodySection extends Component<BodySectionProps> {
//   render() {
//     const data = this.props.data;
//     return (
//       <section id={data.id} className="body_section">
//         <h2>{data.title}</h2>
//         {data.description && <p>{data.description}</p>}

//         {data.items && (
//           <div className="body_section_items">
//             {data.items.map((item, index) => {
//               <article key={index} className="body_section_item">
//                 <h3>{item.title}</h3>
//                 {item.imageSrc && <img src={item.imageSrc} alt={item.title} />}

//                 {item.description && <p>{item.description}</p>}

//                 {item.href && <a href={item.href}>Learn More</a>}
//               </article>
//             })}
//           </div>
//         )}

//         {this.props.children}
//       </section>
//     );
//   }
// }
class BodySection extends Component<BodySectionProps> {
  private renderItem(item: BodySectionItem, index: number): ReactNode {
    return (
      <article key={index} className="body_section_item">
        {item.imageSrc && <img src={item.imageSrc} alt={item.title} />}
        <h3>{item.href ? <a href={item.href}>{item.title}</a> : item.title}</h3>
        {item.role && <p className="body_section_item_role">{item.role}</p>}
        <hr />

        {item.description && <p>{item.description}</p>}
      </article>
    );
  }

  private renderItems(): ReactNode {
    const items = this.props.data.items;

    if (!items?.length) {
      return null;
    }

    return (
      <div className="body_section_items">
        {items.map((item, index) => this.renderItem(item, index))}
      </div>
    );
  }

  public render() {
    const data = this.props.data;

    return (
      <section id={data.id} className="body_section">
        <h2>{data.title}</h2>

        {data.description && <p>{data.description}</p>}

        {this.renderItems()}

        {this.props.children}
      </section>
    );
  }
}

export default BodySection;
