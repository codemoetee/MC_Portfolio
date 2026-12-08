import { Component, createRef, type ReactNode } from "react";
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
  responsibilities?: BodySectionItem[];
  links?: BodySectionItem[];
}

export interface BodySectionProps {
  data: BodySectionData;
  children?: ReactNode;
}
interface BodySectionState {
  selectedItem: BodySectionItem | null;
}

class BodySection extends Component<BodySectionProps, BodySectionState> {
  private readonly dialogRef = createRef<HTMLDialogElement>();
  state: BodySectionState = {
    selectedItem: null,
  };
  private openModal(item: BodySectionItem): void {
    this.setState({ selectedItem: item }, () => {
      this.dialogRef.current?.showModal();
    });
  }
  private closeModal(): void {
    this.dialogRef.current?.close();
  }
  private renderProjectButton(item: BodySectionItem, index: number): ReactNode {
    return (
      <article key={index} className="body_section_item">
        <button
          type="button"
          className="body_section_item_trigger"
          onClick={() => this.openModal(item)}
        >
          {item.imageSrc && <img src={item.imageSrc} alt={item.title} />}

          {item.title}
        </button>
      </article>
    );
  }
  private renderContactButton(item: BodySectionItem, index: number): ReactNode {
    return (
      <article key={index} className="body_section_item">
        <a
          href={item.href}
          className="body_section_item_trigger"
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.title}
        </a>
      </article>
    );
  }

  private renderResponsibility(
    item: BodySectionItem,
    index: number,
  ): ReactNode {
    return (
      <article key={index} className="body_section_responsibility">
        <h3 className="responsibility_title">{item.title}</h3>

        {item.description && (
          <p className="responsibility_description">{item.description}</p>
        )}
      </article>
    );
  }

  private renderResponsibilities(): ReactNode {
    const responsibilities = this.props.data.responsibilities;

    if (!responsibilities?.length) {
      return null;
    }

    return (
      <div className="body_section_responsibilities">
        {responsibilities.map((item, index) =>
          this.renderResponsibility(item, index),
        )}
      </div>
    );
  }

  private renderModal(): ReactNode {
    const item = this.state.selectedItem;

    return (
      <dialog
        ref={this.dialogRef}
        className="body_section_modal"
        aria-label={item?.title ?? "Project details"}
        onClose={() => this.setState({ selectedItem: null })}
      >
        {item && (
          <>
            <button
              type="button"
              className="modal_close_button"
              onClick={() => this.closeModal()}
              aria-label="Close window"
            >
              &times;
            </button>

            {item.imageSrc && <img src={item.imageSrc} alt={item.title} />}
            <div className="modal_data_section">
              <h2>{item.title}</h2>
              {item.role && <p className="modal_role">{item.role}</p>}
              <hr className="modal_hr" />

              {item.description && (
                <p className="modal_description">{item.description}</p>
              )}

              {item.href && (
                <a
                  href={item.href}
                  className="modal_button"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on Minecraft Marketplace
                </a>
              )}
            </div>
          </>
        )}
      </dialog>
    );
  }

  private renderProjectButtons(): ReactNode {
    const items = this.props.data.items;

    if (!items?.length) {
      return null;
    }

    return (
      <>
        <div className="body_section_items">
          {items.map((item, index) => this.renderProjectButton(item, index))}
        </div>

        {this.renderModal()}
      </>
    );
  }

  private renderContactButtons(): ReactNode {
    const links = this.props.data.links;

    if (!links?.length) {
      return null;
    }

    return (
      <div className="body_section_links">
        {links.map((item, index) => this.renderContactButton(item, index))}
      </div>
    );
  }

  public render(): ReactNode {
    const data = this.props.data;

    return (
      <section id={data.id} className={`body_section ${data.id}`}>
        <h2 className="body_section_title">{data.title}</h2>

        <div className="body_section_content">
          {this.renderResponsibilities()}
          {data.description && (
            <p className="body_section_description">{data.description}</p>
          )}
        </div>

        {this.renderProjectButtons()}
        <div className="body_section_content">
          {this.renderContactButtons()}
        </div>

        {this.props.children}
      </section>
    );
  }
}

export default BodySection;
