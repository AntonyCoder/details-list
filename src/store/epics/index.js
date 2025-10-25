import { combineEpics } from "redux-observable";
import {
    fetchServiceDetailEpic,
    fetchServicesEpic,
} from "./serviceEpics";

export const rootEpic = combineEpics(
    fetchServiceDetailEpic,
    fetchServicesEpic,
)
