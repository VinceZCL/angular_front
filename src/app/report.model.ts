import { Blockers } from "./blockers.model";
import { Today } from "./today.model";
import { Yesterday } from "./yesterday.model";

export interface Report {
    date : Date,
    yesterday : Yesterday[],
    today : Today[],
    blockers : Blockers[]
}
