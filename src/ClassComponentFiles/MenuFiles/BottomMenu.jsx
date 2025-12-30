import { Component } from "react";
import FoodCard from "./FoodCard";
import { bottomfooditems } from "../../FoodData";
export default class BottomMenu extends Component {
    render() {
        return <>
            <div className="menu-container">
                <FoodCard imgurl={bottomfooditems.foodImage} name={bottomfooditems.name} />
                <div className="food-banner">
                    <img src="https://online.kfc.co.in/static/media/Finger_lickInDesk.a7d05386.svg" alt="banner" />
                </div>
            </div>
        </>
    }
}