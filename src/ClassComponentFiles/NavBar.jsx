import { Component } from "react";
import Location from "./NavBarFiles/Location";
import MainBar from "./NavBarFiles/MainBar";
import Order from "./NavBarFiles/Order";
export default class NavBar extends Component {
    render() {
        return <>
            <Location/>
            <MainBar/>
            <Order/>
        </>
    }
}