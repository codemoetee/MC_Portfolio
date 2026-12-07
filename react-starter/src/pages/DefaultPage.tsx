import { Component, type ReactNode } from "react";
import Header from "../layouts/Header";
import Footer from "../layouts/Footer";

export interface PageProps {
  id: string;
  name?: string;
  hasHeader: boolean;
  headerImageSrc?: string;
  hasFooter: boolean;
}

class DefaultPage extends Component<PageProps> {
  id: string;
  name?: string;
  hasHeader: boolean;
  headerImageSrc?: string;
  hasFooter: boolean;

  constructor(props: PageProps) {
    super(props);
    this.id = props.id;
    this.name = props.name;
    this.hasHeader = props.hasHeader;
    this.headerImageSrc = props.headerImageSrc;
    this.hasFooter = props.hasFooter;
  }

  protected renderContent(): ReactNode {
    return null;
  }

  render() {
    return (
      <section id={this.props.id} className="page">
        {this.hasHeader && this.headerImageSrc && (
          <Header imageSrc={this.headerImageSrc} />
        )}
        <main className="page_body">{this.renderContent()}</main>
        {this.hasFooter && <Footer>Footer content</Footer>}
      </section>
    );
  }
}

export default DefaultPage;
