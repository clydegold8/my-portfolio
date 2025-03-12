import moment from "moment";
import { useEffect } from "react";

export default function Header() {

    const update = () => {
        const paraElement = document.getElementById("timer");
        if (paraElement) {
            paraElement.innerHTML = moment().format('MMMM Do YYYY, h:mm:ss a');
        }
    }

    useEffect(() => {
        setInterval(update, 1000);
    }, []);



    return (
        <div className="header pt-5 p-4 flex justify-between">
            <div className="user-status flex items-end gap-4">
                <div className="level font-big-shoulders">
                    <span className="color-stone-grey ml-2">Level</span>
                </div>
                <div className="coins font-big-shoulders">
                    <span className="color-stone-grey ml-2">Coins Awarded</span>
                </div>
            </div>
            <div className="time-credits flex gap-5 mr-10">
                <div className="credit-option font-iceland pr-15 hover-effect" >Credits</div>
                <div className="font-iceland color-dark-grey pr-5 cursor-default">
                    Server Time: <span className="color-main-text" id="timer">Fetching time data ...</span>
                </div>
            </div>
        </div>
    )
}