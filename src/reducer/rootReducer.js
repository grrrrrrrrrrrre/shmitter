import {userReducer} from "./userReducer.js";
import {statsReducer} from "./statsReducer.js";
import {combineReducers} from "redux";

/*
type State = {
    user: {
        avatar: string,
        name: string
    },
    stats: {
        followers: number,
        following: number
    }
}
 */

export const rootReducer = combineReducers({
    user: userReducer,
    stats: statsReducer
})