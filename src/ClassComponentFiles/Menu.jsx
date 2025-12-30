import { Component } from "react";
import TopMenu from "./MenuFiles/TopMenu";
import MiddleMenu from "./MenuFiles/MiddleMenu";
import BottomMenu from "./MenuFiles/BottomMenu";
export default class Menu extends Component {
    render() {
        return <>
            <section className="browse-section">
                <h2>BROWSE MENU CATEGORIES</h2>
                <div className="divider"></div>
            </section>
            <section id="menu-items">
                <TopMenu/>
                <MiddleMenu/>
                <BottomMenu/>
            </section>
        </>
    }
}