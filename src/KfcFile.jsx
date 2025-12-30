import { Component } from "react";
import NavBar from "./ClassComponentFiles/NavBar";
import Menu from "./ClassComponentFiles/Menu";
import Footer from "./ClassComponentFiles/Footer";
import OrderList from "./ClassComponentFiles/OrderList";
export default class KfcFile extends Component {
    render() {
        return <>
            <NavBar/>
            <Menu/>
            <OrderList/>
            <Footer/>
        </>
    }
}