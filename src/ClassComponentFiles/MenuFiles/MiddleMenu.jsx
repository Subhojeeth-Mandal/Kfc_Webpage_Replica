import { Component } from "react";
import FoodCard from "./FoodCard";
import { middlefooditems } from "../../FoodData";
export default class MiddleMenu extends Component {
    render() {
        return <>
            <div className="menu-container">
                {middlefooditems.map((item) => (
                    <FoodCard imgurl={item.foodImage} name={item.name}/>
                ))}
            </div>
        </>
    }
}