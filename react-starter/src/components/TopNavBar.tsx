import NavBar, { type NavBarProps } from "../layouts/NavBar";
import topNavBar from "../data/TopNavBar.json";

export default function TopNavBar() {
    return <NavBar {...(topNavBar as NavBarProps)} />;
}