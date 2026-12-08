import { Component, type ReactNode } from "react";
import Header, { type HeaderProps } from "../layouts/Header";
import Footer from "../layouts/Footer";
import TopNavBar from "../components/TopNavBar";

export interface PageProps {
  id: string;
  name?: string;
  hasHeader: boolean;
  headerData?: HeaderProps;
  hasFooter: boolean;
}

class DefaultPage extends Component<PageProps> {
  id: string;
  name?: string;
  hasHeader: boolean;
  headerData?: HeaderProps;
  hasFooter: boolean;

  constructor(props: PageProps) {
    super(props);
    this.id = props.id;
    this.name = props.name;
    this.hasHeader = props.hasHeader;
    this.headerData = props.headerData;
    this.hasFooter = props.hasFooter;
  }

  protected renderContent(): ReactNode {
    return null;
  }

  render() {
    return (
      <section id={this.props.id} className="page">
        <TopNavBar />
        {this.hasHeader && this.headerData && (
          <Header {...this.headerData} />
        )}
        <main className="page_body">{this.renderContent()}</main>
        {this.hasFooter && <Footer>Footer content</Footer>}
      </section>
    );
  }
}

export default DefaultPage;
