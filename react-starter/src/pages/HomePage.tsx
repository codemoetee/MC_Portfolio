import Page from "./DefaultPage";
import type { PageProps } from "./DefaultPage";
import reactImg from "../assets/react.svg";
import homeData from "../data/home.json";
import type { BodySectionData } from "../layouts/BodySection";
import BodySection from "../layouts/BodySection";

class HomePage extends Page {
    public static defaultProps: PageProps = {
        id: "home",
        name: "Home",
        hasHeader: true,
        headerImageSrc: reactImg,
        hasFooter: true,
    };

    private readonly sections: BodySectionData[] = homeData;
    
    protected override renderContent() {
        return (
            <>
                {this.sections.map(section => (
                    <BodySection
                        key={section.id}
                        data={section}
                    />
                ))}
            </>
        );
    }
}

export default HomePage;