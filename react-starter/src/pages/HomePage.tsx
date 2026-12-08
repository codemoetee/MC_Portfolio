import Page from "./DefaultPage";
import type { PageProps } from "./DefaultPage";
import homeData from "../data/home.json";
import type { BodySectionData } from "../layouts/BodySection";
import BodySection from "../layouts/BodySection";
import headerData from "../data/Header.json";

class HomePage extends Page {
  public static defaultProps: PageProps = {
    id: "home",
    name: "Home",
    hasHeader: true,
    headerData: headerData,
    hasFooter: false,
  };

  private readonly sections: BodySectionData[] = homeData;

  protected override renderContent() {
    return (
      <>
        {this.sections.map((section) => (
          <BodySection key={section.id} data={section} />
        ))}
      </>
    );
  }
}

export default HomePage;
